import { auth, currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { createPayment } from '@/lib/supabase/queries';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Iyzipay = require('iyzipay');

// ─── Env Var Validation ───
const IYZICO_API_KEY = process.env.IYZICO_API_KEY;
const IYZICO_SECRET_KEY = process.env.IYZICO_SECRET_KEY;
const IYZICO_BASE_URL = process.env.IYZICO_BASE_URL;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

if (!IYZICO_API_KEY || !IYZICO_SECRET_KEY) {
  console.error('CRITICAL: IYZICO_API_KEY or IYZICO_SECRET_KEY is not set!');
}

const iyzipay = IYZICO_API_KEY && IYZICO_SECRET_KEY
  ? new Iyzipay({
      apiKey: IYZICO_API_KEY,
      secretKey: IYZICO_SECRET_KEY,
      uri: IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com',
    })
  : null;

const PREMIUM_PRICE = '299'; // TL

interface IyzicoResult {
  status: string;
  errorMessage?: string;
  checkoutFormContent?: string;
  token?: string;
}

export async function POST() {
  try {
    // ─── iyzipay SDK check ───
    if (!iyzipay) {
      console.error('Payment API called but iyzico SDK is not initialized (missing env vars)');
      return NextResponse.json(
        { error: 'Ödeme sistemi yapılandırılmamış. Lütfen yöneticiye başvurun.' },
        { status: 503 }
      );
    }

    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = await currentUser();
    const email = user?.emailAddresses?.[0]?.emailAddress || 'kullanici@pusula.app';
    const firstName = user?.firstName || 'Pusula';
    const lastName = user?.lastName || 'Kullanıcı';

    const conversationId = `pusula_${userId}_${Date.now()}`;
    const appUrl = APP_URL || 'http://localhost:3000';

    // Ödeme kaydını oluştur (pending)
    await createPayment(userId, conversationId, 29900, 'try');

    // ─── Kullanıcı IP adresini al ───
    let clientIp = '85.34.78.112';
    try {
      const { headers } = await import('next/headers');
      const headersList = await headers();
      const forwardedFor = headersList.get('x-forwarded-for');
      if (forwardedFor) {
        clientIp = forwardedFor.split(',')[0]?.trim() || clientIp;
      }
    } catch {
      // Fallback IP kullan
    }

    const checkoutRequest = {
      locale: 'tr',
      conversationId,
      price: PREMIUM_PRICE,
      paidPrice: PREMIUM_PRICE,
      currency: 'TRY',
      basketId: `basket_${userId}`,
      paymentGroup: 'PRODUCT',
      callbackUrl: `${appUrl}/api/webhooks/iyzico`,
      enabledInstallments: [1, 2, 3, 6],
      buyer: {
        id: userId,
        name: firstName,
        surname: lastName,
        email,
        identityNumber: '11111111111', // iyzico checkout form collects real TC from user
        registrationAddress: 'Türkiye',
        ip: clientIp,
        city: 'Istanbul',
        country: 'Turkey',
      },
      shippingAddress: {
        contactName: `${firstName} ${lastName}`,
        city: 'Istanbul',
        country: 'Turkey',
        address: 'Türkiye',
      },
      billingAddress: {
        contactName: `${firstName} ${lastName}`,
        city: 'Istanbul',
        country: 'Turkey',
        address: 'Türkiye',
      },
      basketItems: [
        {
          id: 'pusula-premium',
          name: 'Pusula Premium - Ömür Boyu Erişim',
          category1: 'Premium Üyelik',
          itemType: 'VIRTUAL',
          price: PREMIUM_PRICE,
        },
      ],
    };

    // iyzico checkout form oluştur
    const result = await new Promise<IyzicoResult>((resolve, reject) => {
      iyzipay.checkoutFormInitialize.create(checkoutRequest, (err: Error | null, res: IyzicoResult) => {
        if (err) reject(err);
        else resolve(res);
      });
    });

    if (result.status !== 'success') {
      console.error('iyzico checkout form error:', result.errorMessage);
      return NextResponse.json(
        { error: result.errorMessage || 'Ödeme formu oluşturulamadı' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      checkoutFormContent: result.checkoutFormContent,
      token: result.token,
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : 'Ödeme oluşturma hatası';
    console.error('iyzico create-session error:', error);
    return NextResponse.json(
      { error: errMsg },
      { status: 500 }
    );
  }
}

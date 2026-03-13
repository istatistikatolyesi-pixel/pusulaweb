import { NextResponse } from 'next/server';
import { updatePremiumStatus, updatePaymentStatus, getPaymentByConversationId } from '@/lib/supabase/queries';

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

if (!APP_URL) {
  console.warn('WARNING: NEXT_PUBLIC_APP_URL is not set, using localhost fallback');
}

const iyzipay = IYZICO_API_KEY && IYZICO_SECRET_KEY
  ? new Iyzipay({
      apiKey: IYZICO_API_KEY,
      secretKey: IYZICO_SECRET_KEY,
      uri: IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com',
    })
  : null;

interface IyzicoPaymentResult {
  status: string;
  errorMessage?: string;
  conversationId?: string;
  paymentId?: string;
  paymentStatus?: string;
}

function getAppUrl(): string {
  return APP_URL || 'http://localhost:3000';
}

export async function POST(request: Request) {
  const appUrl = getAppUrl();

  try {
    // ─── iyzipay SDK check ───
    if (!iyzipay) {
      console.error('iyzico webhook called but SDK is not initialized (missing env vars)');
      return NextResponse.redirect(`${appUrl}/checkout?error=payment_config_error`);
    }

    const formData = await request.formData();
    const token = formData.get('token') as string;

    if (!token) {
      console.warn('iyzico webhook: missing token');
      return NextResponse.redirect(`${appUrl}/checkout?error=missing_token`);
    }

    // ─── iyzico'dan ödeme sonucunu al (token ile doğrulama) ───
    const result = await new Promise<IyzicoPaymentResult>((resolve, reject) => {
      iyzipay.checkoutForm.retrieve(
        { locale: 'tr', token },
        (err: Error | null, res: IyzicoPaymentResult) => {
          if (err) reject(err);
          else resolve(res);
        }
      );
    });

    if (result.status === 'success' && result.paymentStatus === 'SUCCESS') {
      // ─── conversationId'den userId çıkar + doğrula ───
      const conversationId = result.conversationId || '';

      if (!conversationId || !conversationId.startsWith('pusula_')) {
        console.error('iyzico webhook: invalid conversationId format:', conversationId);
        return NextResponse.redirect(`${appUrl}/checkout?error=invalid_conversation`);
      }

      // conversationId formatı: "pusula_{userId}_{timestamp}"
      const parts = conversationId.split('_');
      if (parts.length < 3) {
        console.error('iyzico webhook: conversationId has invalid parts:', conversationId);
        return NextResponse.redirect(`${appUrl}/checkout?error=invalid_conversation`);
      }

      const userId = parts.slice(1, -1).join('_');
      if (!userId || userId.length < 5) {
        console.error('iyzico webhook: extracted userId is invalid:', userId);
        return NextResponse.redirect(`${appUrl}/checkout?error=invalid_user`);
      }

      // ─── DB'de bu conversationId ile ödeme kaydı var mı doğrula ───
      try {
        const existingPayment = await getPaymentByConversationId(conversationId);
        if (!existingPayment) {
          console.error('iyzico webhook: no payment record found for conversationId:', conversationId);
          return NextResponse.redirect(`${appUrl}/checkout?error=payment_not_found`);
        }

        if (existingPayment.user_id !== userId) {
          console.error('iyzico webhook: userId mismatch! Payment user:', existingPayment.user_id, 'vs extracted:', userId);
          return NextResponse.redirect(`${appUrl}/checkout?error=user_mismatch`);
        }

        if (existingPayment.status === 'completed') {
          console.warn('iyzico webhook: payment already completed, skipping:', conversationId);
          return NextResponse.redirect(`${appUrl}/checkout/success?token=${token}&status=success`);
        }
      } catch (dbError) {
        console.error('iyzico webhook: DB lookup failed:', dbError);
        // DB doğrulaması yapılamadığında güvenlik gereği premium aktifleştirme YAPMA
        return NextResponse.redirect(`${appUrl}/checkout?error=db_verification_failed`);
      }

      // ─── Premium aktifle ───
      try {
        await updatePremiumStatus(userId, true, new Date().toISOString());
        await updatePaymentStatus(conversationId, 'completed');
        console.log(`Premium activated for user: ${userId}, paymentId: ${result.paymentId}, conversationId: ${conversationId}`);
      } catch (error) {
        console.error('CRITICAL: Failed to activate premium for user:', userId, 'Error:', error);
        // Still redirect to success - we'll need to manually fix
        // TODO: Add alerting mechanism here
      }

      return NextResponse.redirect(`${appUrl}/checkout/success?token=${token}&status=success`);
    } else {
      // ─── Başarısız ödeme ───
      const conversationId = result.conversationId || '';
      if (conversationId) {
        try {
          await updatePaymentStatus(conversationId, 'failed');
        } catch (error) {
          console.error('Failed to update payment status to failed:', error);
        }
      }

      const errorMsg = encodeURIComponent(result.errorMessage || 'Ödeme başarısız oldu');
      console.warn('Payment failed:', { conversationId, errorMessage: result.errorMessage, status: result.status });
      return NextResponse.redirect(`${appUrl}/checkout?error=${errorMsg}`);
    }
  } catch (error) {
    console.error('iyzico webhook critical error:', error);
    return NextResponse.redirect(`${appUrl}/checkout?error=webhook_error`);
  }
}

import { NextResponse } from 'next/server';
import { updatePremiumStatus, updatePaymentStatus } from '@/lib/supabase/queries';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Iyzipay = require('iyzipay');

const iyzipay = new Iyzipay({
  apiKey: process.env.IYZICO_API_KEY!,
  secretKey: process.env.IYZICO_SECRET_KEY!,
  uri: process.env.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com',
});

interface IyzicoPaymentResult {
  status: string;
  errorMessage?: string;
  conversationId?: string;
  paymentId?: string;
  paymentStatus?: string;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const token = formData.get('token') as string;

    if (!token) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout?error=missing_token`
      );
    }

    // iyzico'dan ödeme sonucunu al
    const result = await new Promise<IyzicoPaymentResult>((resolve, reject) => {
      iyzipay.checkoutForm.retrieve(
        { locale: 'tr', token },
        (err: Error | null, res: IyzicoPaymentResult) => {
          if (err) reject(err);
          else resolve(res);
        }
      );
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    if (result.status === 'success' && result.paymentStatus === 'SUCCESS') {
      // conversationId'den userId'yi çıkar: "pusula_userId_timestamp"
      const conversationId = result.conversationId || '';
      const parts = conversationId.split('_');
      const userId = parts.length >= 2 ? parts.slice(1, -1).join('_') : '';

      if (userId) {
        try {
          // Premium durumunu aktifle
          await updatePremiumStatus(userId, true, new Date().toISOString());

          // Ödeme kaydını güncelle
          await updatePaymentStatus(conversationId, 'completed');

          console.log(`Premium activated for user: ${userId}, paymentId: ${result.paymentId}`);
        } catch (error) {
          console.error('Error updating premium status:', error);
        }
      }

      // Başarılı ödeme → success sayfasına yönlendir
      return NextResponse.redirect(
        `${appUrl}/checkout/success?token=${token}&status=success`
      );
    } else {
      // Başarısız ödeme
      const conversationId = result.conversationId || '';
      if (conversationId) {
        try {
          await updatePaymentStatus(conversationId, 'failed');
        } catch (error) {
          console.error('Error updating payment status:', error);
        }
      }

      const errorMsg = encodeURIComponent(result.errorMessage || 'Ödeme başarısız oldu');
      return NextResponse.redirect(
        `${appUrl}/checkout?error=${errorMsg}`
      );
    }
  } catch (error) {
    console.error('iyzico webhook error:', error);
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout?error=webhook_error`
    );
  }
}

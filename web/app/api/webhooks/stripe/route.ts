import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { updatePremiumStatus, updatePaymentStatus } from '@/lib/supabase/queries';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json(
      { error: `Webhook Error: ${err.message}` },
      { status: 400 }
    );
  }

  // Ödeme başarılı olduğunda
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;

    const userId = session.metadata?.userId;
    const paymentIntentId = session.payment_intent as string;

    if (userId && paymentIntentId) {
      try {
        // Premium durumunu güncelle
        await updatePremiumStatus(userId, true, new Date().toISOString());
        
        // Ödeme kaydını güncelle
        await updatePaymentStatus(paymentIntentId, 'completed');

        console.log(`Premium activated for user: ${userId}`);
      } catch (error) {
        console.error('Error updating premium status:', error);
      }
    }
  }

  // Ödeme başarısız olduğunda
  if (event.type === 'payment_intent.payment_failed') {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    
    if (paymentIntent.id) {
      try {
        await updatePaymentStatus(paymentIntent.id, 'failed');
      } catch (error) {
        console.error('Error updating payment status:', error);
      }
    }
  }

  return NextResponse.json({ received: true });
}


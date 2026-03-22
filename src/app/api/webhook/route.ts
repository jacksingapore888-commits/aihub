import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabase';
import Stripe from 'stripe';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;

      // Update submission payment status
      const { error } = await supabaseAdmin
        .from('submissions')
        .update({ payment_status: 'paid' })
        .eq('stripe_session_id', session.id);

      if (error) {
        console.error('Failed to update submission:', error);
      }
      break;
    }

    case 'checkout.session.expired': {
      const session = event.data.object as Stripe.Checkout.Session;

      // Update submission payment status
      const { error } = await supabaseAdmin
        .from('submissions')
        .update({ payment_status: 'failed' })
        .eq('stripe_session_id', session.id);

      if (error) {
        console.error('Failed to update submission:', error);
      }
      break;
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;

      // Handle subscription cancellation
      // Find tools with this subscription and remove featured status
      // This would require storing subscription IDs in the tools table
      console.log('Subscription deleted:', subscription.id);
      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}

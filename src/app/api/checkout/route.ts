import { NextRequest, NextResponse } from 'next/server';
import { stripe, PLAN_PRICES, PLAN_NAMES } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { plan, submissionData } = body;

    // Validate plan
    if (!['free', 'basic', 'featured'].includes(plan)) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }

    // If free plan, create submission directly
    if (plan === 'free') {
      const { error } = await supabaseAdmin.from('submissions').insert({
        ...submissionData,
        plan: 'free',
        payment_status: 'paid',
        review_status: 'pending',
      });

      if (error) throw error;

      return NextResponse.json({ success: true, message: 'Free submission created' });
    }

    // For paid plans, create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: PLAN_NAMES[plan as keyof typeof PLAN_NAMES],
              description: `Submit your AI tool to AIHub - ${plan} plan`,
            },
            unit_amount: PLAN_PRICES[plan as keyof typeof PLAN_PRICES],
            ...(plan === 'featured' && {
              recurring: {
                interval: 'month',
              },
            }),
          },
          quantity: 1,
        },
      ],
      mode: plan === 'featured' ? 'subscription' : 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/en/submit/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/en/submit`,
      metadata: {
        plan,
        submissionData: JSON.stringify(submissionData),
      },
    });

    // Create submission with pending payment
    const { error } = await supabaseAdmin.from('submissions').insert({
      ...submissionData,
      plan,
      stripe_session_id: session.id,
      payment_status: 'pending',
      review_status: 'pending',
    });

    if (error) throw error;

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

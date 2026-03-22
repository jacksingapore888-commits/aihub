import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export const PLAN_PRICES = {
  free: 0,
  basic: 2900, // $29.00 in cents
  featured: 9900, // $99.00 in cents
};

export const PLAN_NAMES = {
  free: 'Free Listing',
  basic: 'Basic Listing',
  featured: 'Featured Listing',
};

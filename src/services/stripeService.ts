import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2025-07-30.basil',
});

export const createPaymentIntent = async (amount: number, currency: string) => {
  return stripe.paymentIntents.create({
    amount,
    currency,
    automatic_payment_methods: { enabled: true },
  });
};

export const constructWebhookEvent = (payload: Buffer, signature: string) => {
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET as string;
  return stripe.webhooks.constructEvent(payload, signature, endpointSecret);
};

export const createCheckoutSession = async (successUrl: string, cancelUrl: string) => {
  return stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'eur',
          product_data: { name: 'Demo Product' },
          unit_amount: 5000, // 50.00 EUR
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: successUrl,
    cancel_url: cancelUrl,
  });
};

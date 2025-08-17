import { Request, Response } from 'express';
import * as stripeService from '../services/stripeService';

export const createPaymentIntent = async (req: Request, res: Response) => {
  try {
    const { amount, currency } = req.body;

    if (!amount || !currency) {
      return res.status(400).json({ error: 'Amount and currency are required' });
    }

    const paymentIntent = await stripeService.createPaymentIntent(amount, currency);
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const handleWebhook = (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature'] as string | undefined;
  if (!sig) return res.status(400).send('Missing signature');

  try {
    const event = stripeService.constructWebhookEvent(req.body, sig);

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object;
      console.log('Payment succeeded:', paymentIntent.id);
    }

    res.json({ received: true });
  } catch (err: any) {
    console.error(err);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
};

export const createCheckout = async (req: Request, res: Response) => {
  try {
    const { successUrl, cancelUrl } = req.body;
    if (!successUrl || !cancelUrl) return res.status(400).json({ error: 'URLs required' });

    const session = await stripeService.createCheckoutSession(successUrl, cancelUrl);
    res.json({ id: session.id });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};


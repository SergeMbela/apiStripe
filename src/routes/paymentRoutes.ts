import { Router } from 'express';
import { createCheckout, createPaymentIntent, handleWebhook } from '../controllers/paymentController';
import bodyParser from 'body-parser';

const router = Router();

router.post('/create-payment-intent', bodyParser.json(), createPaymentIntent);
router.post('/webhook', bodyParser.raw({ type: 'application/json' }), handleWebhook);
router.post('/create-checkout-session', bodyParser.json(), createCheckout);

export default router;

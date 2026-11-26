import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Stripe from 'stripe';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4001;
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  apiVersion: '2022-11-15' as any,
});

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', service: 'payment-service' });
});

app.post('/create-escrow-intent', async (req: Request, res: Response) => {
  try {
    const { amount, currency, shipmentId } = req.body;
    // Stub for creating Stripe payment intent / escrow hold
    res.json({
      success: true,
      client_secret: 'pi_test_secret_mock',
      shipmentId,
      amount,
      currency: currency || 'usd',
      status: 'escrow_holding'
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`PulseFlow Payment Service running on port ${PORT}`);
  });
}

export default app;

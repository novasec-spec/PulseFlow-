import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createProxyMiddleware } from 'http-proxy-middleware';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', service: 'api-gateway', timestamp: new Date().toISOString() });
});

// Proxy routes to microservices
const AI_ENGINE_URL = process.env.AI_ENGINE_URL || 'http://localhost:8000';
const PAYMENT_SERVICE_URL = process.env.PAYMENT_SERVICE_URL || 'http://localhost:4001';

app.use('/api/ai', createProxyMiddleware({ target: AI_ENGINE_URL, changeOrigin: true, pathRewrite: { '^/api/ai': '' } }));
app.use('/api/payments', createProxyMiddleware({ target: PAYMENT_SERVICE_URL, changeOrigin: true, pathRewrite: { '^/api/payments': '' } }));

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`PulseFlow API Gateway running on port ${PORT}`);
  });
}

export default app;

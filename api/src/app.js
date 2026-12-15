import express from 'express';
import mongoose from 'mongoose';
import { apiLimiter, helmetMiddleware, trustProxyHops } from './security.js';
import { sessionMiddleware } from './session.js';
import { authRouter } from './routes/auth.routes.js';
import { plansRouter } from './routes/plans.routes.js';
import { mealItemsRouter } from './routes/meal-items.routes.js';
import { foodsRouter } from './routes/foods.routes.js';
import { requestLogger } from './middleware/request-logger.js';
import { notFound } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';

export const app = express();

if (trustProxyHops !== null) {
  app.set('trust proxy', trustProxyHops);
}

app.use(requestLogger);
app.use(helmetMiddleware);

app.get('/api/health', (req, res) => {
  const database = mongoose.STATES[mongoose.connection.readyState];
  const healthy = database === 'connected';
  res.status(healthy ? 200 : 503).json({ status: healthy ? 'ok' : 'unavailable', database });
});

app.use('/api', apiLimiter);
app.use(express.json({ limit: '10kb' }));
app.use(sessionMiddleware);

app.use('/api/auth', authRouter);
app.use('/api/plans', plansRouter);
app.use('/api/meal-items', mealItemsRouter);
app.use('/api/foods', foodsRouter);

app.use(notFound);
app.use(errorHandler);

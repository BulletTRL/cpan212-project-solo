import express from 'express';
import { plansRouter } from './routes/plans.routes.js';
import { mealItemsRouter } from './routes/meal-items.routes.js';
import { foodsRouter } from './routes/foods.routes.js';
import { requestLogger } from './middleware/request-logger.js';
import { notFound } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';

export const app = express();

app.use(requestLogger);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/plans', plansRouter);
app.use('/api/meal-items', mealItemsRouter);
app.use('/api/foods', foodsRouter);

app.use(notFound);
app.use(errorHandler);

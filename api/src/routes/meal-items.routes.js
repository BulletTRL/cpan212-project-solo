import { Router } from 'express';
import {
  createMealItem,
  deleteMealItem,
  getMealItem,
  listMealItems,
  updateMealItem,
} from '../controllers/meal-items.controller.js';
import { requireAuth } from '../middleware/require-auth.js';

export const mealItemsRouter = Router();

mealItemsRouter.get('/', listMealItems);
mealItemsRouter.post('/', requireAuth, createMealItem);
mealItemsRouter.get('/:id', getMealItem);
mealItemsRouter.patch('/:id', requireAuth, updateMealItem);
mealItemsRouter.delete('/:id', requireAuth, deleteMealItem);

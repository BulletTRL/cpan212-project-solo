import { Router } from 'express';
import {
  createMealItem,
  deleteMealItem,
  getMealItem,
  listMealItems,
  updateMealItem,
} from '../controllers/meal-items.controller.js';

export const mealItemsRouter = Router();

mealItemsRouter.get('/', listMealItems);
mealItemsRouter.post('/', createMealItem);
mealItemsRouter.get('/:id', getMealItem);
mealItemsRouter.patch('/:id', updateMealItem);
mealItemsRouter.delete('/:id', deleteMealItem);

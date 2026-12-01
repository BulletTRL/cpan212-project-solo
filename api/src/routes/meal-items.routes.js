import { Router } from 'express';
import {
  createMealItem,
  deleteMealItem,
  getMealItem,
  listMealItems,
  updateMealItem,
} from '../controllers/meal-items.controller.js';
import { validate } from '../middleware/validate.js';
import { validateMealItemInput } from '../validators/meal-item.js';

export const mealItemsRouter = Router();

mealItemsRouter.get('/', listMealItems);
mealItemsRouter.post('/', validate(validateMealItemInput), createMealItem);
mealItemsRouter.get('/:id', getMealItem);
mealItemsRouter.patch('/:id', validate(validateMealItemInput, { partial: true }), updateMealItem);
mealItemsRouter.delete('/:id', deleteMealItem);

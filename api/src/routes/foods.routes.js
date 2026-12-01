import { Router } from 'express';
import { getFoodByCode, searchFoodList } from '../controllers/foods.controller.js';

export const foodsRouter = Router();

foodsRouter.get('/search', searchFoodList);
foodsRouter.get('/:code', getFoodByCode);

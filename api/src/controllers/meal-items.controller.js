import { deleteItemById, findItemById, findItemsByPlan, insertItem, updateItemById } from '../data/meal-items.js';
import { findPlanById } from '../data/plans.js';
import { getFood } from '../services/cnf.service.js';
import { HttpError } from '../utils/http-error.js';

function round(number) {
  return Math.round(number * 100) / 100;
}

export function listMealItems(req, res) {
  const { planId } = req.query;
  if (typeof planId !== 'string' || planId.trim() === '') {
    throw new HttpError(400, 'Invalid query', { planId: 'planId is required' });
  }
  if (!findPlanById(planId)) {
    throw new HttpError(404, 'Meal plan not found');
  }
  res.json({ data: findItemsByPlan(planId) });
}

export function getMealItem(req, res) {
  const item = findItemById(req.params.id);
  if (!item) {
    throw new HttpError(404, 'Meal item not found');
  }
  res.json({ data: item });
}

export async function createMealItem(req, res) {
  const { planId, mealType, foodCode, grams } = req.body;

  if (!findPlanById(planId)) {
    throw new HttpError(404, 'Meal plan not found');
  }

  const food = await getFood(foodCode);
  if (!food) {
    throw new HttpError(400, 'Validation failed', { foodCode: 'No food in the Canadian Nutrient File has that code' });
  }

  const item = insertItem({
    planId,
    mealType,
    foodCode,
    foodName: food.name,
    grams,
    calories: round((food.per100g.calories * grams) / 100),
    protein: round((food.per100g.protein * grams) / 100),
    carbs: round((food.per100g.carbs * grams) / 100),
    fat: round((food.per100g.fat * grams) / 100),
  });

  res.location(`/api/meal-items/${item.id}`).status(201).json({ data: item });
}

export function updateMealItem(req, res) {
  const item = findItemById(req.params.id);
  if (!item) {
    throw new HttpError(404, 'Meal item not found');
  }

  const changes = { ...req.body };
  if (changes.grams !== undefined) {
    const scale = changes.grams / item.grams;
    changes.calories = round(item.calories * scale);
    changes.protein = round(item.protein * scale);
    changes.carbs = round(item.carbs * scale);
    changes.fat = round(item.fat * scale);
  }

  res.json({ data: updateItemById(item.id, changes) });
}

export function deleteMealItem(req, res) {
  if (!deleteItemById(req.params.id)) {
    throw new HttpError(404, 'Meal item not found');
  }
  res.status(204).end();
}

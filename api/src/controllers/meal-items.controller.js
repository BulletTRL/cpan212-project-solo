import mongoose from 'mongoose';
import { MealItem } from '../models/MealItem.js';
import { MealPlan } from '../models/MealPlan.js';
import { getFood } from '../services/cnf.service.js';
import { findByIdOr404 } from '../utils/find-by-id.js';
import { HttpError } from '../utils/http-error.js';
import { assertOwner } from '../middleware/require-auth.js';

function round(number) {
  return Math.round(number * 100) / 100;
}

export async function listMealItems(req, res) {
  const { planId } = req.query;
  if (typeof planId !== 'string' || planId.trim() === '') {
    throw new HttpError(400, 'Invalid query', { planId: 'planId is required' });
  }
  const plan = await findByIdOr404(MealPlan, planId, 'Meal plan not found');
  const items = await MealItem.find({ plan: plan._id }).sort({ createdAt: 1 });
  res.json({ data: items });
}

export async function getMealItem(req, res) {
  const { id } = req.params;
  const item = mongoose.isValidObjectId(id)
    ? await MealItem.findById(id).populate('plan', 'name date calorieGoal')
    : null;
  if (!item) {
    throw new HttpError(404, 'Meal item not found');
  }
  res.json({ data: item });
}

export async function createMealItem(req, res) {
  const item = new MealItem({
    owner: req.user._id,
    plan: req.body?.planId,
    mealType: req.body?.mealType,
    foodCode: req.body?.foodCode,
    grams: req.body?.grams,
    foodName: 'pending',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  });
  await item.validate();

  const plan = await findByIdOr404(MealPlan, item.plan, 'Meal plan not found');
  assertOwner(plan, req.user, 'Only the person who made this plan can add food to it');

  const food = await getFood(item.foodCode);
  if (!food) {
    throw new HttpError(400, 'Validation failed', { foodCode: 'No food in the Canadian Nutrient File has that code' });
  }

  item.foodName = food.name;
  item.calories = round((food.per100g.calories * item.grams) / 100);
  item.protein = round((food.per100g.protein * item.grams) / 100);
  item.carbs = round((food.per100g.carbs * item.grams) / 100);
  item.fat = round((food.per100g.fat * item.grams) / 100);
  await item.save();

  res.location(`/api/meal-items/${item.id}`);
  res.status(201).json({ data: item });
}

export async function updateMealItem(req, res) {
  const item = await findByIdOr404(MealItem, req.params.id, 'Meal item not found');
  assertOwner(item, req.user, 'Only the person who added this food can change it');

  const changes = {};
  if (req.body?.mealType !== undefined) {
    changes.mealType = req.body.mealType;
  }
  if (req.body?.grams !== undefined) {
    changes.grams = req.body.grams;
  }
  if (Object.keys(changes).length === 0) {
    throw new HttpError(400, 'Validation failed', { body: 'Send mealType or grams to change' });
  }

  if (typeof changes.grams === 'number' && changes.grams >= 1 && changes.grams <= 2000) {
    const scale = changes.grams / item.grams;
    changes.calories = round(item.calories * scale);
    changes.protein = round(item.protein * scale);
    changes.carbs = round(item.carbs * scale);
    changes.fat = round(item.fat * scale);
  }

  const updated = await MealItem.findByIdAndUpdate(item._id, changes, {
    returnDocument: 'after',
    runValidators: true,
  });
  res.json({ data: updated });
}

export async function deleteMealItem(req, res) {
  const item = await findByIdOr404(MealItem, req.params.id, 'Meal item not found');
  assertOwner(item, req.user, 'Only the person who added this food can remove it');
  await item.deleteOne();
  res.status(204).end();
}

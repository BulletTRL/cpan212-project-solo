import { deletePlanById, findPlanById, findPlans, insertPlan, updatePlanById } from '../data/plans.js';
import { deleteItemsByPlan, findItemsByPlan } from '../data/meal-items.js';
import { HttpError } from '../utils/http-error.js';

function addTotals(plan) {
  const items = findItemsByPlan(plan.id);
  const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
  for (const item of items) {
    totals.calories += item.calories;
    totals.protein += item.protein;
    totals.carbs += item.carbs;
    totals.fat += item.fat;
  }
  for (const key of Object.keys(totals)) {
    totals[key] = Math.round(totals[key] * 10) / 10;
  }
  return { ...plan, items, totals };
}

export function listPlans(req, res) {
  res.json({ data: findPlans().map(addTotals) });
}

export function getPlan(req, res) {
  const plan = findPlanById(req.params.id);
  if (!plan) {
    throw new HttpError(404, 'Meal plan not found');
  }
  res.json({ data: addTotals(plan) });
}

export function createPlan(req, res) {
  const plan = insertPlan(req.body);
  res.location(`/api/plans/${plan.id}`).status(201).json({ data: plan });
}

export function updatePlan(req, res) {
  const plan = updatePlanById(req.params.id, req.body);
  if (!plan) {
    throw new HttpError(404, 'Meal plan not found');
  }
  res.json({ data: plan });
}

export function deletePlan(req, res) {
  if (!deletePlanById(req.params.id)) {
    throw new HttpError(404, 'Meal plan not found');
  }
  deleteItemsByPlan(req.params.id);
  res.status(204).end();
}

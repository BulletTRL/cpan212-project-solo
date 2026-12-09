import mongoose from 'mongoose';
import { MealPlan } from '../models/MealPlan.js';
import { MealItem } from '../models/MealItem.js';
import { parsePlanListQuery } from '../utils/plan-list-query.js';
import { findByIdOr404 } from '../utils/find-by-id.js';
import { HttpError } from '../utils/http-error.js';
import { assertOwner } from '../middleware/require-auth.js';

const OWNER_FIELDS = 'name';

const EDITABLE_FIELDS = ['name', 'date', 'calorieGoal', 'proteinGoal', 'notes'];

function pickEditableFields(body) {
  const fields = {};
  for (const field of EDITABLE_FIELDS) {
    if (body?.[field] !== undefined) {
      fields[field] = body[field];
    }
  }
  return fields;
}

function addUpTotals(items) {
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
  return totals;
}

export async function listPlans(req, res) {
  const { filter, sort, page, limit } = parsePlanListQuery(req.query);

  const [plans, total] = await Promise.all([
    MealPlan.find(filter)
      .populate('owner', OWNER_FIELDS)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    MealPlan.countDocuments(filter),
  ]);

  const items = await MealItem.find({ plan: mongoose.trusted({ $in: plans.map((plan) => plan._id) }) });

  const data = plans.map((plan) => {
    const planItems = items.filter((item) => item.plan.equals(plan._id));
    return { ...plan.toJSON(), itemCount: planItems.length, totals: addUpTotals(planItems) };
  });

  res.json({ data, page, limit, total, totalPages: Math.ceil(total / limit) });
}

export async function getPlan(req, res) {
  const plan = await findByIdOr404(MealPlan, req.params.id, 'Meal plan not found');
  await plan.populate('owner', OWNER_FIELDS);
  const items = await MealItem.find({ plan: plan._id }).sort({ createdAt: 1 });
  res.json({ data: { ...plan.toJSON(), items, totals: addUpTotals(items) } });
}

export async function createPlan(req, res) {
  const plan = await MealPlan.create({ ...pickEditableFields(req.body), owner: req.user._id });
  res.location(`/api/plans/${plan.id}`);
  res.status(201).json({ data: plan });
}

export async function updatePlan(req, res) {
  const changes = pickEditableFields(req.body);
  if (Object.keys(changes).length === 0) {
    throw new HttpError(400, 'Validation failed', { body: 'Send at least one field to change' });
  }

  const plan = await findByIdOr404(MealPlan, req.params.id, 'Meal plan not found');
  assertOwner(plan, req.user, 'Only the person who made this plan can change it');

  const updated = await MealPlan.findByIdAndUpdate(plan._id, changes, { returnDocument: 'after', runValidators: true });
  res.json({ data: updated });
}

export async function deletePlan(req, res) {
  const plan = await findByIdOr404(MealPlan, req.params.id, 'Meal plan not found');
  assertOwner(plan, req.user, 'Only the person who made this plan can delete it');
  await plan.deleteOne();
  await MealItem.deleteMany({ plan: plan._id });
  res.status(204).end();
}

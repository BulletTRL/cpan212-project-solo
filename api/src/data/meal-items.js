import { findPlans } from './plans.js';

const [gymDay, schoolDay] = findPlans();

const items = [
  {
    id: crypto.randomUUID(),
    planId: gymDay.id,
    mealType: 'breakfast',
    foodCode: 1414,
    foodName: 'Cereal, hot, oats, instant: regular, prepared',
    grams: 250,
    calories: 192.5,
    protein: 6.5,
    carbs: 33.84,
    fat: 3.35,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    planId: gymDay.id,
    mealType: 'lunch',
    foodCode: 603,
    foodName: 'Chicken, broiler, breast, meat, fried',
    grams: 150,
    calories: 280.5,
    protein: 50.16,
    carbs: 0.77,
    fat: 7.07,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    planId: schoolDay.id,
    mealType: 'snack',
    foodCode: 1704,
    foodName: 'Banana, raw',
    grams: 120,
    calories: 106.8,
    protein: 1.31,
    carbs: 27.41,
    fat: 0.4,
    createdAt: new Date().toISOString(),
  },
];

export function findItemsByPlan(planId) {
  return items.filter((item) => item.planId === planId);
}

export function findItemById(id) {
  return items.find((item) => item.id === id);
}

export function insertItem(fields) {
  const item = { id: crypto.randomUUID(), ...fields, createdAt: new Date().toISOString() };
  items.push(item);
  return item;
}

export function updateItemById(id, fields) {
  const item = findItemById(id);
  if (!item) {
    return null;
  }
  Object.assign(item, fields);
  return item;
}

export function deleteItemById(id) {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }
  items.splice(index, 1);
  return true;
}

export function deleteItemsByPlan(planId) {
  for (let i = items.length - 1; i >= 0; i--) {
    if (items[i].planId === planId) {
      items.splice(i, 1);
    }
  }
}

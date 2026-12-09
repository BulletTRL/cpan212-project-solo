import mongoose from 'mongoose';
import { connectDb } from '../src/db.js';
import { MealPlan } from '../src/models/MealPlan.js';
import { MealItem } from '../src/models/MealItem.js';
import { User } from '../src/models/User.js';
import { hashPassword } from '../src/services/auth.service.js';

const seedUsers = [
  { name: 'Jordan Patel', email: 'jordan@example.com', password: 'plateplan-demo-jordan' },
  { name: 'Riley Chen', email: 'riley@example.com', password: 'plateplan-demo-riley' },
];

const foods = [
  { code: 1414, name: 'Cereal, hot, oats, instant: regular, prepared', calories: 77, protein: 2.6, carbs: 13.54, fat: 1.34 },
  { code: 603, name: 'Chicken, broiler, breast, meat, fried', calories: 187, protein: 33.44, carbs: 0.51, fat: 4.71 },
  { code: 1704, name: 'Banana, raw', calories: 89, protein: 1.09, carbs: 22.84, fat: 0.33 },
  { code: 1696, name: 'Apple, raw, with skin', calories: 52, protein: 0.26, carbs: 13.81, fat: 0.17 },
  { code: 3049, name: 'Fish, salmon, atlantic, wild, raw', calories: 142, protein: 19.84, carbs: 0, fat: 6.34 },
  { code: 2375, name: 'Broccoli, boiled, drained', calories: 35, protein: 2.38, carbs: 7.18, fat: 0.41 },
  { code: 3709, name: 'Bread, pita, whole-wheat', calories: 266, protein: 9.8, carbs: 55, fat: 2.6 },
  { code: 3399, name: 'Peanut butter, smooth type, fat, sugar and salt added', calories: 598, protein: 22.21, carbs: 22.31, fat: 51.36 },
  { code: 2241, name: 'Sweet potato, baked, skin removed after baking', calories: 90, protein: 2.01, carbs: 20.71, fat: 0.15 },
  { code: 4464, name: 'Pasta, spaghetti, enriched, cooked', calories: 158, protein: 5.8, carbs: 30.86, fat: 0.93 },
  { code: 2683, name: 'Beef, ground, lean, raw', calories: 207, protein: 19.57, carbs: 0, fat: 13.68 },
];

const planNames = [
  'Gym day',
  'School day',
  'Rest day',
  'Leg day',
  'Long shift at work',
  'Exam day',
  'Weekend brunch',
  'Meal prep Sunday',
  'Cheat day',
  'Cutting week',
  'Bulking week',
  'Study night',
  'Road trip',
  'Game day',
  'Light day',
];

const days = [
  { breakfast: [[1414, 250], [1704, 120]], lunch: [[603, 150], [2375, 100]], dinner: [[4464, 200], [2683, 120]], snack: [[3399, 32]] },
  { breakfast: [[3709, 64], [3399, 32]], lunch: [[3049, 150], [2241, 150]], snack: [[1696, 180]] },
  { breakfast: [[1414, 250]], dinner: [[603, 200], [2241, 200], [2375, 150]] },
  { lunch: [[4464, 250], [2683, 150]], snack: [[1704, 120], [1696, 180]] },
];

function round(number) {
  return Math.round(number * 100) / 100;
}

function buildItems(plan, day) {
  const items = [];
  for (const [mealType, entries] of Object.entries(day)) {
    for (const [code, grams] of entries) {
      const food = foods.find((f) => f.code === code);
      items.push({
        owner: plan.owner,
        plan: plan._id,
        mealType,
        foodCode: food.code,
        foodName: food.name,
        grams,
        calories: round((food.calories * grams) / 100),
        protein: round((food.protein * grams) / 100),
        carbs: round((food.carbs * grams) / 100),
        fat: round((food.fat * grams) / 100),
      });
    }
  }
  return items;
}

await connectDb();

await Promise.all([User.syncIndexes(), MealPlan.syncIndexes(), MealItem.syncIndexes()]);

await MealItem.deleteMany({});
await MealPlan.deleteMany({});
await User.deleteMany({});

const users = await User.insertMany(
  await Promise.all(
    seedUsers.map(async ({ name, email, password }) => ({ name, email, passwordHash: await hashPassword(password) })),
  ),
);

const plans = [];
for (let i = 0; i < 30; i++) {
  const date = new Date(Date.UTC(2026, 10, 15 + i)).toISOString().slice(0, 10);
  plans.push({
    owner: users[i % 2]._id,
    name: `${planNames[i % planNames.length]}${i >= planNames.length ? ' 2' : ''}`,
    date,
    calorieGoal: 1800 + (i % 7) * 200,
    proteinGoal: i % 4 === 3 ? null : 100 + (i % 5) * 20,
    notes: i % 3 === 0 ? 'Drink lots of water' : '',
  });
}
const savedPlans = await MealPlan.insertMany(plans);

let items = [];
savedPlans.forEach((plan, index) => {
  if (index % 5 !== 4) {
    items = items.concat(buildItems(plan, days[index % days.length]));
  }
});
const savedItems = await MealItem.insertMany(items);

console.log(`Seeded ${users.length} users, ${savedPlans.length} meal plans and ${savedItems.length} meal items`);
await mongoose.disconnect();

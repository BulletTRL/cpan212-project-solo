const plans = [
  {
    id: crypto.randomUUID(),
    name: 'Gym day',
    date: '2026-12-01',
    calorieGoal: 2800,
    proteinGoal: 160,
    notes: 'Leg day, eat more carbs',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: 'School day',
    date: '2026-12-02',
    calorieGoal: 2200,
    proteinGoal: 120,
    notes: 'Pack lunch the night before',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    name: 'Rest day',
    date: '2026-12-03',
    calorieGoal: 2000,
    proteinGoal: null,
    notes: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function findPlans() {
  return plans;
}

export function findPlanById(id) {
  return plans.find((plan) => plan.id === id);
}

export function insertPlan(fields) {
  const now = new Date().toISOString();
  const plan = { id: crypto.randomUUID(), ...fields, createdAt: now, updatedAt: now };
  plans.push(plan);
  return plan;
}

export function updatePlanById(id, fields) {
  const plan = findPlanById(id);
  if (!plan) {
    return null;
  }
  Object.assign(plan, fields, { updatedAt: new Date().toISOString() });
  return plan;
}

export function deletePlanById(id) {
  const index = plans.findIndex((plan) => plan.id === id);
  if (index === -1) {
    return false;
  }
  plans.splice(index, 1);
  return true;
}

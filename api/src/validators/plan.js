export function validatePlanInput(body, { partial = false } = {}) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { value: {}, errors: { body: 'Send a JSON object' } };
  }

  const value = {};
  const errors = {};
  const shouldCheck = (field) => !partial || body[field] !== undefined;

  if (shouldCheck('name')) {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (name.length < 1 || name.length > 60) {
      errors.name = 'Name must be 1 to 60 characters';
    } else {
      value.name = name;
    }
  }

  if (shouldCheck('date')) {
    if (
      typeof body.date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(body.date) ||
      Number.isNaN(Date.parse(body.date))
    ) {
      errors.date = 'Date must look like 2026-12-01';
    } else {
      value.date = body.date;
    }
  }

  if (shouldCheck('calorieGoal')) {
    if (!Number.isInteger(body.calorieGoal) || body.calorieGoal < 800 || body.calorieGoal > 6000) {
      errors.calorieGoal = 'Calorie goal must be a whole number from 800 to 6000';
    } else {
      value.calorieGoal = body.calorieGoal;
    }
  }

  if (body.proteinGoal === undefined) {
    if (!partial) value.proteinGoal = null;
  } else if (body.proteinGoal === null) {
    value.proteinGoal = null;
  } else if (typeof body.proteinGoal !== 'number' || body.proteinGoal < 0 || body.proteinGoal > 400) {
    errors.proteinGoal = 'Protein goal must be a number from 0 to 400';
  } else {
    value.proteinGoal = body.proteinGoal;
  }

  if (body.notes === undefined) {
    if (!partial) value.notes = '';
  } else if (typeof body.notes !== 'string' || body.notes.length > 300) {
    errors.notes = 'Notes must be text, 300 characters or fewer';
  } else {
    value.notes = body.notes.trim();
  }

  if (partial && Object.keys(value).length === 0 && Object.keys(errors).length === 0) {
    errors.body = 'Send at least one field to change';
  }

  return { value, errors };
}

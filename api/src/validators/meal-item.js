export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

export function validateMealItemInput(body, { partial = false } = {}) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { value: {}, errors: { body: 'Send a JSON object' } };
  }

  const value = {};
  const errors = {};
  const shouldCheck = (field) => !partial || body[field] !== undefined;

  if (!partial) {
    if (typeof body.planId !== 'string' || body.planId.trim() === '') {
      errors.planId = 'planId is required';
    } else {
      value.planId = body.planId.trim();
    }

    if (!Number.isInteger(body.foodCode) || body.foodCode < 1) {
      errors.foodCode = 'foodCode must be a CNF food code, for example 603';
    } else {
      value.foodCode = body.foodCode;
    }
  }

  if (shouldCheck('mealType')) {
    if (!MEAL_TYPES.includes(body.mealType)) {
      errors.mealType = `Meal type must be one of: ${MEAL_TYPES.join(', ')}`;
    } else {
      value.mealType = body.mealType;
    }
  }

  if (shouldCheck('grams')) {
    if (typeof body.grams !== 'number' || body.grams < 1 || body.grams > 2000) {
      errors.grams = 'Grams must be a number from 1 to 2000';
    } else {
      value.grams = body.grams;
    }
  }

  if (partial && Object.keys(value).length === 0 && Object.keys(errors).length === 0) {
    errors.body = 'Send mealType or grams to change';
  }

  return { value, errors };
}

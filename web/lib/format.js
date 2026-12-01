export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

export function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-CA', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function percentOf(value, goal) {
  if (!goal) {
    return 0;
  }
  return Math.min(100, Math.round((value / goal) * 100));
}

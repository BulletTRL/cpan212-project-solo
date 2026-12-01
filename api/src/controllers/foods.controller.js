import { getFood, searchFoods } from '../services/cnf.service.js';
import { HttpError } from '../utils/http-error.js';

export async function searchFoodList(req, res) {
  const { q } = req.query;
  if (typeof q !== 'string' || q.trim().length < 2 || q.length > 50) {
    throw new HttpError(400, 'Invalid query', { q: 'Send q once, 2 to 50 characters' });
  }
  res.json({ data: await searchFoods(q.trim()) });
}

export async function getFoodByCode(req, res) {
  const code = Number(req.params.code);
  const food = Number.isInteger(code) && code > 0 ? await getFood(code) : null;
  if (!food) {
    throw new HttpError(404, 'Food not found');
  }
  res.json({ data: food });
}

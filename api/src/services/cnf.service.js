import { HttpError } from '../utils/http-error.js';

const API_BASE_URL = process.env.CNF_API_BASE_URL ?? 'https://food-nutrition.canada.ca/api/canadian-nutrient-file';
const TIMEOUT_MS = Number(process.env.CNF_TIMEOUT_MS ?? 8000);
const CACHE_TTL_MS = Number(process.env.CNF_CACHE_TTL_MS ?? 60 * 60 * 1000);

const NUTRIENT_IDS = {
  calories: 208,
  protein: 203,
  fat: 204,
  carbs: 205,
};

const cache = new Map();

async function fetchJson(path) {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) {
      throw new HttpError(502, 'The Canadian Nutrient File API returned an error', { status: res.status });
    }
    return await res.json();
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    if (error.name === 'TimeoutError') {
      throw new HttpError(504, 'The Canadian Nutrient File API took too long to answer');
    }
    throw new HttpError(502, 'Could not reach the Canadian Nutrient File API');
  }
}

async function getCached(key, load) {
  const saved = cache.get(key);
  if (saved && saved.expiresAt > Date.now()) {
    console.log(`CNF cache hit: ${key}`);
    return saved.value;
  }
  console.log(`CNF cache miss: ${key}`);
  const value = await load();
  cache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
  return value;
}

function getFoodList() {
  return getCached('food-list', async () => {
    const foods = await fetchJson('/food/?lang=en&type=json');
    return foods.map((food) => ({ code: food.food_code, name: food.food_description }));
  });
}

export async function searchFoods(q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const foods = await getFoodList();
  return foods
    .filter((food) => words.every((word) => food.name.toLowerCase().includes(word)))
    .slice(0, 20);
}

export async function getFood(code) {
  const foods = await getFoodList();
  const food = foods.find((item) => item.code === code);
  if (!food) {
    return null;
  }

  const nutrients = await getCached(`nutrients-${code}`, () =>
    fetchJson(`/nutrientamount/?id=${code}&lang=en&type=json`)
  );

  const per100g = {};
  for (const [name, id] of Object.entries(NUTRIENT_IDS)) {
    const nutrient = nutrients.find((n) => n.nutrient_name_id === id);
    per100g[name] = nutrient ? Math.round(nutrient.nutrient_value * 100) / 100 : 0;
  }

  return { code: food.code, name: food.name, per100g };
}

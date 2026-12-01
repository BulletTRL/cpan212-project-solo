const API_ORIGIN = process.env.API_ORIGIN ?? 'http://localhost:4000';

async function fetchFromApi(path) {
  return fetch(`${API_ORIGIN}${path}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
}

export async function getPlans() {
  const res = await fetchFromApi('/api/plans');
  if (!res.ok) {
    throw new Error(`The API answered ${res.status} when loading meal plans`);
  }
  const body = await res.json();
  return body.data;
}

export async function getPlanById(id) {
  const res = await fetchFromApi(`/api/plans/${encodeURIComponent(id)}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`The API answered ${res.status} when loading meal plan ${id}`);
  }
  const body = await res.json();
  return body.data;
}

export async function getFood(code) {
  const res = await fetchFromApi(`/api/foods/${code}`);
  if (!res.ok) {
    return null;
  }
  const body = await res.json();
  return body.data;
}

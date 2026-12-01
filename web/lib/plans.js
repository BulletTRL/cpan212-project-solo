const API_ORIGIN = process.env.API_ORIGIN ?? 'http://localhost:4000';

async function fetchFromApi(path) {
  return fetch(`${API_ORIGIN}${path}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
}

export async function getPlans({ q, sort, page, limit } = {}) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries({ q, sort, page, limit })) {
    if (value) {
      params.set(name, value);
    }
  }
  const res = await fetchFromApi(`/api/plans?${params}`);
  if (!res.ok) {
    await res.text();
    throw new Error(`The API answered ${res.status} when loading meal plans`);
  }
  return res.json();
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

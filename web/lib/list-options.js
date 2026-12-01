export const PAGE_SIZE = 6;

export const SORT_OPTIONS = [
  { value: '-date', label: 'Newest date' },
  { value: 'date', label: 'Oldest date' },
  { value: 'name', label: 'Name A to Z' },
  { value: '-calorieGoal', label: 'Highest calorie goal' },
];

const DEFAULT_SORT = SORT_OPTIONS[0].value;

export function readListOptions(searchParams) {
  const { q, sort, page } = searchParams;
  return {
    q: typeof q === 'string' ? q.trim().slice(0, 60) : '',
    sort: SORT_OPTIONS.some((option) => option.value === sort) ? sort : DEFAULT_SORT,
    page: typeof page === 'string' && /^[1-9]\d*$/.test(page) ? Number(page) : 1,
  };
}

export function plansHref({ q, sort, page }) {
  const params = new URLSearchParams();
  if (q) {
    params.set('q', q);
  }
  if (sort && sort !== DEFAULT_SORT) {
    params.set('sort', sort);
  }
  if (page > 1) {
    params.set('page', String(page));
  }
  const query = params.toString();
  return query ? `/plans?${query}` : '/plans';
}

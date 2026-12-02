import mongoose from 'mongoose';
import { HttpError } from './http-error.js';

export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 50;
export const SORT_FIELDS = ['date', 'name', 'calorieGoal', 'createdAt'];

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseWholeNumber(text, { min, max }) {
  const number = /^\d+$/.test(text) ? Number(text) : Number.NaN;
  return number >= min && number <= max ? number : null;
}

export function parsePlanListQuery(query) {
  const { q, from, sort = '-date', page = '1', limit = String(DEFAULT_LIMIT) } = query;

  const repeated = Object.entries({ q, from, sort, page, limit }).filter(
    ([, value]) => value !== undefined && typeof value !== 'string',
  );
  if (repeated.length > 0) {
    const details = Object.fromEntries(repeated.map(([name]) => [name, `Send ${name} only once`]));
    throw new HttpError(400, 'Invalid query', details);
  }

  const errors = {};
  const filter = {};

  if (q) {
    if (q.length > 60) {
      errors.q = 'Must be 60 characters or fewer';
    } else {
      filter.name = new RegExp(escapeRegex(q), 'i');
    }
  }

  if (from !== undefined && from !== '') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(from) && !Number.isNaN(Date.parse(from))) {
      filter.date = mongoose.trusted({ $gte: from });
    } else {
      errors.from = 'Must be a date like 2026-12-01';
    }
  }

  const descending = sort.startsWith('-');
  const sortField = descending ? sort.slice(1) : sort;
  if (!SORT_FIELDS.includes(sortField)) {
    errors.sort = `Must be one of: ${SORT_FIELDS.join(', ')}. Put - in front to reverse the order, for example -date`;
  }
  const direction = descending ? -1 : 1;
  const sortBy = { [sortField]: direction, _id: direction };

  const pageNumber = parseWholeNumber(page, { min: 1, max: Number.MAX_SAFE_INTEGER });
  if (pageNumber === null) {
    errors.page = 'Must be a whole number, 1 or more';
  }

  const limitNumber = parseWholeNumber(limit, { min: 1, max: MAX_LIMIT });
  if (limitNumber === null) {
    errors.limit = `Must be a whole number from 1 to ${MAX_LIMIT}`;
  }

  if (Object.keys(errors).length > 0) {
    throw new HttpError(400, 'Invalid query', errors);
  }

  return { filter, sort: sortBy, page: pageNumber, limit: limitNumber };
}

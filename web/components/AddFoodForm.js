'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MEAL_TYPES } from '@/lib/format';

export default function AddFoodForm({ planId }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchMessage, setSearchMessage] = useState('');
  const [food, setFood] = useState(null);
  const [grams, setGrams] = useState('100');
  const [mealType, setMealType] = useState('lunch');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSearch(event) {
    event.preventDefault();
    setSearching(true);
    setSearchMessage('');
    setResults([]);
    setFood(null);
    try {
      const res = await fetch(`/api/foods/search?q=${encodeURIComponent(query)}`);
      const body = await res.json();
      if (!res.ok) {
        setSearchMessage(body.error?.details?.q ?? body.error?.message ?? `The API answered ${res.status}`);
        return;
      }
      setResults(body.data);
      if (body.data.length === 0) {
        setSearchMessage('No foods matched. Try a shorter word.');
      }
    } catch {
      setSearchMessage('Could not reach the API.');
    } finally {
      setSearching(false);
    }
  }

  async function handlePick(code) {
    setSearchMessage('');
    setErrors({});
    setMessage('');
    try {
      const res = await fetch(`/api/foods/${code}`);
      const body = await res.json();
      if (!res.ok) {
        setSearchMessage(body.error?.message ?? `The API answered ${res.status}`);
        return;
      }
      setFood(body.data);
      setResults([]);
    } catch {
      setSearchMessage('Could not reach the API.');
    }
  }

  async function handleAdd(event) {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setMessage('');
    try {
      const res = await fetch('/api/meal-items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, mealType, foodCode: food.code, grams: Number(grams) }),
      });
      const body = await res.json();
      if (!res.ok) {
        setErrors(body.error?.details ?? {});
        setMessage(body.error?.message ?? `The API answered ${res.status}`);
        return;
      }
      setFood(null);
      setQuery('');
      setGrams('100');
      router.refresh();
    } catch {
      setMessage('Could not reach the API.');
    } finally {
      setSaving(false);
    }
  }

  const preview = food && Number(grams) > 0 ? Math.round((food.per100g.calories * Number(grams)) / 100) : null;

  return (
    <section className="card">
      <h2>Add a food</h2>

      <form className="search" onSubmit={handleSearch}>
        <label htmlFor="food-search" className="sr-only">
          Search foods
        </label>
        <input
          id="food-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the Canadian Nutrient File, e.g. chicken breast"
        />
        <button type="submit" className="button" disabled={searching}>
          {searching ? 'Searching...' : 'Search'}
        </button>
      </form>
      {searchMessage && <p role="alert" className="error">{searchMessage}</p>}

      {results.length > 0 && (
        <ul className="results">
          {results.map((result) => (
            <li key={result.code}>
              <button type="button" className="link-button" onClick={() => handlePick(result.code)}>
                {result.name}
              </button>
            </li>
          ))}
        </ul>
      )}

      {food && (
        <form className="form" onSubmit={handleAdd} noValidate>
          <p>
            <strong>{food.name}</strong>
            <br />
            <span className="muted">
              Per 100 g: {food.per100g.calories} kcal &middot; P {food.per100g.protein} g &middot; C{' '}
              {food.per100g.carbs} g &middot; F {food.per100g.fat} g
            </span>
          </p>

          {message && (
            <div className="summary" role="alert">
              <p>{message}</p>
            </div>
          )}

          <div className="row">
            <div className="field">
              <label htmlFor="grams">Grams</label>
              <input
                id="grams"
                type="number"
                value={grams}
                onChange={(event) => setGrams(event.target.value)}
              />
              {errors.grams && <p className="error">{errors.grams}</p>}
            </div>
            <div className="field">
              <label htmlFor="mealType">Meal</label>
              <select id="mealType" value={mealType} onChange={(event) => setMealType(event.target.value)}>
                {MEAL_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.mealType && <p className="error">{errors.mealType}</p>}
            </div>
          </div>
          {errors.foodCode && <p className="error">{errors.foodCode}</p>}

          <button type="submit" className="button" disabled={saving}>
            {saving ? 'Adding...' : `Add to plan${preview !== null ? ` (${preview} kcal)` : ''}`}
          </button>
        </form>
      )}
    </section>
  );
}

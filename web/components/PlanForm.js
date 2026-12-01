'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PlanForm({ plan }) {
  const router = useRouter();
  const editing = Boolean(plan);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    setErrors({});
    setMessage('');

    const proteinGoal = form.get('proteinGoal');
    const calorieGoal = form.get('calorieGoal');

    try {
      const res = await fetch(editing ? `/api/plans/${plan.id}` : '/api/plans', {
        method: editing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          date: form.get('date'),
          calorieGoal: calorieGoal === '' ? '' : Number(calorieGoal),
          proteinGoal: proteinGoal === '' ? null : Number(proteinGoal),
          notes: form.get('notes'),
        }),
      });
      const body = await res.json();

      if (!res.ok) {
        setErrors(body.error?.details ?? {});
        setMessage(body.error?.message ?? `The API answered ${res.status}`);
        return;
      }
      router.push(`/plans/${body.data.id}`);
      router.refresh();
    } catch {
      setMessage('Could not reach the PlatePlan API. Check that it is running.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {message && (
        <div className="summary" role="alert">
          <p>{message}</p>
          {errors.body && <p>{errors.body}</p>}
        </div>
      )}

      <form className="form card" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Plan name</label>
          <input id="name" name="name" defaultValue={plan?.name ?? ''} placeholder="Gym day" />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" defaultValue={plan?.date ?? ''} />
          {errors.date && <p className="error">{errors.date}</p>}
        </div>

        <div className="row">
          <div className="field">
            <label htmlFor="calorieGoal">Calorie goal (kcal)</label>
            <input id="calorieGoal" name="calorieGoal" type="number" defaultValue={plan?.calorieGoal ?? ''} />
            {errors.calorieGoal && <p className="error">{errors.calorieGoal}</p>}
          </div>

          <div className="field">
            <label htmlFor="proteinGoal">
              Protein goal (g) <span className="muted">(optional)</span>
            </label>
            <input id="proteinGoal" name="proteinGoal" type="number" defaultValue={plan?.proteinGoal ?? ''} />
            {errors.proteinGoal && <p className="error">{errors.proteinGoal}</p>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="notes">
            Notes <span className="muted">(optional)</span>
          </label>
          <textarea id="notes" name="notes" rows={3} defaultValue={plan?.notes ?? ''} />
          {errors.notes && <p className="error">{errors.notes}</p>}
        </div>

        <button type="submit" className="button" disabled={submitting}>
          {submitting ? 'Saving...' : editing ? 'Save changes' : 'Create plan'}
        </button>
      </form>
    </>
  );
}

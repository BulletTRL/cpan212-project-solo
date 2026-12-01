'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PlanCard from '@/components/PlanCard';
import { useStarredPlans } from '@/components/StarredPlansProvider';

export default function StarredPage() {
  const { starredIds } = useStarredPlans();
  const [plans, setPlans] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadPlans() {
      try {
        const responses = await Promise.all(starredIds.map((id) => fetch(`/api/plans/${id}`)));
        const found = [];
        for (const res of responses) {
          if (res.ok) {
            const body = await res.json();
            found.push({ ...body.data, itemCount: body.data.items.length });
          } else if (res.status !== 404) {
            throw new Error(`The API answered ${res.status}`);
          }
        }
        setPlans(found);
      } catch (err) {
        setError(err.message);
      }
    }
    loadPlans();
  }, [starredIds]);

  if (error) {
    return (
      <>
        <h1>Starred plans</h1>
        <p role="alert">Could not load your starred plans. {error}</p>
      </>
    );
  }

  if (plans === null) {
    return (
      <>
        <h1>Starred plans</h1>
        <p role="status">Loading starred plans...</p>
      </>
    );
  }

  return (
    <>
      <h1>Starred plans</h1>
      {plans.length === 0 ? (
        <p className="card">
          Nothing starred yet. Press Star on any plan in <Link href="/plans">your meal plans</Link>.
        </p>
      ) : (
        <ul className="plan-list">
          {plans.map((plan) => (
            <li key={plan.id}>
              <PlanCard plan={plan} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

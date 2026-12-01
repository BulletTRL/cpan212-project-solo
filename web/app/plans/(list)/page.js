import Link from 'next/link';
import PlanCard from '@/components/PlanCard';
import { getPlans } from '@/lib/plans';

export const metadata = {
  title: 'Meal plans',
};

export default async function PlansPage() {
  const plans = await getPlans();

  return (
    <>
      <div className="page-title">
        <h1>Meal plans</h1>
        <Link href="/plans/new" className="button">
          New plan
        </Link>
      </div>

      {plans.length === 0 ? (
        <p className="card">
          No meal plans yet. <Link href="/plans/new">Make your first one</Link>.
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

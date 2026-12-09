import Link from 'next/link';
import StarButton from './StarButton';
import { formatDate, percentOf } from '@/lib/format';

export default function PlanCard({ plan }) {
  const percent = percentOf(plan.totals.calories, plan.calorieGoal);

  return (
    <article className="card plan-card">
      <div className="plan-card-top">
        <div>
          <h2>
            <Link href={`/plans/${plan.id}`}>{plan.name}</Link>
          </h2>
          <p className="muted">
            {formatDate(plan.date)} &middot; by {plan.owner.name}
          </p>
        </div>
        <StarButton planId={plan.id} />
      </div>
      <p>
        {plan.totals.calories} / {plan.calorieGoal} kcal &middot; {plan.itemCount}{' '}
        {plan.itemCount === 1 ? 'food' : 'foods'}
      </p>
      <div className="bar" aria-hidden="true">
        <div className="bar-fill" style={{ width: `${percent}%` }} />
      </div>
    </article>
  );
}

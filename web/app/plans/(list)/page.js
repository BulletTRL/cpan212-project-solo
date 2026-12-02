import Link from 'next/link';
import PlanCard from '@/components/PlanCard';
import PlanFilters from '@/components/PlanFilters';
import Pagination from '@/components/Pagination';
import { getPlans } from '@/lib/plans';
import { PAGE_SIZE, plansHref, readListOptions } from '@/lib/list-options';

export const metadata = {
  title: 'Meal plans',
};

export default async function PlansPage({ searchParams }) {
  const options = readListOptions(await searchParams);
  const { data: plans, page, total, totalPages } = await getPlans({ ...options, limit: PAGE_SIZE });

  return (
    <>
      <div className="page-title">
        <h1>Meal plans</h1>
        <Link href="/plans/new" className="button">
          New plan
        </Link>
      </div>

      <PlanFilters q={options.q} sort={options.sort} />

      <p className="muted">{total === 1 ? '1 meal plan' : `${total} meal plans`}</p>

      {plans.length === 0 ? (
        <p className="card">
          {options.q ? (
            <>
              No meal plans match &quot;{options.q}&quot;. <Link href={plansHref({ sort: options.sort })}>Show all plans</Link>.
            </>
          ) : total > 0 ? (
            <>
              Nothing on this page. Go back to the <Link href={plansHref({ sort: options.sort })}>first page</Link>.
            </>
          ) : (
            <>
              No meal plans yet. <Link href="/plans/new">Make your first one</Link>.
            </>
          )}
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

      <Pagination q={options.q} sort={options.sort} page={page} totalPages={totalPages} />
    </>
  );
}

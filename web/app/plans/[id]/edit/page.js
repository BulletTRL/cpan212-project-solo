import Link from 'next/link';
import { notFound } from 'next/navigation';
import PlanForm from '@/components/PlanForm';
import { getPlanById } from '@/lib/plans';

export const metadata = {
  title: 'Edit meal plan',
};

export default async function EditPlanPage({ params }) {
  const { id } = await params;
  const plan = await getPlanById(id);

  if (!plan) {
    notFound();
  }

  return (
    <>
      <p>
        <Link href={`/plans/${plan.id}`}>Back to {plan.name}</Link>
      </p>
      <h1>Edit {plan.name}</h1>
      <PlanForm plan={plan} />
    </>
  );
}

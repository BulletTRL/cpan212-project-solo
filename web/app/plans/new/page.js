import PlanForm from '@/components/PlanForm';

export const metadata = {
  title: 'New meal plan',
};

export default function NewPlanPage() {
  return (
    <>
      <h1>New meal plan</h1>
      <PlanForm />
    </>
  );
}

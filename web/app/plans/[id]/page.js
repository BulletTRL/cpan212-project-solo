import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StarButton from '@/components/StarButton';
import DeletePlanButton from '@/components/DeletePlanButton';
import RemoveItemButton from '@/components/RemoveItemButton';
import AddFoodForm from '@/components/AddFoodForm';
import FoodFacts from '@/components/FoodFacts';
import MacroChart from '@/components/MacroChart';
import OwnerOnly from '@/components/OwnerOnly';
import { getPlanById } from '@/lib/plans';
import { MEAL_TYPES, formatDate, percentOf } from '@/lib/format';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const plan = await getPlanById(id);
  return { title: plan ? plan.name : 'Meal plan not found' };
}

export default async function PlanPage({ params }) {
  const { id } = await params;
  const plan = await getPlanById(id);

  if (!plan) {
    notFound();
  }

  const calorieGoalPercent = percentOf(plan.totals.calories, plan.calorieGoal);
  const proteinGoalPercent = percentOf(plan.totals.protein, plan.proteinGoal);

  return (
    <article>
      <p>
        <Link href="/plans">Back to all meal plans</Link>
      </p>

      <div className="page-title">
        <div>
          <h1>{plan.name}</h1>
          <p className="muted">
            {formatDate(plan.date)} &middot; by {plan.owner.name}
          </p>
        </div>
        <div className="actions">
          <StarButton planId={plan.id} />
          <OwnerOnly ownerId={plan.owner.id}>
            <Link href={`/plans/${plan.id}/edit`} className="button secondary">
              Edit plan
            </Link>
            <DeletePlanButton planId={plan.id} />
          </OwnerOnly>
        </div>
      </div>

      {plan.notes && <p>{plan.notes}</p>}

      <section className="card">
        <h2>Today&apos;s totals</h2>
        <p>
          <strong>{plan.totals.calories}</strong> of {plan.calorieGoal} kcal
        </p>
        <div className="bar" aria-hidden="true">
          <div className="bar-fill" style={{ width: `${calorieGoalPercent}%` }} />
        </div>
        {plan.proteinGoal !== null && (
          <>
            <p>
              <strong>{plan.totals.protein} g</strong> of {plan.proteinGoal} g protein
            </p>
            <div className="bar" aria-hidden="true">
              <div className="bar-fill protein" style={{ width: `${proteinGoalPercent}%` }} />
            </div>
          </>
        )}
        <p className="muted">
          Carbs {plan.totals.carbs} g &middot; Fat {plan.totals.fat} g
        </p>
      </section>

      <section className="card">
        <h2>Where the calories come from</h2>
        <MacroChart totals={plan.totals} items={plan.items} />
      </section>

      <section className="card">
        <h2>Meals</h2>
        {plan.items.length === 0 && <p>No foods in this plan yet.</p>}
        {MEAL_TYPES.map((mealType) => {
          const items = plan.items.filter((item) => item.mealType === mealType);
          if (items.length === 0) {
            return null;
          }
          return (
            <div key={mealType} className="meal">
              <h3>{mealType}</h3>
              <ul className="item-list">
                {items.map((item) => (
                  <li key={item.id}>
                    <div>
                      <strong>{item.foodName}</strong>
                      <span className="muted">
                        {' '}
                        &middot; {item.grams} g &middot; {item.calories} kcal &middot; P {item.protein} g &middot; C{' '}
                        {item.carbs} g &middot; F {item.fat} g
                      </span>
                    </div>
                    <OwnerOnly ownerId={plan.owner.id}>
                      <RemoveItemButton itemId={item.id} />
                    </OwnerOnly>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <OwnerOnly ownerId={plan.owner.id}>
        <AddFoodForm planId={plan.id} />
      </OwnerOnly>

      <section className="card">
        <h2>Per 100 g, from the Canadian Nutrient File</h2>
        <Suspense fallback={<p role="status">Loading food facts...</p>}>
          <FoodFacts items={plan.items} />
        </Suspense>
      </section>
    </article>
  );
}

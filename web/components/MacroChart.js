import { MEAL_TYPES } from '@/lib/format';

const RADIUS = 60;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function MacroChart({ totals, items }) {
  const macros = [
    { name: 'Protein', grams: totals.protein, kcal: totals.protein * 4, className: 'protein' },
    { name: 'Carbs', grams: totals.carbs, kcal: totals.carbs * 4, className: 'carbs' },
    { name: 'Fat', grams: totals.fat, kcal: totals.fat * 9, className: 'fat' },
  ];
  const macroKcal = macros.reduce((sum, macro) => sum + macro.kcal, 0);

  if (macroKcal === 0) {
    return <p>Add some foods to see where your calories come from.</p>;
  }

  let offset = 0;
  const slices = macros.map((macro) => {
    const share = macro.kcal / macroKcal;
    const slice = { ...macro, share, length: share * CIRCUMFERENCE, offset };
    offset += slice.length;
    return slice;
  });

  const mealCalories = MEAL_TYPES.map((mealType) => ({
    mealType,
    calories: items
      .filter((item) => item.mealType === mealType)
      .reduce((sum, item) => sum + item.calories, 0),
  })).map((meal) => ({ ...meal, calories: Math.round(meal.calories) }));
  const biggestMeal = Math.max(...mealCalories.map((meal) => meal.calories), 1);

  return (
    <div className="chart">
      <div className="donut">
        <svg viewBox="0 0 160 160" role="img" aria-label="Share of calories from protein, carbs and fat">
          <circle className="donut-track" cx="80" cy="80" r={RADIUS} />
          {slices.map((slice) => (
            <circle
              key={slice.name}
              className={`donut-slice ${slice.className}`}
              cx="80"
              cy="80"
              r={RADIUS}
              strokeDasharray={`${slice.length} ${CIRCUMFERENCE - slice.length}`}
              strokeDashoffset={-slice.offset}
            />
          ))}
        </svg>
        <ul className="legend">
          {slices.map((slice) => (
            <li key={slice.name}>
              <span className={`swatch ${slice.className}`} />
              {slice.name} {Math.round(slice.share * 100)}% <span className="muted">({slice.grams} g)</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="meal-bars">
        <h3 className="chart-title">Calories by meal</h3>
        {mealCalories.map((meal) => (
          <div key={meal.mealType} className="meal-bar">
            <span className="meal-name">{meal.mealType}</span>
            <div className="bar">
              <div className="bar-fill" style={{ width: `${Math.round((meal.calories / biggestMeal) * 100)}%` }} />
            </div>
            <span className="muted">{meal.calories} kcal</span>
          </div>
        ))}
      </div>
    </div>
  );
}

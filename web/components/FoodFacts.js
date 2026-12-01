import { getFood } from '@/lib/plans';

export default async function FoodFacts({ items }) {
  const codes = [...new Set(items.map((item) => item.foodCode))];
  if (codes.length === 0) {
    return <p className="muted">Add a food to see its values here.</p>;
  }

  const foods = await Promise.all(codes.map((code) => getFood(code)));
  const found = foods.filter(Boolean);
  if (found.length === 0) {
    return <p role="alert">The Canadian Nutrient File couldn&apos;t be reached right now.</p>;
  }

  return (
    <table className="facts">
      <thead>
        <tr>
          <th>Food</th>
          <th>kcal</th>
          <th>Protein</th>
          <th>Carbs</th>
          <th>Fat</th>
        </tr>
      </thead>
      <tbody>
        {found.map((food) => (
          <tr key={food.code}>
            <td>{food.name}</td>
            <td>{food.per100g.calories}</td>
            <td>{food.per100g.protein} g</td>
            <td>{food.per100g.carbs} g</td>
            <td>{food.per100g.fat} g</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

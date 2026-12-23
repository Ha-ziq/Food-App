import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFoods, removeFood } from "../foodsSlice";
import FoodCard from "../components/FoodCard";

export default function FoodListPage() {
  const dispatch = useDispatch();
  const { items: foods, loading, error } = useSelector((state) => state.foods);

  // Ask the store to load the foods once, when the page opens
  useEffect(() => {
    dispatch(fetchFoods());
  }, [dispatch]);

  function handleDelete(id) {
    if (!window.confirm("Delete this food?")) return;

    dispatch(removeFood(id)); // the slice removes it from the list when Rails is done
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Menu</h1>

      {foods.length === 0 && <p>No foods yet.</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

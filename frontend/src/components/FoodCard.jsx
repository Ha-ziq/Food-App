import { Link } from 'react-router'

// Shows one food in the menu list.
//   food     - the food to show
//   onDelete - the list page's function; we call it when Delete is clicked
export default function FoodCard({ food, onDelete }) {
  return (
    <div className="bg-white border rounded p-4">
      <div className="flex justify-between">
        <Link to={`/foods/${food.id}`} className="font-semibold hover:underline">
          {food.name}
        </Link>
        <span className="font-semibold">${food.price}</span>
      </div>

      <p className="text-sm text-gray-600 my-2">{food.description}</p>

      <p className="text-sm">
        {food.category} · {food.available ? 'Available' : 'Not available'}
      </p>

      <div className="flex gap-4 mt-3 text-sm">
        <Link to={`/foods/${food.id}/edit`} className="text-blue-600">Edit</Link>
        <button onClick={() => onDelete(food.id)} className="text-red-600">Delete</button>
      </div>
    </div>
  )
}

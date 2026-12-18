import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { deleteFood, getFoods } from '../api/foods'

export default function FoodListPage() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load the foods once, when the page opens
  useEffect(() => {
    getFoods()
      .then((data) => {
        setFoods(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load foods. Is the Rails server running?')
        setLoading(false)
      })
  }, [])

  async function handleDelete(id) {
    if (!window.confirm('Delete this food?')) return

    await deleteFood(id)
    // Remove the deleted food from the list on screen
    setFoods(foods.filter((food) => food.id !== id))
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Menu</h1>

      {foods.length === 0 && <p>No foods yet.</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        {foods.map((food) => (
          <div key={food.id} className="bg-white border rounded p-4">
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
              <button onClick={() => handleDelete(food.id)} className="text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

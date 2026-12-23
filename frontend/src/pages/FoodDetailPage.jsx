import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router'
import { fetchFood, removeFood } from '../foodsSlice'

export default function FoodDetailPage() {
  const { id } = useParams() // the :id from the URL (a string, e.g. "3")
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(true)

  // Find this food in the store. Number(id) because the URL gives "3" but the food's id is 3.
  const food = useSelector((state) => state.foods.items.find((item) => item.id === Number(id)))

  // Ask Rails for this food (needed after a page refresh, when the store is empty)
  useEffect(() => {
    dispatch(fetchFood(id)).then(() => setLoading(false))
  }, [dispatch, id])

  async function handleDelete() {
    if (!window.confirm('Delete this food?')) return

    await dispatch(removeFood(food.id))
    navigate('/') // go back to the list
  }

  // If we already have the food in the store, show it straight away (no "Loading...")
  if (!food && loading) return <p>Loading...</p>
  if (!food) return <p>Food not found. <Link to="/" className="text-blue-600">Back</Link></p>

  return (
    <div className="bg-white border rounded p-6">
      <Link to="/" className="text-sm text-blue-600">← Back to menu</Link>

      <h1 className="text-2xl font-bold mt-2">{food.name}</h1>
      <p className="text-xl my-2">${food.price}</p>
      <p className="text-gray-600">{food.description}</p>
      <p className="mt-2">Category: {food.category}</p>
      <p>Status: {food.available ? 'Available' : 'Not available'}</p>

      <div className="flex gap-4 mt-4">
        <Link to={`/foods/${food.id}/edit`} className="bg-blue-600 text-white px-4 py-2 rounded">Edit</Link>
        <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Delete</button>
      </div>
    </div>
  )
}

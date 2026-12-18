import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { deleteFood, getFood } from '../api/foods'

export default function FoodDetailPage() {
  const { id } = useParams() // the :id from the URL
  const navigate = useNavigate()
  const [food, setFood] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load this food when the page opens
  useEffect(() => {
    getFood(id).then((data) => {
      setFood(data)
      setLoading(false)
    })
  }, [id])

  async function handleDelete() {
    if (!window.confirm('Delete this food?')) return

    await deleteFood(id)
    navigate('/') // go back to the list
  }

  if (loading) return <p>Loading...</p>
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

import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getFood, updateFood } from '../api/foods'
import FoodForm from '../components/FoodForm'

export default function EditFoodPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [food, setFood] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errors, setErrors] = useState({})

  // Load the food so the form can be filled in
  useEffect(() => {
    getFood(id).then((data) => {
      setFood(data)
      setLoading(false)
    })
  }, [id])

  // FoodForm calls this with the field values
  async function saveFood(updatedFood) {
    const result = await updateFood(id, updatedFood)

    if (result.errors) {
      setErrors(result.errors)
    } else {
      navigate(`/foods/${id}`)
    }
  }

  if (loading) return <p>Loading...</p>
  if (!food) return <p>Food not found.</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit {food.name}</h1>
      <FoodForm food={food} errors={errors} onSave={saveFood} buttonText="Update Food" />
    </div>
  )
}

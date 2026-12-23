import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router'
import { editFood, fetchFood } from '../foodsSlice'
import FoodForm from '../components/FoodForm'

export default function EditFoodPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(true)
  const [errors, setErrors] = useState({}) // form errors stay here: only this page needs them

  // Find this food in the store (same as the detail page)
  const food = useSelector((state) => state.foods.items.find((item) => item.id === Number(id)))

  // Ask Rails for this food (needed after a page refresh, when the store is empty)
  useEffect(() => {
    dispatch(fetchFood(id)).then(() => setLoading(false))
  }, [dispatch, id])

  // FoodForm calls this with the field values
  async function saveFood(updatedFood) {
    try {
      await dispatch(editFood({ id: food.id, food: updatedFood })).unwrap()
      navigate(`/foods/${food.id}`)
    } catch (railsErrors) {
      setErrors(railsErrors)
    }
  }

  if (!food && loading) return <p>Loading...</p>
  if (!food) return <p>Food not found.</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit {food.name}</h1>
      <FoodForm food={food} errors={errors} onSave={saveFood} buttonText="Update Food" />
    </div>
  )
}

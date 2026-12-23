import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { addFood } from '../foodsSlice'
import FoodForm from '../components/FoodForm'

export default function NewFoodPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [errors, setErrors] = useState({}) // form errors stay here: only this page needs them

  // Empty values for a brand new food
  const emptyFood = { name: '', description: '', price: '', category: '', available: true }

  // FoodForm calls this with the field values
  async function saveFood(food) {
    try {
      // .unwrap() gives back the saved food, or throws the errors from Rails
      const savedFood = await dispatch(addFood(food)).unwrap()
      navigate(`/foods/${savedFood.id}`) // saved: go to the new food's page
    } catch (railsErrors) {
      setErrors(railsErrors) // Rails said no: show the errors
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add Food</h1>
      <FoodForm food={emptyFood} errors={errors} onSave={saveFood} buttonText="Create Food" />
    </div>
  )
}

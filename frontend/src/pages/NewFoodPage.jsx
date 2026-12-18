import { useState } from 'react'
import { useNavigate } from 'react-router'
import { createFood } from '../api/foods'
import FoodForm from '../components/FoodForm'

export default function NewFoodPage() {
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})

  // Empty values for a brand new food
  const emptyFood = { name: '', description: '', price: '', category: '', available: true }

  // FoodForm calls this with the field values
  async function saveFood(food) {
    const result = await createFood(food)

    if (result.errors) {
      setErrors(result.errors) // Rails said no: show the errors
    } else {
      navigate(`/foods/${result.data.id}`) // saved: go to the new food's page
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add Food</h1>
      <FoodForm food={emptyFood} errors={errors} onSave={saveFood} buttonText="Create Food" />
    </div>
  )
}

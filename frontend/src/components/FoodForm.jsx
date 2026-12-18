import { useState } from 'react'

// The same form is used for "New food" and "Edit food".
//   food       - starting values for the fields
//   errors     - errors from Rails, e.g. { name: ["can't be blank"] }
//   onSave     - the page's function; we call it with the field values
//   buttonText - "Create Food" or "Update Food"
export default function FoodForm({ food, errors, onSave, buttonText }) {
  const [name, setName] = useState(food.name)
  const [description, setDescription] = useState(food.description || '')
  const [price, setPrice] = useState(food.price)
  const [category, setCategory] = useState(food.category)
  const [available, setAvailable] = useState(food.available)

  // Runs when the button is clicked (the browser's form submit event)
  function handleSubmit(event) {
    event.preventDefault() // stop the page from reloading
    onSave({ name, description, price, category, available }) // give the values to the page
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border rounded p-6 space-y-4">
      <div>
        <label className="block font-medium">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded w-full p-2"
        />
        {errors.name && <p className="text-red-600 text-sm">Name {errors.name.join(', ')}</p>}
      </div>

      <div>
        <label className="block font-medium">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border rounded w-full p-2"
        />
      </div>

      <div>
        <label className="block font-medium">Price</label>
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border rounded w-full p-2"
        />
        {errors.price && <p className="text-red-600 text-sm">Price {errors.price.join(', ')}</p>}
      </div>

      <div>
        <label className="block font-medium">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded w-full p-2"
        >
          <option value="">Choose a category</option>
          <option value="Starter">Starter</option>
          <option value="Main">Main</option>
          <option value="Dessert">Dessert</option>
          <option value="Drink">Drink</option>
        </select>
        {errors.category && <p className="text-red-600 text-sm">Category {errors.category.join(', ')}</p>}
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
        />
        Available
      </label>

      <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded">
        {buttonText}
      </button>
    </form>
  )
}

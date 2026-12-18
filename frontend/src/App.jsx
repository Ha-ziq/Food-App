import { Link, Route, Routes } from 'react-router'
import EditFoodPage from './pages/EditFoodPage'
import FoodDetailPage from './pages/FoodDetailPage'
import FoodListPage from './pages/FoodListPage'
import NewFoodPage from './pages/NewFoodPage'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-orange-600">Food App</Link>
          <Link to="/foods/new" className="bg-orange-600 text-white px-4 py-2 rounded">
            + Add Food
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<FoodListPage />} />
          <Route path="/foods/new" element={<NewFoodPage />} />
          <Route path="/foods/:id" element={<FoodDetailPage />} />
          <Route path="/foods/:id/edit" element={<EditFoodPage />} />
        </Routes>
      </main>
    </div>
  )
}

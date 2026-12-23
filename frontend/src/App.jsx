import { Route, Routes } from 'react-router'
import Header from './components/Header'
import EditFoodPage from './pages/EditFoodPage'
import FoodDetailPage from './pages/FoodDetailPage'
import FoodListPage from './pages/FoodListPage'
import NewFoodPage from './pages/NewFoodPage'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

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

import { Link } from 'react-router'

// The bar at the top of every page.
export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-orange-600">Food App</Link>
        <Link to="/foods/new" className="bg-orange-600 text-white px-4 py-2 rounded">
          + Add Food
        </Link>
      </div>
    </header>
  )
}

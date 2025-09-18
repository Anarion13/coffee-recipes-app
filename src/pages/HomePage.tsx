import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useRecipeStore } from '../stores'
import RecipeGrid from '../components/recipe/RecipeGrid'
import SearchBar from '../components/recipe/SearchBar'
import BrewerFilter from '../components/recipe/BrewerFilter'

export default function HomePage() {
  const { loadRecipes, isLoading, error } = useRecipeStore()

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading recipes...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-red-600">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Coffee Recipes</h1>
              <p className="text-gray-600">Discover and create amazing coffee recipes</p>
            </div>
            <Link
              to="/recipe/new"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Recipe
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <SearchBar />
          </div>
          <div className="w-full sm:w-auto">
            <BrewerFilter />
          </div>
        </div>
        
        <RecipeGrid />
      </main>
    </div>
  )
}
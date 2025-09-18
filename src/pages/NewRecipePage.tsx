import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import RecipeForm from '../components/recipe/RecipeForm'

export default function NewRecipePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-6">
            <Link
              to="/"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Recipes
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Create New Recipe</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RecipeForm />
      </main>
    </div>
  )
}
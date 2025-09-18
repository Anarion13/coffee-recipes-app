import { Link } from 'react-router-dom'
import { Clock, Scale } from 'lucide-react'
import type { Recipe } from '../../lib/types'
import { getBrewerIcon, getBrewerLabel, formatBrewTime } from '../../lib/utils'

interface RecipeCardProps {
  recipe: Recipe
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const BrewerIcon = getBrewerIcon(recipe.brewer)
  const brewerLabel = getBrewerLabel(recipe.brewer)

  return (
    <Link 
      to={`/recipe/${recipe.id}`}
      className="block bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 truncate flex-1 mr-3">
            {recipe.name}
          </h3>
          <div className="flex items-center text-gray-500 flex-shrink-0">
            <BrewerIcon className="h-5 w-5" />
          </div>
        </div>
        
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {brewerLabel}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Scale className="h-4 w-4 mr-1.5" />
            <span>{recipe.coffeeAmount}g : {recipe.waterAmount}ml</span>
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1.5" />
            <span>{formatBrewTime(recipe.brewTime)}</span>
          </div>
        </div>

        <div className="text-sm text-gray-500">
          <p className="line-clamp-2">
            {recipe.steps.length} steps • {recipe.grindSize} grind
          </p>
          {recipe.notes && (
            <p className="line-clamp-1 mt-1 italic">
              "{recipe.notes}"
            </p>
          )}
        </div>

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            Updated {new Date(recipe.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  )
}
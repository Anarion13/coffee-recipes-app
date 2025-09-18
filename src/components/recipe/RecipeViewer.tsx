import { Clock, Scale, Coffee, Thermometer } from 'lucide-react'
import type { Recipe } from '../../lib/types'
import { getBrewerIcon, getBrewerLabel, formatBrewTime } from '../../lib/utils'

interface RecipeViewerProps {
  recipe: Recipe
}

export default function RecipeViewer({ recipe }: RecipeViewerProps) {
  const BrewerIcon = getBrewerIcon(recipe.brewer)
  const brewerLabel = getBrewerLabel(recipe.brewer)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <BrewerIcon className="h-6 w-6 text-gray-600" />
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {brewerLabel}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">{recipe.name}</h1>
          </div>
        </div>

        {recipe.notes && (
          <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <h3 className="font-medium text-amber-900 mb-2">Notes</h3>
            <p className="text-amber-800 text-sm leading-relaxed">{recipe.notes}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center text-gray-600 mb-2">
              <Scale className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Coffee</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{recipe.coffeeAmount}g</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center text-gray-600 mb-2">
              <Scale className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Water</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{recipe.waterAmount}ml</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center text-gray-600 mb-2">
              <Coffee className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Grind</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{recipe.grindSize}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center text-gray-600 mb-2">
              <Clock className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Total Time</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{formatBrewTime(recipe.brewTime)}</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Brewing Steps</h2>
            <span className="text-sm text-gray-500">{recipe.steps.length} steps</span>
          </div>

          <div className="space-y-4">
            {recipe.steps
              .sort((a, b) => a.order - b.order)
              .map((step, index) => (
                <div 
                  key={step.id} 
                  className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 leading-relaxed">{step.instruction}</p>
                    <div className="flex gap-4 mt-2 text-sm text-gray-600">
                      {step.duration && (
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>{formatBrewTime(step.duration)}</span>
                        </div>
                      )}
                      {step.temperature && (
                        <div className="flex items-center">
                          <Thermometer className="h-3 w-3 mr-1" />
                          <span>{step.temperature}°C</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>Created {new Date(recipe.createdAt).toLocaleDateString()}</span>
            <span>Last updated {new Date(recipe.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
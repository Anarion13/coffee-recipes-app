import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Save } from 'lucide-react'
import type { Recipe, BrewerType, RecipeFormData } from '../../lib/types'
import { useRecipeStore } from '../../stores'
import { getBrewerLabel } from '../../lib/utils'
import StepEditor from './StepEditor'

interface RecipeFormProps {
  recipe?: Recipe
}

const brewers: BrewerType[] = [
  'v60',
  'chemex',
  'aeropress',
  'french-press',
  'espresso',
  'cold-brew',
  'moka-pot',
  'dripper',
  'siphon'
]

export default function RecipeForm({ recipe }: RecipeFormProps) {
  const navigate = useNavigate()
  const { createRecipe, updateRecipe } = useRecipeStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState<RecipeFormData>(() => {
    if (recipe) {
      return {
        name: recipe.name,
        brewer: recipe.brewer,
        coffeeAmount: recipe.coffeeAmount,
        waterAmount: recipe.waterAmount,
        grindSize: recipe.grindSize,
        brewTime: recipe.brewTime,
        steps: recipe.steps.map(step => ({
          tempId: `existing-${step.id}`,
          order: step.order,
          instruction: step.instruction,
          duration: step.duration,
          temperature: step.temperature,
        })),
        notes: recipe.notes || '',
      }
    }
    
    return {
      name: '',
      brewer: 'v60',
      coffeeAmount: 25,
      waterAmount: 400,
      grindSize: 'medium-fine',
      brewTime: 180,
      steps: [{
        tempId: `temp-${Date.now()}`,
        order: 0,
        instruction: '',
      }],
      notes: '',
    }
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      if (formData.steps.some(step => !step.instruction.trim())) {
        throw new Error('All steps must have instructions')
      }

      const recipeData = {
        name: formData.name.trim(),
        brewer: formData.brewer,
        coffeeAmount: formData.coffeeAmount,
        waterAmount: formData.waterAmount,
        grindSize: formData.grindSize.trim(),
        brewTime: formData.brewTime,
        steps: formData.steps.map((step, index) => ({
          id: step.tempId,
          order: index,
          instruction: step.instruction.trim(),
          duration: step.duration,
          temperature: step.temperature,
        })),
        notes: formData.notes?.trim() || undefined,
        createdAt: recipe?.createdAt || new Date(),
        updatedAt: new Date(),
      }

      if (recipe?.id) {
        await updateRecipe(recipe.id, recipeData)
        navigate(`/recipe/${recipe.id}`)
      } else {
        const id = await createRecipe(recipeData)
        navigate(`/recipe/${id}`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save recipe')
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateField = (field: keyof RecipeFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-6">Recipe Details</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipe Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g. Morning V60"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Brewing Method *
            </label>
            <select
              value={formData.brewer}
              onChange={(e) => updateField('brewer', e.target.value as BrewerType)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {brewers.map(brewer => (
                <option key={brewer} value={brewer}>
                  {getBrewerLabel(brewer)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Coffee Amount (g) *
            </label>
            <input
              type="number"
              value={formData.coffeeAmount}
              onChange={(e) => updateField('coffeeAmount', parseInt(e.target.value) || 0)}
              required
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Water Amount (ml) *
            </label>
            <input
              type="number"
              value={formData.waterAmount}
              onChange={(e) => updateField('waterAmount', parseInt(e.target.value) || 0)}
              required
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Grind Size *
            </label>
            <input
              type="text"
              value={formData.grindSize}
              onChange={(e) => updateField('grindSize', e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g. medium-fine, coarse"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Total Brew Time (seconds) *
            </label>
            <input
              type="number"
              value={formData.brewTime}
              onChange={(e) => updateField('brewTime', parseInt(e.target.value) || 0)}
              required
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            placeholder="Any additional notes about this recipe..."
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <StepEditor
          steps={formData.steps}
          onChange={(steps) => updateField('steps', steps)}
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <div className="flex items-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Saving...
            </div>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              {recipe ? 'Update Recipe' : 'Create Recipe'}
            </>
          )}
        </button>
      </div>
    </form>
  )
}
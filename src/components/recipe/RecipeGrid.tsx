import { useRecipeStore } from '../../stores'
import RecipeCard from './RecipeCard'

export default function RecipeGrid() {
  const { getFilteredRecipes } = useRecipeStore()
  const recipes = getFilteredRecipes()

  if (recipes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">
          <h3 className="text-lg font-medium mb-2">No recipes found</h3>
          <p className="text-sm">
            Start by creating your first coffee recipe or adjust your search filters.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  )
}
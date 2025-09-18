import Dexie, { type Table } from 'dexie'
import type { Recipe } from '../types'

class RecipeDatabase extends Dexie {
  recipes!: Table<Recipe>

  constructor() {
    super('RecipeDatabase')
    this.version(1).stores({
      recipes: '++id, name, brewer, updatedAt'
    })
  }
}

export const db = new RecipeDatabase()

export async function getAllRecipes(): Promise<Recipe[]> {
  return await db.recipes.orderBy('updatedAt').reverse().toArray()
}

export async function getRecipeById(id: number): Promise<Recipe | undefined> {
  return await db.recipes.get(id)
}

export async function createRecipe(recipe: Omit<Recipe, 'id'>): Promise<number> {
  const now = new Date()
  return await db.recipes.add({
    ...recipe,
    createdAt: now,
    updatedAt: now
  })
}

export async function updateRecipe(id: number, updates: Partial<Recipe>): Promise<void> {
  await db.recipes.update(id, {
    ...updates,
    updatedAt: new Date()
  })
}

export async function deleteRecipe(id: number): Promise<void> {
  await db.recipes.delete(id)
}

export async function searchRecipes(query: string): Promise<Recipe[]> {
  return await db.recipes
    .filter(recipe => 
      recipe.name.toLowerCase().includes(query.toLowerCase()) ||
      recipe.brewer.includes(query.toLowerCase())
    )
    .toArray()
}

export async function getRecipesByBrewer(brewer: string): Promise<Recipe[]> {
  return await db.recipes.where('brewer').equals(brewer).toArray()
}
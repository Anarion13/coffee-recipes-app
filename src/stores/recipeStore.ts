import { create } from 'zustand'
import type { Recipe, BrewerType } from '../lib/types'
import * as db from '../lib/db'

interface RecipeStore {
  recipes: Recipe[]
  isLoading: boolean
  error: string | null
  searchQuery: string
  selectedBrewer: BrewerType | 'all'
  
  // Actions
  loadRecipes: () => Promise<void>
  createRecipe: (recipe: Omit<Recipe, 'id'>) => Promise<number>
  updateRecipe: (id: number, updates: Partial<Recipe>) => Promise<void>
  deleteRecipe: (id: number) => Promise<void>
  searchRecipes: (query: string) => void
  filterByBrewer: (brewer: BrewerType | 'all') => void
  getFilteredRecipes: () => Recipe[]
}

export const useRecipeStore = create<RecipeStore>((set, get) => ({
  recipes: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  selectedBrewer: 'all',

  loadRecipes: async () => {
    set({ isLoading: true, error: null })
    try {
      const recipes = await db.getAllRecipes()
      set({ recipes, isLoading: false })
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to load recipes',
        isLoading: false 
      })
    }
  },

  createRecipe: async (recipe) => {
    set({ error: null })
    try {
      const id = await db.createRecipe(recipe)
      const newRecipe = await db.getRecipeById(id)
      if (newRecipe) {
        set(state => ({ 
          recipes: [newRecipe, ...state.recipes] 
        }))
      }
      return id
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to create recipe' })
      throw error
    }
  },

  updateRecipe: async (id, updates) => {
    set({ error: null })
    try {
      await db.updateRecipe(id, updates)
      const updatedRecipe = await db.getRecipeById(id)
      if (updatedRecipe) {
        set(state => ({
          recipes: state.recipes.map(recipe => 
            recipe.id === id ? updatedRecipe : recipe
          )
        }))
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to update recipe' })
      throw error
    }
  },

  deleteRecipe: async (id) => {
    set({ error: null })
    try {
      await db.deleteRecipe(id)
      set(state => ({
        recipes: state.recipes.filter(recipe => recipe.id !== id)
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to delete recipe' })
      throw error
    }
  },

  searchRecipes: (query) => {
    set({ searchQuery: query })
  },

  filterByBrewer: (brewer) => {
    set({ selectedBrewer: brewer })
  },

  getFilteredRecipes: () => {
    const { recipes, searchQuery, selectedBrewer } = get()
    
    return recipes.filter(recipe => {
      const matchesSearch = searchQuery === '' || 
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.brewer.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesBrewer = selectedBrewer === 'all' || recipe.brewer === selectedBrewer
      
      return matchesSearch && matchesBrewer
    })
  }
}))

// UI Store for modal states and preferences
interface UIStore {
  isRecipeModalOpen: boolean
  editingRecipeId: number | null
  
  openRecipeModal: (id?: number) => void
  closeRecipeModal: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  isRecipeModalOpen: false,
  editingRecipeId: null,

  openRecipeModal: (id) => {
    set({ 
      isRecipeModalOpen: true, 
      editingRecipeId: id || null 
    })
  },

  closeRecipeModal: () => {
    set({ 
      isRecipeModalOpen: false, 
      editingRecipeId: null 
    })
  }
}))
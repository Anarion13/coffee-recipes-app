export type BrewerType = 
  | 'v60' 
  | 'chemex' 
  | 'aeropress' 
  | 'french-press' 
  | 'espresso' 
  | 'cold-brew'
  | 'moka-pot'
  | 'dripper'
  | 'siphon'

export interface RecipeStep {
  id: string
  order: number
  instruction: string
  duration?: number // in seconds
  temperature?: number // in celsius
}

export interface Recipe {
  id?: number // IndexedDB auto-increment
  name: string
  brewer: BrewerType
  coffeeAmount: number // in grams
  waterAmount: number // in ml
  grindSize: string
  brewTime: number // total time in seconds
  steps: RecipeStep[]
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface StepItem extends Omit<RecipeStep, 'id'> {
  tempId: string
}

export interface RecipeFormData {
  name: string
  brewer: BrewerType
  coffeeAmount: number
  waterAmount: number
  grindSize: string
  brewTime: number
  steps: StepItem[]
  notes?: string
}
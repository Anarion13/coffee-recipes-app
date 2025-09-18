import type { BrewerType } from '../types'
import { 
  Coffee, 
  Filter, 
  Zap, 
  Snowflake,
  Flame,
  Beaker,
  Droplets
} from 'lucide-react'

export const brewerIcons = {
  'v60': Filter,
  'chemex': Filter,
  'aeropress': Zap,
  'french-press': Coffee,
  'espresso': Coffee,
  'cold-brew': Snowflake,
  'moka-pot': Flame,
  'dripper': Droplets,
  'siphon': Beaker
} as const

export const brewerLabels = {
  'v60': 'V60',
  'chemex': 'Chemex',
  'aeropress': 'AeroPress',
  'french-press': 'French Press',
  'espresso': 'Espresso',
  'cold-brew': 'Cold Brew',
  'moka-pot': 'Moka Pot',
  'dripper': 'Dripper',
  'siphon': 'Siphon'
} as const

export function getBrewerIcon(brewer: BrewerType) {
  return brewerIcons[brewer] || Coffee
}

export function getBrewerLabel(brewer: BrewerType) {
  return brewerLabels[brewer] || brewer
}

export function formatBrewTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  
  if (minutes === 0) {
    return `${remainingSeconds}s`
  }
  
  return remainingSeconds === 0 
    ? `${minutes}m` 
    : `${minutes}m ${remainingSeconds}s`
}
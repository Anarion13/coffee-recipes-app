import type { BrewerType } from '../../lib/types'
import { useRecipeStore } from '../../stores'
import { getBrewerLabel } from '../../lib/utils'

const brewers: (BrewerType | 'all')[] = [
  'all',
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

export default function BrewerFilter() {
  const { selectedBrewer, filterByBrewer } = useRecipeStore()

  return (
    <div className="relative">
      <select
        value={selectedBrewer}
        onChange={(e) => filterByBrewer(e.target.value as BrewerType | 'all')}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
      >
        <option value="all">All Brewers</option>
        {brewers.slice(1).map((brewer) => (
          <option key={brewer} value={brewer}>
            {getBrewerLabel(brewer as BrewerType)}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  )
}
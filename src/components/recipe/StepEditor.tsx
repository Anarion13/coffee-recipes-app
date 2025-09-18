import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2, Plus } from 'lucide-react'
import type { StepItem } from '../../lib/types'

interface StepEditorProps {
  steps: StepItem[]
  onChange: (steps: StepItem[]) => void
}

interface SortableStepProps {
  step: StepItem
  index: number
  onUpdate: (index: number, step: StepItem) => void
  onDelete: (index: number) => void
}

function SortableStep({ step, index, onUpdate, onDelete }: SortableStepProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: step.tempId })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex gap-3 p-4 bg-white border border-gray-200 rounded-lg"
    >
      <div
        {...attributes}
        {...listeners}
        className="flex-shrink-0 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
      >
        <GripVertical className="h-5 w-5" />
      </div>
      
      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-semibold">
        {index + 1}
      </div>

      <div className="flex-1 space-y-3">
        <textarea
          value={step.instruction}
          onChange={(e) => onUpdate(index, { ...step, instruction: e.target.value })}
          placeholder="Enter brewing instruction..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          rows={2}
        />
        
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Duration (seconds)
            </label>
            <input
              type="number"
              value={step.duration || ''}
              onChange={(e) => onUpdate(index, { 
                ...step, 
                duration: e.target.value ? parseInt(e.target.value) : undefined 
              })}
              placeholder="Optional"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Temperature (°C)
            </label>
            <input
              type="number"
              value={step.temperature || ''}
              onChange={(e) => onUpdate(index, { 
                ...step, 
                temperature: e.target.value ? parseInt(e.target.value) : undefined 
              })}
              placeholder="Optional"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDelete(index)}
        className="flex-shrink-0 text-gray-400 hover:text-red-600 p-2"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}

export default function StepEditor({ steps, onChange }: StepEditorProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const addStep = () => {
    const newStep: StepItem = {
      tempId: `temp-${Date.now()}`,
      order: steps.length,
      instruction: '',
    }
    onChange([...steps, newStep])
  }

  const updateStep = (index: number, step: StepItem) => {
    const newSteps = [...steps]
    newSteps[index] = step
    onChange(newSteps)
  }

  const deleteStep = (index: number) => {
    const newSteps = steps.filter((_, i) => i !== index)
    onChange(newSteps.map((step, i) => ({ ...step, order: i })))
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = steps.findIndex((step) => step.tempId === active.id)
      const newIndex = steps.findIndex((step) => step.tempId === over.id)

      const newSteps = arrayMove(steps, oldIndex, newIndex).map((step, i) => ({
        ...step,
        order: i,
      }))
      
      onChange(newSteps)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Brewing Steps</h3>
        <span className="text-sm text-gray-500">{steps.length} steps</span>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={steps.map(step => step.tempId)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {steps.map((step, index) => (
              <SortableStep
                key={step.tempId}
                step={step}
                index={index}
                onUpdate={updateStep}
                onDelete={deleteStep}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        type="button"
        onClick={addStep}
        className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:text-gray-900 hover:border-gray-400 transition-colors"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Step
      </button>
    </div>
  )
}
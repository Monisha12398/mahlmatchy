import { useState } from 'react'
import * as Select from '@radix-ui/react-select'
import { X, Plus, ChevronDown, Check } from 'lucide-react'

import type { DislikedFood } from '../types'

interface UnbeliebtesEssenProps {
  dislikedFoods: DislikedFood[]
  onDislikedFoodsChange: (foods: DislikedFood[]) => void
}

const UnbeliebtesEssen = ({ dislikedFoods = [], onDislikedFoodsChange }: UnbeliebtesEssenProps) => {
  const [newFoodName, setNewFoodName] = useState('')
  const [newSeverity, setNewSeverity] = useState<'mild' | 'strong'>('mild')

  const addDislikedFood = () => {
    if (newFoodName.trim()) {
      const newFood: DislikedFood = {
        id: Date.now().toString(),
        name: newFoodName.trim(),
        severity: newSeverity
      }
      onDislikedFoodsChange([...dislikedFoods, newFood])
      setNewFoodName('')
      setNewSeverity('mild')
    }
  }

  const removeDislikedFood = (id: string) => {
    onDislikedFoodsChange(dislikedFoods.filter(food => food.id !== id))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addDislikedFood()
    }
  }

  return (
    <div className="bg-white rounded-lg border border-cream-300 shadow-sm">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <X className="w-8 h-8 text-orange-400" />
          <h3 className="text-xl font-semibold text-stone-800">Disliked Foods</h3>
        </div>
        <p className="text-sm text-stone-600 mb-4">
          Foods the patient prefers to avoid
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Food name
            </label>
            <input
              placeholder="e.g., Broccoli, Spicy food"
              value={newFoodName}
              onChange={(e) => setNewFoodName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 text-stone-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Severity
            </label>
            <Select.Root value={newSeverity} onValueChange={(value: 'mild' | 'strong') => setNewSeverity(value)}>
              <Select.Trigger className="w-full px-3 py-2 text-left border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 bg-white flex items-center justify-between text-stone-900">
                <Select.Value />
                <Select.Icon>
                  <ChevronDown className="w-4 h-4 text-stone-400" />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="bg-white border border-stone-200 rounded-md shadow-lg max-h-60 overflow-auto z-50">
                  <Select.Viewport className="p-1">
                    <Select.Item 
                      value="mild"
                      className="relative flex items-center px-8 py-2 text-sm text-stone-900 cursor-pointer hover:bg-stone-100 focus:bg-stone-100 rounded-sm outline-none"
                    >
                      <Select.ItemIndicator className="absolute left-2">
                        <Check className="w-4 h-4" />
                      </Select.ItemIndicator>
                      <Select.ItemText>Mild dislike</Select.ItemText>
                    </Select.Item>
                    <Select.Item 
                      value="strong"
                      className="relative flex items-center px-8 py-2 text-sm text-stone-900 cursor-pointer hover:bg-stone-100 focus:bg-stone-100 rounded-sm outline-none"
                    >
                      <Select.ItemIndicator className="absolute left-2">
                        <Check className="w-4 h-4" />
                      </Select.ItemIndicator>
                      <Select.ItemText>Strong dislike</Select.ItemText>
                    </Select.Item>
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>
        </div>
        
        <button 
          onClick={addDislikedFood} 
          className="inline-flex items-center px-4 py-2 bg-slate-600 text-white text-sm font-medium rounded-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Disliked Food
        </button>
        
        {dislikedFoods.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium text-stone-800 mb-2">Current dislikes:</h4>
            <div className="flex flex-wrap gap-2">
              {dislikedFoods.map(food => (
                <div 
                  key={food.id} 
                  className={`inline-flex items-center px-3 py-1 text-sm rounded-full ${
                    food.severity === "strong" 
                      ? "bg-orange-100 text-orange-800" 
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {food.name}
                  <span className="ml-1 text-xs">({food.severity})</span>
                  <button
                    className="ml-2 hover:opacity-70"
                    onClick={() => removeDislikedFood(food.id)}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UnbeliebtesEssen
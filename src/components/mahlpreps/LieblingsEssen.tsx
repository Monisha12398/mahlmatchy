import { useState } from 'react'
import * as Select from '@radix-ui/react-select'
import { Heart, Plus, X, ChevronDown, Check } from 'lucide-react'

import { FOOD_CATEGORIES } from '../constants'
import type { FoodItem, FoodCategory } from '../types'

interface LieblingsEssenProps {
  favoriteFoods: FoodItem[]
  onFavoriteFoodsChange: (foods: FoodItem[]) => void
}

const LieblingsEssen = ({ favoriteFoods, onFavoriteFoodsChange }: LieblingsEssenProps) => {
  const [newFoodName, setNewFoodName] = useState('')
  const [newFoodCategory, setNewFoodCategory] = useState<FoodCategory | ''>('')

  const addFavoriteFood = () => {
    if (newFoodName.trim()) {
      const newFood: FoodItem = {
        id: Date.now().toString(),
        name: newFoodName.trim(),
        category: newFoodCategory || undefined
      }
      onFavoriteFoodsChange([...favoriteFoods, newFood])
      setNewFoodName('')
      setNewFoodCategory('')
    }
  }

  const removeFavoriteFood = (id: string) => {
    onFavoriteFoodsChange(favoriteFoods.filter(food => food.id !== id))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addFavoriteFood()
    }
  }

  return (
    <div className="bg-white rounded-lg border border-cream-300 shadow-sm">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-5 h-5 text-red-800" />
          <h3 className="text-xl font-semibold text-stone-800">Favorite Foods</h3>
        </div>
        <p className="text-sm text-stone-600 mb-4">
          Foods that the patient enjoys and would like to have regularly
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Food name
            </label>
            <input
              placeholder="e.g., Chicken soup, Apple pie"
              value={newFoodName}
              onChange={(e) => setNewFoodName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 text-stone-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Category (optional)
            </label>
            <Select.Root value={newFoodCategory} onValueChange={(value) => setNewFoodCategory(value as '' | FoodCategory)}>
              <Select.Trigger className="w-full px-3 py-2 text-left border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 bg-white flex items-center justify-between text-stone-900">
                <Select.Value placeholder="Select category" />
                <Select.Icon>
                  <ChevronDown className="w-4 h-4 text-stone-400" />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="bg-white border border-stone-200 rounded-md shadow-lg max-h-60 overflow-auto z-50">
                  <Select.Viewport className="p-1">
                    {FOOD_CATEGORIES.map(category => (
                      <Select.Item 
                        key={category} 
                        value={category}
                        className="relative flex items-center px-8 py-2 text-sm text-stone-900 cursor-pointer hover:bg-stone-100 focus:bg-stone-100 rounded-sm outline-none"
                      >
                        <Select.ItemIndicator className="absolute left-2">
                          <Check className="w-4 h-4" />
                        </Select.ItemIndicator>
                        <Select.ItemText>{category}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>
        </div>
        
        <button 
          onClick={addFavoriteFood} 
          className="inline-flex items-center px-4 py-2 bg-slate-600 text-white text-sm font-medium rounded-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Favorite Food
        </button>
        
        {favoriteFoods.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium text-stone-800 mb-2">Current favorites:</h4>
            <div className="flex flex-wrap gap-2">
              {favoriteFoods.map(food => (
                <div 
                  key={food.id} 
                  className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                >
                  {food.name}
                  {food.category && (
                    <span className="ml-1 text-green-700">({food.category})</span>
                  )}
                  <button
                    className="ml-2 hover:text-green-900"
                    onClick={() => removeFavoriteFood(food.id)}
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

export default LieblingsEssen
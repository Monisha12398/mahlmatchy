import { useState } from 'react'
import * as Select from '@radix-ui/react-select'
import { AlertTriangle, Plus, X, Check, ChevronDown } from 'lucide-react'

import { COMMON_ALLERGIES } from '../constants'
import type { AllergyItem } from '../types'

interface AllergenCheckProps {
  allergies: AllergyItem[]
  onAllergiesChange: (allergies: AllergyItem[]) => void
}

const AllergenCheck = ({ allergies, onAllergiesChange }: AllergenCheckProps) => {
  const [newAllergyName, setNewAllergyName] = useState('')
  const [newSeverity, setNewSeverity] = useState<'mild' | 'severe'>('mild')

  const addAllergy = (allergyName?: string) => {
    const name = allergyName || newAllergyName.trim()
    if (name && !allergies.some(a => a.name.toLowerCase() === name.toLowerCase())) {
      const newAllergy: AllergyItem = {
        id: Date.now().toString(),
        name,
        severity: newSeverity
      }
      onAllergiesChange([...allergies, newAllergy])
      if (!allergyName) {
        setNewAllergyName('')
        setNewSeverity('mild')
      }
    }
  }

  const removeAllergy = (id: string) => {
    onAllergiesChange(allergies.filter(allergy => allergy.id !== id))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addAllergy()
    }
  }

  const isCommonAllergyAdded = (allergyName: string) => {
    return allergies.some(a => a.name.toLowerCase() === allergyName.toLowerCase())
  }

  return (
    <div className="bg-red-50 rounded-lg border border-red-200 shadow-sm">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <h3 className="text-xl font-semibold text-red-800">Food Allergies & Intolerances</h3>
        </div>
        <p className="text-sm text-red-700 mb-4">
          Critical medical dietary restrictions - please be thorough and accurate
        </p>
        
      
        <div className="mb-4">
          <label className="block text-sm font-medium text-red-800 mb-2">
            Common allergies (click to add):
          </label>
          <div className="flex flex-wrap gap-2">
            {COMMON_ALLERGIES.map(allergy => (
              <button
                key={allergy}
                onClick={() => addAllergy(allergy)}
                disabled={isCommonAllergyAdded(allergy)}
                className={`inline-flex items-center px-3 py-1 text-sm border rounded-md transition-colors ${
                  isCommonAllergyAdded(allergy)
                    ? 'bg-stone-100 text-stone-500 border-stone-300 cursor-not-allowed'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                {isCommonAllergyAdded(allergy) ? (
                  <Check className="w-3 h-3 mr-1" />
                ) : (
                  <Plus className="w-3 h-3 mr-1" />
                )}
                {allergy}
              </button>
            ))}
          </div>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-red-800 mb-1">
              Other allergy/intolerance
            </label>
            <input
              placeholder="e.g., Tomatoes, Lactose"
              value={newAllergyName}
              onChange={(e) => setNewAllergyName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-3 py-2 bg-white border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-stone-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-red-800 mb-1">
              Severity
            </label>
            <Select.Root value={newSeverity} onValueChange={(value: 'mild' | 'severe') => setNewSeverity(value)}>
              <Select.Trigger className="w-full px-3 py-2 text-left border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white flex items-center justify-between text-stone-900">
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
                      <Select.ItemText>Mild intolerance</Select.ItemText>
                    </Select.Item>
                    <Select.Item 
                      value="severe"
                      className="relative flex items-center px-8 py-2 text-sm text-stone-900 cursor-pointer hover:bg-stone-100 focus:bg-stone-100 rounded-sm outline-none"
                    >
                      <Select.ItemIndicator className="absolute left-2">
                        <Check className="w-4 h-4" />
                      </Select.ItemIndicator>
                      <Select.ItemText>Severe allergy</Select.ItemText>
                    </Select.Item>
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>
        </div>
        
        <button 
          onClick={() => addAllergy()} 
          className="inline-flex items-center px-4 py-2 bg-red-700 text-white text-sm font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Allergy/Intolerance
        </button>
        
        {allergies.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium text-red-800 mb-2">Current allergies & intolerances:</h4>
            <div className="flex flex-wrap gap-2">
              {allergies.map(allergy => (
                <div 
                  key={allergy.id} 
                  className={`inline-flex items-center px-3 py-1 text-white text-sm rounded-full ${
                    allergy.severity === "severe" ? "bg-red-600" : "bg-orange-500"
                  }`}
                >
                  {allergy.name}
                  <span className="ml-1 text-xs">({allergy.severity})</span>
                  <button
                    className="ml-2 hover:opacity-80"
                    onClick={() => removeAllergy(allergy.id)}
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

export default AllergenCheck

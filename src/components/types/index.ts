export interface FoodItem {
  id: string
  name: string
  category?: string
}

export interface DislikedFood {
  id: string
  name: string
  severity: 'mild' | 'strong'
}

export interface AllergyItem {
  id: string
  name: string
  severity: 'mild' | 'severe'
}

export type FoodCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks' | 'Beverages' | 'Desserts'

export type CommonAllergy = 'Nuts' | 'Dairy' | 'Gluten' | 'Shellfish' | 'Eggs' | 'Soy' | 'Fish' | 'Seeds'

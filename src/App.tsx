import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import PatientenFormular from './components/mahlpreps/PatientenFormular'
import LieblingsEssen from './components/mahlpreps/LieblingsEssen'
import UnbeliebtesEssen from './components/mahlpreps/UnbeliebtesEssen'

import type { FoodItem,DislikedFood } from './components/types'

const App = () => {

  const [patientName, setPatientName] = useState('')
  const [favoriteFoods, setFavoriteFoods] = useState<FoodItem[]>([])
  const [dislikedFoods, setDislikedFoods] = useState<DislikedFood[]>([])

  return (
   <div className="min-h-screen bg-cream-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
      
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-stone-800 mb-2">
            Meal Preferences Profile
          </h1>
          <p className="text-stone-600">
            Help us understand dietary preferences and restrictions to provide the best care
          </p>
        </header>

       
        <div className="space-y-6">
          <PatientenFormular 
            patientName={patientName}
            onPatientNameChange={setPatientName}
          />
          

          <LieblingsEssen
            favoriteFoods={favoriteFoods}
            onFavoriteFoodsChange={setFavoriteFoods}
          />

          <UnbeliebtesEssen
            dislikedFoods={dislikedFoods}
            onDislikedFoodsChange={setDislikedFoods}
           /> 

          </div>
        </div>
       </div>   

      
  )
}

export default App

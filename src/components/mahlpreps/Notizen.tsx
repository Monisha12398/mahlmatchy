import { MAX_NOTES_LENGTH } from '../constants'

interface NotizenProps {
  additionalNotes: string
  onAdditionalNotesChange: (notes: string) => void
}

const Notizen = ({ additionalNotes, onAdditionalNotesChange }: NotizenProps) => {
  return (
    <div className="bg-white rounded-lg border border-cream-300 shadow-sm">
      <div className="p-6">
        <h3 className="text-xl font-semibold text-stone-800 mb-2">
          Additional Considerations
        </h3>
        <p className="text-sm text-stone-600 mb-4">
          Special instructions about texture preferences, temperature, cultural/religious restrictions, etc.
        </p>
        
        <div className="space-y-2">
          <label 
            htmlFor="additional-notes"
            className="block text-sm font-medium text-stone-700"
          >
            Special instructions
          </label>
          <textarea
            id="additional-notes"
            placeholder="Examples: Favors soft or easy-to-chew foods, non-spicy, plant-based or vegetarian diet, etc."
            value={additionalNotes}
            onChange={(e) => onAdditionalNotesChange(e.target.value)}
            maxLength={MAX_NOTES_LENGTH}
            rows={4}
            className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 resize-none text-stone-900"
          />
          <div className="text-xs text-stone-500 text-right">
            {additionalNotes.length}/{MAX_NOTES_LENGTH} characters
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notizen

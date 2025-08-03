interface PatientenFormularProps {
  patientName: string
  onPatientNameChange: (name: string) => void
}

const PatientenFormular = ({ patientName, onPatientNameChange }: PatientenFormularProps) => {
  return (
    <div className="bg-white rounded-lg border border-cream-300 shadow-sm">
      <div className="p-6">
        <h3 className="text-xl font-semibold text-stone-800 mb-4">
          Patient Information
        </h3>
        <div className="space-y-2">
          <label 
            htmlFor="patient-name"
            className="block text-sm font-medium text-stone-700"
          >
            Patient Name
          </label>
          <input
            id="patient-name"
            type="text"
            placeholder="Enter patient's name"
            value={patientName}
            onChange={(e) => onPatientNameChange(e.target.value)}
            className="w-full max-w-md px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 text-stone-900"
          />
        </div>
      </div>
    </div>
  )
}

export default PatientenFormular
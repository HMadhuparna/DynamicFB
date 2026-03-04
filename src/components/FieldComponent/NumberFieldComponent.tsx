import { useCallback } from 'react'
import type { FieldSchema, InputChangeEvent } from '../../types/form'

interface NumberFieldComponentProps {
  field: FieldSchema
  value: unknown
  onChange: (name: string, value: unknown) => void
  error?: string
}

const NumberFieldComponent = ({ field, value, onChange, error }: NumberFieldComponentProps) => {
  const handleInputChange = useCallback(
    ({ target }: InputChangeEvent) =>
      onChange(field.name, target.value ? +target.value : ''),
    [field.name, onChange]
  )
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">{field.label}</label>
      <input
        type="number"
        placeholder={field.placeholder}
        value={value === '' || value == null ? '' : String(value)}
        onChange={handleInputChange}
        className="w-full box-border px-3 py-2.5 text-sm font-sans text-gray-800 bg-gray-100 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-400/30 placeholder:text-gray-500"
      />
      {error && <div className="text-xs text-red-600 mt-0.5">{error}</div>}
    </div>
  )
}

export default NumberFieldComponent

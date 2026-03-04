import { useCallback } from 'react'
import type { FieldSchema, SelectChangeEvent } from '../../types/form'

interface SelectFieldComponentProps {
  field: FieldSchema
  value: unknown
  onChange: (name: string, value: unknown) => void
  error?: string
}

const SelectFieldComponent = ({ field, value, onChange, error }: SelectFieldComponentProps) => {
  const handleSelectChange = useCallback(
    ({ target }: SelectChangeEvent) => onChange(field.name, target.value),
    [field.name, onChange]
  )
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">{field.label}</label>
      <select
        value={String(value ?? '')}
        onChange={handleSelectChange}
        className="w-full box-border px-3 py-2.5 text-sm font-sans text-gray-800 bg-gray-100 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-400/30"
      >
        <option value="">-- select --</option>
        {field.options?.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <div className="text-xs text-red-600 mt-0.5">{error}</div>}
    </div>
  )
}

export default SelectFieldComponent

import { useCallback } from 'react'
import type { FieldSchema, InputChangeEvent } from '../../types/form'

interface CheckboxFieldComponentProps {
  field: FieldSchema
  value: unknown
  onChange: (name: string, value: unknown) => void
  error?: string
}

const CheckboxFieldComponent = ({ field, value, onChange, error }: CheckboxFieldComponentProps) => {
  const handleCheckboxChange = useCallback(
    ({ target }: InputChangeEvent) => onChange(field.name, target.checked),
    [field.name, onChange]
  )
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center cursor-pointer font-normal text-sm text-gray-700 [&>input]:w-auto [&>input]:mr-2 [&>input]:accent-gray-600">
        <input type="checkbox" checked={!!value} onChange={handleCheckboxChange} />
        {field.label}
      </label>
      {error && <div className="text-xs text-red-600 mt-0.5">{error}</div>}
    </div>
  )
}

export default CheckboxFieldComponent

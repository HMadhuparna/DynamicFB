import { useCallback } from 'react'
import type { FieldSchema, FormData, FormSchema } from '../types/form'
import { useSchemaForm } from '../hooks'
import CheckboxFieldComponent from './FieldComponent/CheckboxFieldComponent'
import DateFieldComponent from './FieldComponent/DateFieldComponent'
import NumberFieldComponent from './FieldComponent/NumberFieldComponent'
import SelectFieldComponent from './FieldComponent/SelectFieldComponent'
import TextFieldComponent from './FieldComponent/TextFieldComponent'

const FIELD_COMPONENTS = {
  text: TextFieldComponent,
  number: NumberFieldComponent,
  select: SelectFieldComponent,
  checkbox: CheckboxFieldComponent,
  date: DateFieldComponent,
} as const

interface MainFormComponentProps {
  schema: FormSchema
  onSubmit: (data: FormData) => void
}

const MainFormComponent = ({ schema, onSubmit }: MainFormComponentProps) => {
  const { values, errors, handleChange, handleSubmit, visibleFields, submitLabel } = useSchemaForm(schema, onSubmit)

  const renderField = useCallback(
    (field: FieldSchema) => {
      const FieldComponent = FIELD_COMPONENTS[field.type]
      if (!FieldComponent) return null

      return (
        <FieldComponent
          key={field.name}
          field={field}
          value={values[field.name]}
          onChange={handleChange}
          error={errors[field.name]}
        />
      )
    },
    [values, errors, handleChange]
  )

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {schema.title && <h2 className="m-0 mb-1 text-xl font-semibold text-gray-800">{schema.title}</h2>}
      {schema.description && <p className="m-0 mb-4 text-sm text-gray-600 leading-relaxed">{schema.description}</p>}
      {visibleFields.map(renderField)}
      <div className="mt-2 pt-4 border-t border-gray-300">
        <button
          type="submit"
          className="px-6 py-2.5 text-sm font-medium bg-gray-600 text-white border-none rounded-lg cursor-pointer hover:bg-gray-700 active:scale-[0.98]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export default MainFormComponent

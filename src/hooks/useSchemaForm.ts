import { useCallback, type SubmitEvent } from 'react'
import type * as FormTypes from '../types/form'
import { validateField } from '../utils'
import { useFormState } from './useFormState'
import { useVisibleFields } from './useVisibleFields'

type FormErrors = Record<string, string | undefined>

export const useSchemaForm = (schema: FormTypes.FormSchema, onSubmit: (data: FormTypes.FormData) => void) => {
  const { values, errors, setErrors, handleChange } = useFormState(schema.fields)
  const visibleFields = useVisibleFields(schema.fields, values)

  const validateAll = useCallback(() => {
    const newErrors: FormErrors = {}
    for (const field of visibleFields) {
      const err = validateField(field, values[field.name], values)
      if (err) newErrors[field.name] = err
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [visibleFields, values, setErrors])

  const handleSubmit = useCallback(
    (e?: SubmitEvent<HTMLFormElement>) => {
      e?.preventDefault()
      if (!validateAll()) return
      const out: FormTypes.FormData = {}
      for (const field of visibleFields) {
        out[field.name] = values[field.name]
      }
      onSubmit(out)
    },
    [visibleFields, values, validateAll, onSubmit]
  )

  const submitLabel = schema.submitLabel ?? 'Submit'

  return { values, errors, handleChange, handleSubmit, visibleFields, submitLabel }
}

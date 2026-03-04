import { useCallback, useState } from 'react'
import type { FieldSchema, FormData } from '../types/form'

type FormErrors = Record<string, string | undefined>

export const useFormState = (fields: FieldSchema[]) => {
  const [values, setValues] = useState<FormData>(() => {
    const initial: FormData = {}
    for (const field of fields) {
      initial[field.name] = field.type === 'checkbox' ? false : ''
    }
    return initial
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const handleChange = useCallback((name: string, value: unknown) => {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((e) => ({ ...e, [name]: undefined }))
  }, [])

  return { values, errors, setErrors, handleChange }
}

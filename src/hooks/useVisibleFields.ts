import { useMemo } from 'react'
import type { FieldSchema, FormData } from '../types/form'

const isFieldVisible = (field: FieldSchema, values: FormData): boolean => {
  if (!field.visibleWhen) return true
  const other = values[field.visibleWhen.field]
  return other === field.visibleWhen.value
}

export const useVisibleFields = (fields: FieldSchema[], values: FormData): FieldSchema[] =>
  useMemo(() => {
    const visible: FieldSchema[] = []
    for (const field of fields) {
      if (isFieldVisible(field, values)) visible.push(field)
    }
    return visible
  }, [fields, values])

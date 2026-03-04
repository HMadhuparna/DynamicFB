import type { ChangeEvent } from 'react'

export type FieldType = 'text' | 'number' | 'select' | 'checkbox' | 'date'

export type InputChangeEvent = ChangeEvent<HTMLInputElement>
export type SelectChangeEvent = ChangeEvent<HTMLSelectElement>
export type TextAreaChangeEvent = ChangeEvent<HTMLTextAreaElement>

export type FormData = Record<string, unknown>

export type CustomValidator = (value: unknown, field: FieldSchema, values: FormData) => string | undefined

export type ValidationRule =
  | { type: 'required'; message?: string }
  | { type: 'min' | 'max'; value: number; message?: string }
  | { type: 'minLength'; value: number; message?: string }
  | { type: 'pattern'; value: string | RegExp; message?: string }
  | { type: 'custom'; validate: CustomValidator }

export interface VisibleWhen {
  field: string
  value: unknown
}

export interface FieldSchema {
  name: string
  type: FieldType
  label: string
  placeholder?: string
  options?: { label: string; value: unknown }[]
  validation?: ValidationRule[]
  visibleWhen?: VisibleWhen
}

export interface FormSchema {
  title?: string
  description?: string
  fields: FieldSchema[]
  submitLabel?: string
}

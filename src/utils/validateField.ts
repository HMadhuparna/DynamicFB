import type { FieldSchema, FormData } from '../types/form'

export const validateField = (field: FieldSchema, value: unknown, values: FormData): string | undefined => {
  if (!field.validation) return undefined
  for (const rule of field.validation) {
    if (rule.type === 'required') {
      if (value === '' || value === null || value === undefined || (field.type === 'checkbox' && !value)) {
        return rule.message ?? 'This field is required.'
      }
    }
    if (rule.type === 'min') {
      const num = typeof value === 'number' ? value : value === '' || value == null ? NaN : Number(value)
      if (!Number.isNaN(num) && num < rule.value) return rule.message ?? `Minimum is ${rule.value}`
    }
    if (rule.type === 'max') {
      const num = typeof value === 'number' ? value : value === '' || value == null ? NaN : Number(value)
      if (!Number.isNaN(num) && num > rule.value) return rule.message ?? `Maximum is ${rule.value}`
    }
    if (rule.type === 'minLength' && typeof value === 'string') {
      if (value.length < rule.value) return rule.message ?? `Minimum length is ${rule.value}`
    }
    if (rule.type === 'pattern' && typeof value === 'string') {
      const re = typeof rule.value === 'string' ? new RegExp(rule.value) : rule.value
      if (!re.test(value)) return rule.message ?? 'Invalid format.'
    }
    if (rule.type === 'custom') {
      const res = rule.validate(value, field, values)
      if (res) return res
    }
  }
  return undefined
}

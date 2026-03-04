import type { FieldSchema, FieldType, FormSchema, ValidationRule, VisibleWhen } from '../types/form'

const isValidRule = (r: unknown): r is Record<string, unknown> =>
  r !== null && typeof r === 'object' && 'type' in r && typeof (r as Record<string, unknown>).type === 'string'

const parseValidation = (
  rules: unknown,
  required?: boolean,
  label?: string
): ValidationRule[] | undefined => {
  const list = Array.isArray(rules)
    ? (rules.filter(isValidRule) as ValidationRule[])
    : []
  if (required && !list.some((r) => r.type === 'required')) {
    list.push({ type: 'required', message: label ? `${label} is required` : 'This field is required.' })
  }
  return list.length ? list : undefined
}

const parseVisibleWhen = (f: Record<string, unknown>): VisibleWhen | undefined => {
  const vw = f.visibleWhen
  if (vw && typeof vw === 'object' && 'field' in vw && typeof (vw as { field: unknown }).field === 'string') {
    return vw as VisibleWhen
  }
  const cond = f.conditional as { fieldId?: string; operator?: string; value?: unknown } | undefined
  if (cond?.fieldId && (!cond.operator || cond.operator === 'equals')) {
    return { field: cond.fieldId, value: cond.value }
  }
  return undefined
}

const parseField = (f: Record<string, unknown>): FieldSchema => {
  const name = String(f.name ?? f.id ?? '')
  const label = String(f.label ?? name)
  return {
    name,
    type: f.type as FieldType,
    label,
    placeholder: f.placeholder as string | undefined,
    options: f.options as { label: string; value: unknown }[] | undefined,
    validation: parseValidation(f.validation, f.required as boolean | undefined, label),
    visibleWhen: parseVisibleWhen(f),
  }
}

export const normalizeSchema = (raw: unknown): FormSchema | null => {
  if (!raw || typeof raw !== 'object' || !('fields' in raw)) return null
  const obj = raw as Record<string, unknown>
  if (!Array.isArray(obj.fields)) return null

  return {
    title: obj.title as string | undefined,
    description: obj.description as string | undefined,
    fields: obj.fields.map((f) => parseField(f as Record<string, unknown>)),
    submitLabel: obj.submitLabel as string | undefined,
  }
}

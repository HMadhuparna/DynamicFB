import { useCallback, useState } from 'react'
import type { InputChangeEvent } from '../types/form'
import type { FormSchema } from '../types/form'
import { normalizeSchema } from '../utils'

const EMPTY_SCHEMA: FormSchema = { fields: [] }

export const useJsonSchema = () => {
  const [schema, setSchema] = useState<FormSchema | null>(EMPTY_SCHEMA)
  const [jsonInput, setJsonInput] = useState('')
  const [jsonError, setJsonError] = useState<string | null>(null)

  const applyJsonFromString = useCallback((rawString: string, updateTextarea: boolean) => {
    setJsonError(null)
    const trimmed = rawString.trim()
    if (!trimmed) {
      setJsonError('No JSON to apply.')
      return
    }
    try {
      const raw = JSON.parse(trimmed)
      const normalized = normalizeSchema(raw)
      if (normalized) {
        setSchema(normalized)
        if (updateTextarea) setJsonInput(trimmed)
      } else {
        setJsonError('Invalid schema: must have a "fields" array.')
      }
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'Invalid JSON')
    }
  }, [])

  const applyJson = useCallback(() => {
    applyJsonFromString(jsonInput, false)
  }, [jsonInput, applyJsonFromString])

  const handleFileChange = useCallback(({ target }: InputChangeEvent) => {
    const file = target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = reader.result as string
      setJsonInput(text)
      applyJsonFromString(text, true)
    }
    reader.readAsText(file)
    target.value = ''
  }, [applyJsonFromString])

  const handleJsonInputChange = useCallback((value: string) => {
    setJsonInput(value)
    setJsonError(null)
  }, [])

  return {
    schema,
    jsonInput,
    jsonError,
    applyJson,
    handleFileChange,
    handleJsonInputChange,
  }
}

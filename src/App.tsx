import { useCallback, useMemo, useState } from 'react'
import type { FormData, TextAreaChangeEvent } from './types/form'
import { MainFormComponent } from './utils'
import { useJsonSchema } from './hooks'

const JSON_PLACEHOLDER = 'Paste form schema JSON (must include a "fields" array).'

const App = () => {
  const [showEditor, setShowEditor] = useState(true)
  const {
    schema,
    jsonInput,
    jsonError,
    applyJson,
    handleFileChange,
    handleJsonInputChange,
  } = useJsonSchema()

  const schemaKey = useMemo(() => {
    if (!schema?.fields) return 'empty'
    const names: string[] = []
    for (const field of schema.fields) {
      names.push(field.name)
    }
    return names.join(',')
  }, [schema?.fields])

  const handleSubmit = useCallback((data: FormData) => {
    console.log('Submitted', data)
    alert('Form submitted, see console for data')
  }, [])

  const handleTextareaChange = useCallback(
    ({ target }: TextAreaChangeEvent) => handleJsonInputChange(target.value),
    [handleJsonInputChange]
  )

  return (
    <div className="min-h-screen w-full bg-gray-100 text-gray-800 text-center font-sans">
      <header className="px-6 py-4 border-b border-gray-300 bg-gray-200">
        <h1 className="m-0 text-2xl font-semibold text-gray-800">Dynamic Form Builder</h1>
        <p className="mt-2 text-sm text-gray-600 not-italic">Paste JSON schema or load from file to render the form.</p>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-6rem)] gap-0 text-left">
        <section className="flex flex-col p-4 overflow-auto min-w-0 bg-gray-200 rounded-xl border border-gray-300 m-4 md:border-r">
          <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
            <button
              type="button"
              className="bg-transparent border-none text-gray-600 cursor-pointer text-sm font-medium py-1 hover:text-gray-800"
              onClick={() => setShowEditor((s) => !s)}
              aria-expanded={showEditor}
            >
              {showEditor ? '▼' : '▶'} JSON Schema
            </button>
            <div className="flex items-center gap-2 flex-wrap">
              <label className="inline-block px-3 py-2 text-sm rounded-lg border border-gray-400 bg-gray-300 text-gray-800 cursor-pointer hover:bg-gray-400 hover:border-gray-500">
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="absolute w-px h-px opacity-0 overflow-hidden -z-10"
                />
                Load from file
              </label>
              <button
                type="button"
                className="px-5 py-2 rounded-lg bg-gray-600 text-white border-none cursor-pointer text-sm font-medium hover:bg-gray-700"
                onClick={applyJson}
              >
                Apply JSON
              </button>
            </div>
          </div>
          {showEditor && (
            <>
              <textarea
                className="w-full min-h-[420px] max-h-[70vh] p-4 font-mono text-[13px] leading-relaxed bg-gray-300 text-gray-800 border border-gray-400 rounded-lg resize-y overflow-y-auto placeholder:text-gray-500"
                placeholder={JSON_PLACEHOLDER}
                value={jsonInput}
                onChange={handleTextareaChange}
                spellCheck={false}
              />
              {jsonError && (
                <div className="mt-3 p-3 rounded-lg bg-red-100 text-red-700 text-sm border border-red-300">
                  {jsonError}
                </div>
              )}
            </>
          )}
        </section>
        <section className="p-6 overflow-auto min-w-0 bg-gray-200 rounded-xl border border-gray-300 m-4 md:border-l-0">
          <h2 className="m-0 mb-5 text-base font-semibold text-gray-600 uppercase tracking-wider">Form</h2>
          {schema ? (
            <MainFormComponent key={schemaKey} schema={schema} onSubmit={handleSubmit} />
          ) : (
            <div className="text-gray-500">Loading schema…</div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App

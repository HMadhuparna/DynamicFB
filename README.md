# Dynamic Form Builder

A React + TypeScript app that renders forms dynamically from JSON schema. Paste or load a JSON schema to generate a form with validation, conditional visibility, and multiple field types.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7** (build tool)
- **Tailwind CSS 4**
- **React Compiler** (enabled)

## Prerequisites

- Node.js 18+
- npm

## Installation

```bash
# Clone or navigate to the project
cd DynamicFB

# Install dependencies
npm install
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (default: http://localhost:5173) |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

### Run the app

```bash
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Structure

```
DynamicFB/
├── public/                 # Static assets
│   └── vite.svg           # Favicon
├── src/
│   ├── components/
│   │   ├── MainFormComponent.tsx    # Form container & submit logic
│   │   └── FieldComponent/         # Field type components
│   │       ├── TextFieldComponent.tsx
│   │       ├── NumberFieldComponent.tsx
│   │       ├── DateFieldComponent.tsx
│   │       ├── SelectFieldComponent.tsx
│   │       └── CheckboxFieldComponent.tsx
│   ├── hooks/
│   │   ├── index.ts                # useSchemaForm, useJsonSchema
│   │   ├── useFormState.ts         # Form values & errors state
│   │   ├── useVisibleFields.ts     # Conditional field visibility
│   │   ├── useSchemaForm.ts        # Form logic (validation, submit)
│   │   └── useJsonSchema.ts        # JSON schema input & parsing
│   ├── types/
│   │   └── form.ts                 # FormSchema, FieldSchema, FormData, etc.
│   ├── utils/
│   │   ├── index.ts                # normalizeSchema, validateField, MainFormComponent
│   │   ├── normalizeSchema.ts      # Parse raw JSON → FormSchema
│   │   └── validateField.ts        # Field validation rules
│   ├── App.tsx                     # Entry layout (editor + form)
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## JSON Schema Format

The app expects a JSON object with a `fields` array. Example:

```json
{
  "title": "Sample Form",
  "description": "Optional description",
  "submitLabel": "Submit",
  "fields": [
    {
      "name": "email",
      "type": "text",
      "label": "Email",
      "placeholder": "you@example.com",
      "required": true,
      "validation": [
        { "type": "required", "message": "Email is required" },
        { "type": "pattern", "value": "^[^@]+@[^@]+\\.[^@]+$", "message": "Invalid email" }
      ]
    },
    {
      "name": "age",
      "type": "number",
      "label": "Age",
      "validation": [
        { "type": "min", "value": 18, "message": "Must be 18+" },
        { "type": "max", "value": 120 }
      ]
    },
    {
      "name": "country",
      "type": "select",
      "label": "Country",
      "options": [
        { "label": "USA", "value": "us" },
        { "label": "UK", "value": "uk" }
      ]
    },
    {
      "name": "newsletter",
      "type": "checkbox",
      "label": "Subscribe to newsletter"
    },
    {
      "name": "birthdate",
      "type": "date",
      "label": "Birth Date"
    }
  ]
}
```

### Supported field types

- `text`, `number`, `date`, `select`, `checkbox`

### Conditional visibility

Use `visibleWhen` to show a field only when another field has a specific value:

```json
{
  "name": "otherCountry",
  "type": "text",
  "label": "Other country",
  "visibleWhen": { "field": "country", "value": "other" }
}
```

### Validation rules

- `required`, `min`, `max`, `minLength`, `pattern`, `custom`

## Architecture

| Feature | Location |
|---------|----------|
| Form submission & data collection | `hooks/useSchemaForm.ts` |
| Conditional field rendering | `hooks/useVisibleFields.ts` |
| Schema & form types | `types/form.ts` |
| Validation logic | `utils/validateField.ts` |
| JSON schema parsing | `utils/normalizeSchema.ts` |

## Usage

1. Run `npm run dev`.
2. Paste a JSON schema into the left panel or use **Load from file**.
3. Click **Apply JSON** to render the form.
4. Fill and submit the form; submitted data is logged to the console.

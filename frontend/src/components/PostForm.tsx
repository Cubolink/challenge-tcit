import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import type { PostDraft } from '../features/posts/postsTypes'
import Icon from './Icon'

interface PostFormProps {
  onCreate: (post: PostDraft) => void
}

interface FormErrors {
  name?: string
  description?: string
}

export default function PostForm({ onCreate }: PostFormProps) {
  const id = useId()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const formId = `${id}-create-form`

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    const nextErrors: FormErrors = {}

    if (!cleanName) nextErrors.name = 'Escribe un nombre.'
    else if ([...cleanName].length > 100) nextErrors.name = 'Usa un máximo de 100 caracteres.'
    else if (cleanName.includes('\0')) nextErrors.name = 'El nombre contiene un carácter no válido.'

    if (!description.trim()) nextErrors.description = 'Escribe una descripción.'
    else if (description.includes('\0')) nextErrors.description = 'La descripción contiene un carácter no válido.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onCreate({ name: cleanName, description })
  }

  return (
    <tr className="create-row">
      <td>
        <label className="sr-only" htmlFor={`${id}-name`}>Nombre del nuevo post</label>
        <input
          id={`${id}-name`}
          form={formId}
          name="name"
          className="field-input"
          placeholder="Nombre del nuevo post"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
        />
        {errors.name && <p className="field-error" id={`${id}-name-error`} role="alert">{errors.name}</p>}
      </td>
      <td>
        <label className="sr-only" htmlFor={`${id}-description`}>Descripción del nuevo post</label>
        <textarea
          id={`${id}-description`}
          form={formId}
          name="description"
          className="field-input description-input"
          placeholder="Escribe una descripción"
          rows={2}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? `${id}-description-error` : undefined}
        />
        {errors.description && <p className="field-error" id={`${id}-description-error`} role="alert">{errors.description}</p>}
      </td>
      <td className="action-cell">
        {/* Associate inputs in the other cells with this form via their form attribute. */}
        <form id={formId} onSubmit={handleSubmit} noValidate>
          <button className="button button-create" type="submit">
            <Icon name="plus" />
            Crear
          </button>
        </form>
      </td>
    </tr>
  )
}

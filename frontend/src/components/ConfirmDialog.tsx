import { useEffect, useId, useRef } from 'react'
import type { PostDraft } from '../features/posts/postsSlice'
import Icon from './Icon'

interface ConfirmDialogProps {
  action: 'create' | 'delete'
  post: PostDraft
  isSubmitting: boolean
  error: string | null
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ action, post, isSubmitting, error, onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const id = useId()
  const isDelete = action === 'delete'

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={`confirmation-dialog ${isDelete ? 'dialog-delete' : 'dialog-create'}`}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      aria-busy={isSubmitting}
      onCancel={(event) => {
        event.preventDefault()
        if (!isSubmitting) onCancel()
      }}
      onClick={(event) => {
        if (isSubmitting || event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onCancel()
      }}
    >
      <div className="dialog-content">
        <button type="button" className="icon-button dialog-close" aria-label="Cerrar confirmación" disabled={isSubmitting} onClick={onCancel}>
          <Icon name="close" />
        </button>
        <div className="dialog-icon"><Icon name={isDelete ? 'trash' : 'plus'} /></div>
        <h2 id={`${id}-title`}>{isDelete ? '¿Eliminar esta publicación?' : '¿Crear esta publicación?'}</h2>
        <p className="dialog-description" id={`${id}-description`}>
          {isDelete ? 'Confirma que quieres eliminar este post. Esta acción no se puede deshacer.' : 'Revisa los datos antes de confirmar la creación del post.'}
        </p>
        <dl className="post-preview">
          <div><dt>Nombre</dt><dd>{post.name}</dd></div>
          <div><dt>Descripción</dt><dd>{post.description}</dd></div>
        </dl>
        {error && <p className="dialog-error" role="alert">{error}</p>}
      </div>
      <div className="dialog-footer">
        <button type="button" className="button button-cancel" disabled={isSubmitting} onClick={onCancel} autoFocus>Cancelar</button>
        <button type="button" className={`button ${isDelete ? 'button-danger' : 'button-confirm'}`} disabled={isSubmitting} onClick={onConfirm}>
          <Icon name={isDelete ? 'trash' : 'plus'} />
          {isSubmitting ? (isDelete ? 'Eliminando…' : 'Creando…') : (isDelete ? 'Eliminar' : 'Crear post')}
        </button>
      </div>
    </dialog>
  )
}

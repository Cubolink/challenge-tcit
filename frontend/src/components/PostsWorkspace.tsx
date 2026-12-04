import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../store'
import { createPost, deletePost, fetchPosts, resetMutationState } from '../features/posts/postsSlice'
import type { Post, PostDraft } from '../features/posts/postsTypes'
import ConfirmDialog from './ConfirmDialog'
import PostFilter from './PostFilter'
import PostList from './PostList'

type Confirmation =
  | { action: 'create'; post: PostDraft }
  | { action: 'delete'; post: Post }

export default function PostsWorkspace() {
  const dispatch = useDispatch<AppDispatch>()
  const { items: posts, status, error, mutationStatus, mutationError } = useSelector((state: RootState) => state.posts)
  const isSubmitting = mutationStatus === 'pending'

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchPosts())
    }
  }, [dispatch, status])

  const [search, setSearch] = useState('')
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)
  const [formResetKey, setFormResetKey] = useState(0)
  const filteredPosts = posts.filter((post) => post.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))

  function openConfirmation(nextConfirmation: Confirmation) {
    if (isSubmitting) return
    dispatch(resetMutationState())
    setConfirmation(nextConfirmation)
  }

  function closeConfirmation() {
    if (isSubmitting) return
    setConfirmation(null)
    dispatch(resetMutationState())
  }

  async function handleConfirm() {
    if (!confirmation || isSubmitting) return

    try {
      if (confirmation.action === 'create') {
        await dispatch(createPost(confirmation.post)).unwrap()
        setFormResetKey((key) => key + 1)
      } else {
        await dispatch(deletePost(confirmation.post.id)).unwrap()
      }

      setConfirmation(null)
    } catch {
      // The rejected action stores the error; keep the dialog and draft for retry.
    }
  }

  return (
    <>
      <section className="posts-card" aria-labelledby="posts-heading">
        <PostFilter onSearch={setSearch} />
        <div className="table-heading">
          <h2 id="posts-heading">Tus publicaciones</h2>
          <span className="record-count" role="status">
            {search ? `${filteredPosts.length} de ${posts.length}` : posts.length}
            {' '}{posts.length === 1 ? 'post' : 'posts'}
          </span>
        </div>
        {status === 'succeeded' ? (
          <PostList
            posts={filteredPosts}
            filterActive={search.length > 0}
            formResetKey={formResetKey}
            onDelete={(post) => openConfirmation({ action: 'delete', post })}
            onCreate={(post) => openConfirmation({ action: 'create', post })}
          />
        ) : status === 'failed' ? (
          <div className="request-state" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="button button-search"
              onClick={() => void dispatch(fetchPosts())}
            >
              Reintentar
            </button>
          </div>
        ) : (
          <div className="request-state" role="status">
            Cargando publicaciones…
          </div>
        )}
      </section>
      {confirmation && (
        <ConfirmDialog
          action={confirmation.action}
          post={confirmation.post}
          isSubmitting={isSubmitting}
          error={mutationError}
          onConfirm={handleConfirm}
          onCancel={closeConfirmation}
        />
      )}
    </>
  )
}

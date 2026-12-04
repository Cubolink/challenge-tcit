import { useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../store'
import type { Post, PostDraft } from '../features/posts/postsSlice'
import ConfirmDialog from './ConfirmDialog'
import PostFilter from './PostFilter'
import PostList from './PostList'

type Confirmation =
  | { action: 'create'; post: PostDraft }
  | { action: 'delete'; post: Post }

export default function PostsWorkspace() {
  const posts = useSelector((state: RootState) => state.posts.items)
  const [search, setSearch] = useState('')
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)
  const filteredPosts = posts.filter((post) => post.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))

  function handleConfirm() {
    if (!confirmation) return

    // Replace these placeholders with API actions during the integration step.
    if (confirmation.action === 'create') {
      console.info('[posts:create]', confirmation.post)
    } else {
      console.info('[posts:delete]', { id: confirmation.post.id })
    }

    setConfirmation(null)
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
        <PostList
          posts={filteredPosts}
          filterActive={search.length > 0}
          onDelete={(post) => setConfirmation({ action: 'delete', post })}
          onCreate={(post) => setConfirmation({ action: 'create', post })}
        />
      </section>
      {confirmation && (
        <ConfirmDialog action={confirmation.action} post={confirmation.post} onConfirm={handleConfirm} onCancel={() => setConfirmation(null)} />
      )}
    </>
  )
}

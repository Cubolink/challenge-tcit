import type { Post, PostDraft } from '../features/posts/postsTypes'
import Icon from './Icon'
import PostForm from './PostForm'
import PostItem from './PostItem'

interface PostListProps {
  posts: Post[]
  filterActive: boolean
  formResetKey: number
  onDelete: (post: Post) => void
  onCreate: (post: PostDraft) => void
}

export default function PostList({ posts, filterActive, formResetKey, onDelete, onCreate }: PostListProps) {
  return (
    <div className="table-scroll">
      <table className="posts-table">
        <caption className="sr-only">Publicaciones. La última fila permite crear un nuevo post.</caption>
        <colgroup>
          <col className="name-column" />
          <col />
          <col className="action-column" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Descripción</th>
            <th scope="col"><span className="sr-only">Opciones</span></th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => <PostItem key={post.id} post={post} onDelete={onDelete} />)}
          {posts.length === 0 && (
            <tr>
              <td className="empty-state" colSpan={3}>
                <span className="empty-icon"><Icon name={filterActive ? 'search' : 'document'} /></span>
                <p>{filterActive ? 'No encontramos publicaciones' : 'Todavía no hay publicaciones'}</p>
                <span>{filterActive ? 'Prueba con otro nombre o limpia la búsqueda.' : 'Crea la primera en la fila de abajo.'}</span>
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <PostForm key={formResetKey} onCreate={onCreate} />
        </tfoot>
      </table>
    </div>
  )
}

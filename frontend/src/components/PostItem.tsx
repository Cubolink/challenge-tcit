import type { Post } from '../features/posts/postsSlice'
import Icon from './Icon'

interface PostItemProps {
    post: Post
    onDelete: (post: Post) => void
}

export default function PostItem({ post, onDelete }: PostItemProps) {
    return (
        <tr className="post-item">
            <td className="post-name">{post.name}</td>
            <td className="post-description">{post.description}</td>
            <td className="action-cell">
                <button type="button" className="icon-button delete-button" aria-label={`Eliminar ${post.name}`} title={`Eliminar ${post.name}`} onClick={() => onDelete(post)}>
                    <Icon name="trash" />
                </button>
            </td>
        </tr>
    )
}

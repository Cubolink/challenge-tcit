import type { Post } from '../features/posts/postsSlice'

interface PostItemProps {
    post: Post
}

export default function PostItem({ post }: PostItemProps) {
    return (
        <article className='post-item'>
            <h3>{post.name}</h3>
            <p>{post.description}</p>
        </article>
    )
}
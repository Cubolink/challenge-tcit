import { requestJson } from '../../lib/http'
import type { Post, PostDraft } from './postsSlice'

export function getPosts(): Promise<Post[]> {
    return requestJson<Post[]>('/posts');
}

export function createPost(post: PostDraft): Promise<Post> {
    const body = JSON.stringify(post);

    return requestJson<Post>('/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: body
    });
}

export function deletePost(id: number): Promise<Post> {
    return requestJson<Post>(`/posts/${id}`, {
        method: 'DELETE'
    })
}

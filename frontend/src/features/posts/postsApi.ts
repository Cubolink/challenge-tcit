import { API_URL } from '../../config'
import type { Post, PostDraft } from './postsSlice'

async function request<T>(
    path: string,
    options: RequestInit = {},
): Promise<T> {
    const response = await fetch(`${API_URL}${path}`, options);

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
        const errorMessage =
          typeof data === 'object' &&
          data !== null &&
          'error' in data &&
          typeof data.error === 'string' ? data.error : `La solicitud fallo (${response.status}).`;

          throw new Error(errorMessage);
    }

    if (data === null)
        throw new Error('El servidor devolvió una respuesta inválida.');

    return data as T;
}

export function getPosts(): Promise<Post[]> {
    return request<Post[]>('/posts');
}

export function createPost(post: PostDraft): Promise<Post> {
    const body = JSON.stringify(post);

    return request<Post>('/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: body
    });
}

export function deletePost(id: number): Promise<Post> {
    return request<Post>(`/posts/${id}`, {
        method: 'DELETE'
    })
}

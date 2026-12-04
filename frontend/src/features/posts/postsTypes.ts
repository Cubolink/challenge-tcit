export interface Post {
    id: number
    name: string
    description: string
}

export type PostDraft = Pick<Post, 'name' | 'description'>

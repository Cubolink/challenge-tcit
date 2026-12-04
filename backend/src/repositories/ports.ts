import { pool } from "../db.js";

export interface Post {
    id: number;
    name: string;
    description: string;
}

export async function getPosts(): Promise<Post[]> {
    const result = await pool.query<Post>(
        "SELECT id, name, description from posts ORDER BY id"
    );

    return result.rows;
}

export async function getPostById(id: number): Promise<Post | null> {
    const result = await pool.query<Post>(
        "SELECT id, name, description FROM posts WHERE id = $1",
        [id]
    );

    return result.rows[0] ?? null;
}

export async function createPost(
    name: string,
    description: string
): Promise<Post> {
    const result = await pool.query<Post>(`
        INSERT INTO posts (name, description)
        VALUES ($1, $2)
        RETURNING id, name, description
        `, [name, description]
    );

    const post = result.rows[0];

    if (!post) {
        throw new Error("Insert did not return the created post");
    }

    return post;
}

export async function deletePost(id: number): Promise<Post | null> {
    const result = await pool.query<Post>(`
        DELETE FROM posts
        WHERE id = $1
        RETURNING id, name, description
        `, [id]
    );

    return result.rows[0] ?? null;
}

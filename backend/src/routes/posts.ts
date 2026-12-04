import { Router } from "express";
import { createPost, deletePost, getPostById, getPosts } from "../repositories/ports.js";

export const postsRouter = Router();

postsRouter.get("/", async (_req, res) => {
    try {
        const posts = await getPosts();

        res.json(posts);
    } catch (error) {
        console.error("Failed to retrieve posts:", error);

        res.status(500).json({
            error: "Unable to retrieve posts",
        });
    }
})

postsRouter.get("/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (
        !Number.isInteger(id) ||
        id < 1 ||
        id > 2147483647
    ) {
        res.status(400).json({
            error: "id must be a positive PostgreSQL integer",
        });
        return;
    }

    try {
        const post = await getPostById(id);

        if (!post) {
            res.status(404).json({ error: "Post not found" });
            return;
        }

        res.json(post);
    } catch (error) {
        console.error("Failed to retrieve post:", error);

        res.status(500).json({
            error: "Unable to retrieve post",
        });
    }
});

postsRouter.post("/", async (req, res) => {
    const body: unknown = req.body;

    if (
        typeof body !== "object" ||
        body === null ||
        Array.isArray(body) ||
        !("name" in body) ||
        !("description" in body) ||
        typeof body.name !== "string" ||
        typeof body.description !== "string"
    ) {
        res.status(400).json({
            error: "name and description must be strings",
        });
        return;
    }
    
    const name = body.name.trim();
    const description = body.description;

    if (name.length === 0) {
        res.status(400).json({ error: "name must not be blank" });
        return;
    }

    // PostgreSQL VARCHAR limits count characters, not UTF-16 code units.
    if ([...name].length > 100) {
        res.status(400).json({
            error: "name must contain at most 100 characters",
        });
        return;
    }

    if (description.trim().length === 0) {
        res.status(400).json({ error: "description must not be blank" });
        return;
    }

    if (name.includes("\0") || description.includes("\0")) {
        res.status(400).json({
            error: "name and description must not contain NUL characters",
        });
        return;
    }

    try {
        const post = await createPost(name, description);

        res.status(201).json(post);
    } catch (error) {
        console.error("Failed to create post:", error);

        res.status(500).json({
            error: "Unable to create post",
        });
    }
});

postsRouter.delete("/:id", async (require, res) => {
    const id = Number(require.params.id);

    if (
        !Number.isInteger(id) ||
        id < 1 ||
        id > 2147483647
    ) {
        res.status(400).json({
            error: "id must be a positive PostgreSQL integer",
        });
        return;
    }
    
    try {
        const post = await deletePost(id);

        if (!post) {
            res.status(404).json({
                error: "Post not found",
            })
            
            return;
        }

        res.json(post);
    } catch (error) {
        console.error("Failed to delete post:", error);

        res.status(500).json({
            error: "Unable to delete post",
        });
    }
});

import { Router } from "express";
import { postsRouter } from "./posts.js";

export const router = Router();

router.use("/posts", postsRouter);

router.get("/", (_req, res) => {
    res.json({ message: "Hello world!", status: "ok" });
});
import express from "express";
import cors from 'cors'
import { router } from "./routes/index.js"

const corsOrigin = process.env.CORS_ORIGIN?.trim()

if (!corsOrigin) {
    throw new Error('CORS_ORIGIN is required. Set it in your environment variaaables.')
}

export const app = express();

app.use(cors({ origin: corsOrigin }))
app.use(express.json());
app.use(router);

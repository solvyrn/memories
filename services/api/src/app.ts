import express from "express";
import env from "./config/env";

export const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.get("/memories/health", (_req, res) => {
    res.json({
        status: "OK",
        timestamp: new Date().toISOString(),
        environment: env.NODE_ENV,
    });
});

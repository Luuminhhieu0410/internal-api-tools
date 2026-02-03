import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env";
import { rateLimiter } from "./middleware/rateLimiter";
import { errorHandler } from "./middleware/errorHandler";
import aiRouter from "./routes/ai";
import { log } from "console";

const app = express();
// Security headers
app.use(helmet());

// CORS — allow frontend dev server
app.use(
  cors({
    origin:
      env.NODE_ENV === "production"
        ? false // serve frontend from same origin in prod
        : ["http://localhost:5173", "http://127.0.0.1:5173"],
  })
);

// Body parsing
app.use(express.json({ limit: "16kb" }));

// Rate limiting on AI endpoint
app.use("/api/ai", rateLimiter);

// Routes
app.use("/api/ai", aiRouter);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Global error handler
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
});

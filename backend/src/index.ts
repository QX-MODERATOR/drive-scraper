import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { json } from "express";
import rateLimit from "express-rate-limit";
import { extractRouter } from "./extractRoute";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Disable X-Powered-By header for security
app.disable("x-powered-by");

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
  })
);

app.use(json());

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

// Rate limiting for /api/extract endpoint
const extractLimiter = rateLimit({
  windowMs: 60000, // 1 minute
  max: 30, // 30 requests per minute
  message: {
    error: {
      code: "RATE_LIMIT_EXCEEDED",
      message: "Too many requests, please try again later.",
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/extract", extractLimiter);
app.use("/api", extractRouter);

// Global error handler - sanitized output for production
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[INTERNAL ERROR]", err);
  res.status(500).json({
    error: {
      code: "INTERNAL_ERROR",
      message: "Unexpected error occurred while processing request.",
    },
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});

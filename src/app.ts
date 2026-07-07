import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import appRouter from "./routes";
import { errorHandler } from "./middleware/error";

dotenv.config();

const app = express();

app.set("port", process.env.PORT || 5000);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

/**
 * Primary API routes — all endpoints live under /api
 */
app.use("/api", appRouter);

/**
 * 404 catch-all for unmatched routes
 */
app.all("*", (req, res) => {
  return res.status(404).json({
    success: false,
    error: "Invalid API Endpoint",
  });
});

/**
 * Global error handler
 */
app.use(errorHandler);

export default app;

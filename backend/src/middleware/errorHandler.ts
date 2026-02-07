import { ErrorRequestHandler } from "express";
import { logger } from "../utils/logger";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err.status || 500;
  const message = err.message || "Unexpected error";
  if (status >= 500) logger.error(err);
  res.status(status).json({ error: message });
};

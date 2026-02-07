import { Request, Response, NextFunction } from "express";
import createError from "http-errors";
import { verifyJwt } from "../utils/jwt";

export function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) {
    const token = header.replace("Bearer ", "");
    try {
      req.user = verifyJwt(token);
    } catch (_) {
      // ignore invalid token for optional auth
    }
  }
  next();
}

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return next(createError(401, "Unauthorized"));
  try {
    const token = header.replace("Bearer ", "");
    req.user = verifyJwt(token);
    return next();
  } catch (err) {
    return next(createError(401, "Unauthorized"));
  }
}

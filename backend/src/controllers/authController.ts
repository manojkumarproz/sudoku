import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as authService from "../services/authService";

const registerSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const data = registerSchema.parse(req.body);
    const result = await authService.register(data.username, data.email, data.password);
    res.status(201).json({ token: result.token, user: { id: result.user.id, username: result.user.username, email: result.user.email } });
  } catch (err) {
    next(err);
  }
}

const loginSchema = z.object({ identifier: z.string(), password: z.string() });

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const data = loginSchema.parse(req.body);
    const result = await authService.login(data.identifier, data.password);
    res.json({ token: result.token, user: { id: result.user.id, username: result.user.username, email: result.user.email } });
  } catch (err) {
    next(err);
  }
}

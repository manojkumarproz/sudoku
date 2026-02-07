import bcrypt from "bcryptjs";
import createError from "http-errors";
import { User } from "../models/User";
import { signJwt } from "../utils/jwt";

export async function register(username: string, email: string, password: string) {
  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) throw createError(400, "User already exists");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash });
  const token = signJwt({ sub: user.id, username: user.username });
  return { user, token };
}

export async function login(identifier: string, password: string) {
  const user = await User.findOne({ $or: [{ email: identifier }, { username: identifier }] });
  if (!user) throw createError(401, "Invalid credentials");
  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) throw createError(401, "Invalid credentials");
  user.lastLogin = new Date();
  await user.save();
  const token = signJwt({ sub: user.id, username: user.username });
  return { user, token };
}

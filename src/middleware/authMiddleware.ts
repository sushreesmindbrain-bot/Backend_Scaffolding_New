import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../config"; // make sure you have JWT_SECRET in your config

interface JwtPayload {
  id: number;
  iat: number;
  exp: number;
}

export interface AuthRequest extends Request {
  userId?: number;
}

// Middleware to authenticate JWT
export const authenticateJWT = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: "Authorization header missing or malformed" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, config.jwtAccessSecret) as JwtPayload;
    // attach userId to request object for controllers
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};



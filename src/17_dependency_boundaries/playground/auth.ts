import jwt, { type SignOptions } from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";

export const JWT_SECRET = "chapter-17-test-secret";

export type User = {
  id: string;
  role: "member" | "admin";
};

export function signToken(user: User, options: { secret?: string; expiresIn?: SignOptions["expiresIn"] } = {}): string {
  return jwt.sign({ role: user.role }, options.secret ?? JWT_SECRET, {
    subject: user.id,
    expiresIn: options.expiresIn ?? "1h",
    algorithm: "HS256",
  });
}

export function requireJwt(secret = JWT_SECRET) {
  return (request: Request, response: Response, next: NextFunction): void => {
    const header = request.header("authorization");
    if (!header?.startsWith("Bearer ")) {
      response.status(401).json({ error: { code: "UNAUTHORIZED", message: "Authentication is required" } });
      return;
    }

    try {
      const payload = jwt.verify(header.slice("Bearer ".length), secret, { algorithms: ["HS256"] });
      if (typeof payload === "string" || typeof payload.sub !== "string" || (payload.role !== "member" && payload.role !== "admin")) {
        response.status(401).json({ error: { code: "UNAUTHORIZED", message: "Authentication is required" } });
        return;
      }
      response.locals.user = { id: payload.sub, role: payload.role } satisfies User;
      next();
    } catch {
      response.status(401).json({ error: { code: "UNAUTHORIZED", message: "Authentication is required" } });
    }
  };
}

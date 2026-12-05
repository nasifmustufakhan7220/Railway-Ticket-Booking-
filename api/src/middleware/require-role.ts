import { fromNodeHeaders } from "better-auth/node";

import type { NextFunction, Request, Response } from "express";
import { isRole, type Role } from "../lib/roles.ts";
import { auth } from "../lib/auth.ts";
import { sendError } from "../lib/http-error.ts";

export function requireRole(...allowed: Role[]) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
      });
      if (!session?.user) {
        sendError(res, 401, "Unauthorized", "Authentication required.");
        return;
      }

      const role = (session.user as { role?: unknown }).role;
      if (!isRole(role) || !allowed.includes(role)) {
        sendError(
          res,
          403,
          "FORBIDDEN",
          "You do not have permission to perform this action.",
        );
        return;
      }
      res.locals.session = session;
      next();
    } catch (err) {
        next(err);
    }
  };
}

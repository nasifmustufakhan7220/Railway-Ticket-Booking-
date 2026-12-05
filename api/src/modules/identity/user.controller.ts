import type { Request, Response } from "express";

import { sendError } from "../../lib/http-error.ts";
import { isRole } from "../../lib/roles.ts";
import userService from "./user.service.ts";

const getAllUsers = async (_req: Request, res: Response) => {
  const users = await userService.loadAllUsers();
  res.send({ data: users });
};

const updateUserRole = async (req: Request, res: Response) => {
  const role = (req.body as { role?: unknown } | undefined)?.role;

  if (!isRole(role)) {
    sendError(
      res,
      400,
      "VALIDATION_ERROR",
      "Role must be PASSENGER, OPERATOR, or ADMIN.",
    );
    return;
  }

  const userId = req.params.userId;

  if (typeof userId !== "string") {
    sendError(res, 400, "VALIDATION_ERROR", "Invalid user id.");
    return;
  }

  const user = await userService.changeUserRole(userId, role);

  if (!user) {
    sendError(res, 404, "NOT_FOUND", "User not found.");
    return;
  }

  res.send({ data: user });
};

export default {
  getAllUsers,
  updateUserRole,
};

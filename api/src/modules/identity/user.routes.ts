import { Router } from "express";

import { requireRole } from "../../middleware/require-role.ts";
import userController from "./user.controller.ts";

export const adminUserRouter = Router();

// Operators may review the account list. Only Admins may change roles.
adminUserRouter.get(
  "/",
  requireRole("ADMIN", "OPERATOR"),
  userController.getAllUsers,
);

adminUserRouter.patch(
  "/:userId/role",
  requireRole("ADMIN"),
  userController.updateUserRole,
);

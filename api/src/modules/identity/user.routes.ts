import { Router } from "express";

import userController from "./user.controller.ts";

export const adminUserRouter = Router();

// Access control is intentionally deferred while the dashboard is being
// built. These routes must be restricted to ADMIN before release.
adminUserRouter.get("/", userController.getAllUsers);

adminUserRouter.patch("/:userId/role", userController.updateUserRole);

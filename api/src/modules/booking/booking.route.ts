import { Router } from "express";
import { requireRole } from "../../middleware/require-role.ts";
import bookingController from "./booking.controller.ts";

export const bookingRouter = Router();

// UC-012: only Operators and Admins may view all bookings.
bookingRouter.get(
  "/",
  requireRole("ADMIN", "OPERATOR"),
  bookingController.getAllBookings,
);

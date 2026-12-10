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

// UC-005 / AC-UC-005: authenticated Passenger submits a booking request.
// Role is derived from the verified server-side session (requireRole), not
// from client input. Controller validates Idempotency-Key and request body.
bookingRouter.post(
  "/",
  requireRole("PASSENGER"),
  bookingController.createBooking,
);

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

bookingRouter.post(
  "/createBooking",
  requireRole("PASSENGER"),
  bookingController.createBooking,
);

// Reads one saved booking. Passengers may read only their own booking;
// staff may read any (enforced in booking.service.getBookingForUser).
bookingRouter.get(
  "/:bookingId",
  requireRole("PASSENGER", "OPERATOR", "ADMIN"),
  bookingController.getBooking,
);

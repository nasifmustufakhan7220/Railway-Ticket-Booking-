import { Router } from "express";
import bookingController from "./booking.controller.ts";
import { requireRole } from "../../middleware/require-role.ts";
export const bookingRouter = Router();
bookingRouter.post('/createBooking', requireRole('PASSENGER'),bookingController.bookingHandler);
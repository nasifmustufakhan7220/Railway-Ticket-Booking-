import type { Request, Response } from "express";

import { sendError } from "../../lib/http-error.ts";
import { isRole } from "../../lib/roles.ts";
import bookingService from "./booking.service.ts";

type SessionUser = {
  id?: unknown;
  email?: unknown;
  name?: unknown;
  role?: unknown;
};


function readIdempotencyKey(req: Request): string | null {
  const value = req.header("Idempotency-Key");
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function readCreateBookingBody(body: unknown): {
  trainId: string;
  quantity: number;
  passengerNames: string[];
} | null {
  if (!body || typeof body !== "object") return null;

  const record = body as Record<string, unknown>;
  const { trainId, quantity, passengerNames } = record;

  if (typeof trainId !== "string") return null;
  if (typeof quantity !== "number") return null;
  if (
    !Array.isArray(passengerNames) ||
    !passengerNames.every((name) => typeof name === "string")
  ) {
    return null;
  }

  return { trainId, quantity, passengerNames };
}


function readSessionUser(res: Response): { userId: string; role: "PASSENGER" | "OPERATOR" | "ADMIN" } | null {
  const session = res.locals.session as { user?: SessionUser } | undefined;
  const id = session?.user?.id;
  const role = session?.user?.role;

  if (typeof id !== "string" || !isRole(role)) {
    return null;
  }

  return { userId: id, role };
}

const getAllBookings = async (req: Request, res: Response) => {
  const bookings = await bookingService.loadAllBookings();
  res.send({ data: bookings });
};


const createBooking = async (req: Request, res: Response) => {
  const idempotencyKey = readIdempotencyKey(req);
  if (!idempotencyKey) {
    sendError(res, 400, "VALIDATION_ERROR", "Idempotency-Key header is required.");
    return;
  }

  const access = readSessionUser(res);
  if (!access) {
    sendError(res, 401, "UNAUTHENTICATED", "Authentication required.");
    return;
  }

  const input = readCreateBookingBody(req.body);
  if (!input) {
    sendError(
      res,
      400,
      "VALIDATION_ERROR",
      "Request body must include trainId, quantity, and passengerNames.",
    );
    return;
  }

  const result = await bookingService.createBooking(input, {
    userId: access.userId,
  });

  if (!result.ok) {
    if (result.reason === "INVALID_INPUT") {
      sendError(res, 400, "VALIDATION_ERROR", result.message);
      return;
    }

    if (result.reason === "TRAIN_NOT_FOUND") {
      sendError(res, 404, "NOT_FOUND", result.message);
      return;
    }

    sendError(res, 409, "QUANTITY_EXCEEDS_AVAILABILITY", result.message);
    return;
  }

  // Booking saved only. No checkout, no seat hold, no reference.
  res.status(201).send({ booking: result.booking });
};

const getBooking = async (req: Request, res: Response) => {
  const access = readSessionUser(res);
  if (!access) {
    sendError(res, 401, "UNAUTHENTICATED", "Authentication required.");
    return;
  }

  const bookingId = req.params.bookingId;
  if (typeof bookingId !== "string" || bookingId.length === 0) {
    sendError(res, 400, "INVALID_REQUEST", "bookingId is required.");
    return;
  }

  const booking = await bookingService.getBookingForUser(bookingId, access);
  if (!booking) {
    sendError(res, 404, "NOT_FOUND", "Booking was not found.");
    return;
  }

  res.send(booking);
};


export default {
  getAllBookings,
  createBooking,
  getBooking,
};
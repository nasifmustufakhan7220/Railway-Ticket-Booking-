import type { Request, Response } from "express";

import { sendError } from "../../lib/http-error.ts";
import bookingService from "./booking.service.ts";

type SessionUser = {
  id?: unknown;
  email?: unknown;
  name?: unknown;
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
  if (!Array.isArray(passengerNames) || !passengerNames.every((name) => typeof name === "string")) {
    return null;
  }

  return { trainId, quantity, passengerNames };
}

const getAllBookings = async (req: Request, res: Response) => {
  const booking = await bookingService.loadAllBookings();
  res.send({ data: booking });
};

const createBooking = async (req: Request, res: Response) => {
  const idempotencyKey = readIdempotencyKey(req);
  if (!idempotencyKey) {
    sendError(
      res,
      400,
      "VALIDATION_ERROR",
      "Idempotency-Key header is required.",
    );
    return;
  }

  const session = res.locals.session as { user?: SessionUser } | undefined;
  const userId = typeof session?.user?.id === "string" ? session.user.id : null;

  if (!userId) {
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

  const result = await bookingService.createBooking(input, { userId });

  if (!result.ok) {
    if (result.reason === "INVALID_INPUT") {
      sendError(res, 400, "VALIDATION_ERROR", result.message);
      return;
    }

    if (result.reason === "TRAIN_NOT_FOUND") {
      sendError(res, 404, "NOT_FOUND", result.message);
      return;
    }

    if (result.reason === "QUANTITY_EXCEEDS_AVAILABILITY") {
      sendError(res, 409, "QUANTITY_EXCEEDS_AVAILABILITY", result.message);
      return;
    }

    sendError(res, 502, "UPSTREAM_UNAVAILABLE", result.message);
    return;
  }

  // 201 = booking created (PENDING_PAYMENT) and checkout started.
  res.status(201).send({
    booking: result.booking,
    checkout: result.checkout,
  });
};

export default {
  getAllBookings,
  createBooking,
};

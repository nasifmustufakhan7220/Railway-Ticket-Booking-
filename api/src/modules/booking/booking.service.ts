import { randomUUID } from "node:crypto";
import { ObjectId } from "mongodb";

import { bookingCollection, type Booking } from "./booking.model.ts";
import { trainCollection, type Train } from "../train/train.model.ts";

export type CreateBookingInput = {
  trainId: string;
  quantity: number;
  passengerNames: string[];
};

export type CreateBookingResult =
  | { ok: true; booking: Booking }
  | {
      ok: false;
      reason:
        | "INVALID_INPUT"
        | "TRAIN_NOT_FOUND"
        | "QUANTITY_EXCEEDS_AVAILABILITY";
      message: string;
    };

export type BookingAccess = {
  userId: string;
  role: "PASSENGER" | "OPERATOR" | "ADMIN";
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateInput(input: CreateBookingInput): string | null {
  if (!ObjectId.isValid(input.trainId)) {
    return "trainId must be a valid id.";
  }

  if (
    !Number.isInteger(input.quantity) ||
    input.quantity < 1 ||
    input.quantity > 100
  ) {
    return "quantity must be an integer between 1 and 100.";
  }

  if (!Array.isArray(input.passengerNames)) {
    return "passengerNames must be an array.";
  }

  if (input.passengerNames.length !== input.quantity) {
    return "Passenger name count must equal ticket quantity.";
  }

  if (input.passengerNames.some((name) => !isNonEmptyString(name))) {
    return "Each passenger name must be a non-empty string.";
  }

  return null;
}

function remainingSeats(train: Train): number {
  return Math.max(0, train.capacity - train.confirmedCount);
}

function buildProviderTransactionId(): string {
  // Server-generated opaque tran_id. Saved on the booking at submission and
  // reused later as the SSLCommerz tran_id so callbacks can correlate.
  return `txn_${randomUUID()}`;
}

const loadAllBookings = async (): Promise<Booking[]> => {
  return bookingCollection.find().toArray();
};

const findBookingById = async (bookingId: string): Promise<Booking | null> => {
  if (!ObjectId.isValid(bookingId)) {
    return null;
  }

  return bookingCollection.findOne({ _id: bookingId });
};

/**
 * Returns a booking only when the caller may read it.
 * Passengers may read only their own booking; staff may read any.
 * A passenger asking for another user's booking gets null (mapped to 404).
 */
const getBookingForUser = async (
  bookingId: string,
  access: BookingAccess,
): Promise<Booking | null> => {
  const booking = await findBookingById(bookingId);
  if (!booking) {
    return null;
  }

  if (access.role === "PASSENGER" && booking.userId !== access.userId) {
    return null;
  }

  return booking;
};

/**
 * Saves a PENDING_PAYMENT booking. No seat is held, no capacity is
 * decremented, no booking reference is assigned, and no payment record is
 * created. Payment/checkout starts later from the payment module.
 */
const createBooking = async (
  input: CreateBookingInput,
  user: { userId: string },
): Promise<CreateBookingResult> => {
  const validationError = validateInput(input);
  if (validationError) {
    return { ok: false, reason: "INVALID_INPUT", message: validationError };
  }

  const train = await trainCollection.findOne({
    _id: new ObjectId(input.trainId),
    status: "ACCEPTED",
  });

  if (!train) {
    return {
      ok: false,
      reason: "TRAIN_NOT_FOUND",
      message: "Train was not found or is not available for booking.",
    };
  }

  if (input.quantity > remainingSeats(train)) {
    return {
      ok: false,
      reason: "QUANTITY_EXCEEDS_AVAILABILITY",
      message: "Requested quantity exceeds currently displayed remaining seats.",
    };
  }

  const now = new Date().toISOString();

  const booking: Booking = {
    _id: new ObjectId().toHexString(),
    userId: user.userId,
    trainId: input.trainId,
    providerTransactionId: buildProviderTransactionId(),
    status: "PENDING_PAYMENT",
    quantity: input.quantity,
    tickets: input.passengerNames.map((name) => ({
      passengerName: name.trim(),
    })),
    totalPaid: null,
    bookingReference: null,
    paymentSucceededAt: null,
    confirmedAt: null,
    refundNotice: null,
    createdAt: now,
    updatedAt: now,
  };

  await bookingCollection.insertOne(booking);

  return { ok: true, booking };
};

export default {
  loadAllBookings,
  getBookingForUser,
  createBooking,
};
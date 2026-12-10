import { randomUUID } from "node:crypto";
import { ObjectId } from "mongodb";
import SSLCommerzPayment from "sslcommerz-lts";

import { bookingCollection, type Booking } from "./booking.model.ts";
import { trainCollection, type Train } from "../train/train.model.ts";

export type CreateBookingInput = {
  trainId: string;
  quantity: number;
  passengerNames: string[];
};

export type BookingUser = {
  userId: string;
};

export type CreateBookingResult =
  | { ok: true; booking: Booking; checkout: CheckoutInfo }
  | {
      ok: false;
      reason:
        | "INVALID_INPUT"
        | "TRAIN_NOT_FOUND"
        | "QUANTITY_EXCEEDS_AVAILABILITY"
        | "CHECKOUT_FAILED";
      message: string;
    };

export type CheckoutInfo = {
  provider: "SSLCOMMERZ";
  providerTransactionId: string;
  redirectUrl: string;
  amount: {
    amountMinor: number;
    currency: "BDT";
  };
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateInput(input: CreateBookingInput): string | null {
  if (!ObjectId.isValid(input.trainId)) {
    return "trainId must be a valid id.";
  }

  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 100) {
    return "quantity must be an integer between 1 and 100.";
  }

  if (!Array.isArray(input.passengerNames)) {
    return "passengerNames must be an array.";
  }

  if (input.passengerNames.length !== input.quantity) {
    return "Passenger name count must equal ticket quantity.";
  }

  const hasInvalidName = input.passengerNames.some((name) => !isNonEmptyString(name));
  if (hasInvalidName) {
    return "Each passenger name must be a non-empty string.";
  }

  return null;
}

function remainingSeats(train: Train): number {
  return Math.max(0, train.capacity - train.confirmedCount);
}

function buildProviderTransactionId(): string {
  // Server-generated opaque transaction id (tran_id). It is used to
  // correlate the booking with SSLCommerz and is stored as
  // providerTransactionId. It is not a payment-success record.
  return `txn_${randomUUID()}`;
}

async function startSslCommerzCheckout(params: {
  providerTransactionId: string;
  amountMinor: number;
  quantity: number;
  trainName: string;
  customerName: string;
  customerEmail: string;
}): Promise<string | null> {
  const storeId = process.env.SSLCOMMERCE_STORE_ID;
  const storePassword = process.env.SSLCOMMERCE_STORE_PASS;
  const isLive = process.env.SSLCOMMERCE_STORE_IS_LIVE === "true";

  if (!storeId || !storePassword) {
    return null;
  }

  const sslcz = new SSLCommerzPayment(storeId, storePassword, isLive);

  // SSLCommerz expects amount as a decimal value. The project stores money in
  // BDT minor units (paisa), so we convert back to BDT for the gateway.
  const totalAmountBdt = (params.amountMinor / 100).toFixed(2);

  const data = {
    total_amount: Number(totalAmountBdt),
    currency: "BDT",
    tran_id: params.providerTransactionId,
    success_url: process.env.SSLCOMMERZ_SUCCESS_URL ?? "http://localhost:5000/api/v1/payments/sslcommerz/callback",
    fail_url: process.env.SSLCOMMERZ_FAIL_URL ?? "http://localhost:5000/api/v1/payments/sslcommerz/callback",
    cancel_url: process.env.SSLCOMMERZ_CANCEL_URL ?? "http://localhost:5000/api/v1/payments/sslcommerz/callback",
    ipn_url: process.env.SSLCOMMERZ_IPN_URL ?? "http://localhost:5000/api/v1/payments/sslcommerz/ipn",
    shipping_method: "NO",
    product_name: `Train ticket - ${params.trainName}`,
    product_category: "Ticket",
    product_profile: "general",
    cus_name: params.customerName,
    cus_email: params.customerEmail,
    cus_add1: "Bangladesh",
    cus_city: "Dhaka",
    cus_state: "Dhaka",
    cus_postcode: "1000",
    cus_country: "Bangladesh",
    cus_phone: "01700000000",
    ship_name: params.customerName,
    ship_add1: "Bangladesh",
    ship_city: "Dhaka",
    ship_state: "Dhaka",
    ship_postcode: 1000,
    ship_country: "Bangladesh",
    num_of_item: params.quantity,
  };

  const apiResponse = await sslcz.init(data);
  const gatewayPageURL = apiResponse?.GatewayPageURL;

  return typeof gatewayPageURL === "string" && gatewayPageURL.length > 0
    ? gatewayPageURL
    : null;
}

const loadAllBookings = async (): Promise<Booking[]> => {
  return bookingCollection.find().toArray();
};

/**
 * Creates a PENDING_PAYMENT booking and starts SSLCommerz hosted checkout.
 *
 * Approved rules followed:
 * - Passenger/user identity comes from the verified session (caller passes it).
 * - No seat is held, no capacity is decremented, no booking reference is assigned.
 * - Quantity is checked against current remaining seats before submission is accepted.
 * - Only ACCEPTED trains can be booked.
 * - providerTransactionId is server-generated.
 */
const createBooking = async (
  input: CreateBookingInput,
  user: BookingUser,
): Promise<CreateBookingResult> => {
  const validationError = validateInput(input);
  if (validationError) {
    return { ok: false, reason: "INVALID_INPUT", message: validationError };
  }

  const trainObjectId = new ObjectId(input.trainId);
  const train = await trainCollection.findOne({
    _id: trainObjectId,
    status: "ACCEPTED",
  });

  if (!train) {
    return {
      ok: false,
      reason: "TRAIN_NOT_FOUND",
      message: "Train was not found or is not available for booking.",
    };
  }

  const seatsLeft = remainingSeats(train);
  if (input.quantity > seatsLeft) {
    return {
      ok: false,
      reason: "QUANTITY_EXCEEDS_AVAILABILITY",
      message: "Requested quantity exceeds currently displayed remaining seats.",
    };
  }

  const now = new Date().toISOString();
  const providerTransactionId = buildProviderTransactionId();

  // Amount is stored in BDT minor units (paisa), as per API contract Money shape.
  const amountMinor = Math.round(train.fare * input.quantity * 100);

  const booking: Booking = {
    _id: new ObjectId().toHexString(),
    userId: user.userId,
    trainId: input.trainId,
    providerTransactionId,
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

  const redirectUrl = await startSslCommerzCheckout({
    providerTransactionId,
    amountMinor,
    quantity: input.quantity,
    trainName: train.trainName,
    customerName: input.passengerNames[0].trim(),
    customerEmail: "customer@example.com",
  });

  if (!redirectUrl) {
    return {
      ok: false,
      reason: "CHECKOUT_FAILED",
      message: "Could not start SSLCommerz checkout.",
    };
  }

  await bookingCollection.insertOne(booking);

  return {
    ok: true,
    booking,
    checkout: {
      provider: "SSLCOMMERZ",
      providerTransactionId,
      redirectUrl,
      amount: {
        amountMinor,
        currency: "BDT",
      },
    },
  };
};

export default {
  loadAllBookings,
  createBooking,
};

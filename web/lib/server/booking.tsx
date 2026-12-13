"use server"

import { getApiUrl, getCookieHeader } from "./api"

export type BookingStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "PAID_UNCONFIRMED"

export type BookingRecord = {
  _id: string
  userId: string
  trainId: string
  providerTransactionId: string
  status: BookingStatus
  quantity: number
  tickets: { passengerName: string }[]
  totalPaid?: { amountMinor: number; currency: "BDT" } | null
  bookingReference?: string | null
  createdAt: string
  updatedAt: string
}

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; message: string }



function readErrorMessage(
  payload: unknown,
  fallback: string
): string {
  const message = (payload as { error?: { message?: unknown } } | null)?.error
    ?.message
  return typeof message === "string" ? message : fallback
}

export const booking = async (docs: unknown) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.API_URL;
  if (!baseUrl) {
    throw new Error("API base URL is not configured.");
  }

  const response = await fetch(`${baseUrl}/api/v1/payment/init`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(docs),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.error ?? data?.message ?? `Payment init failed (${response.status})`,
    );
  }

  return data;
};


export async function getBooking(
  bookingId: string
): Promise<BookingRecord | null> {
  const cookie = await getCookieHeader()

  const response = await fetch(
    getApiUrl(`/api/v1/booking/${encodeURIComponent(bookingId)}`),
    {
      headers: { cookie },
      cache: "no-store",
    }
  )

  // 401/404 are treated as "not readable" so the page can render notFound().
  if (!response.ok) {
    return null
  }

  const payload = (await response.json().catch(() => null)) as
    | BookingRecord
    | null

  return payload?._id ? payload : null
}

export const createBooking = async (docs: {
  trainId: string
  quantity: number
  passengerNames: string[]
  idempotencyKey: string
}): Promise<Result<BookingRecord>> => {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.API_URL;
  if (!baseUrl) {
    throw new Error("API base URL is not configured.");
  }

  const cookie = await getCookieHeader();

   const response = await fetch(getApiUrl("/api/v1/booking/createBooking"), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie,
      "Idempotency-Key": docs.idempotencyKey,
    },
    body: JSON.stringify({
      trainId: docs.trainId,
      quantity: docs.quantity,
      passengerNames: docs.passengerNames,
    }),
    cache: "no-store",
  });

  const payload = (await response.json().catch(() => null)) as {
    booking?: BookingRecord
  } | null

  if (!response.ok) {
    return {
      ok: false,
      message: readErrorMessage(
        payload,
        `Could not create the booking (${response.status}).`
      ),
    }
  }

  if (!payload?.booking?._id) {
    return { ok: false, message: "Booking response was invalid." }
  }

  return { ok: true, data: payload.booking }
}
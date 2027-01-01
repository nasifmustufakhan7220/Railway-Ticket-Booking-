"use server"
import { getApiUrl, getCookieHeader } from "./api"

export const createBooking = async (input: unknown, idempotencyKey: string) => {
  const cookie = await getCookieHeader()
  if (!cookie) throw new Error("User not authenticated.")

  const resposnse = await fetch(getApiUrl("/api/v1/booking/createBooking"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "idempotency-key": idempotencyKey,
      cookie,
    },
    body: JSON.stringify(input),
  })

  const payload = await resposnse.json().catch(() => null)
  if (!resposnse.ok) {
    return {
      ok: false as const,
      message: payload?.error?.message ?? "Booking failed.",
    }
  }

  return { ok: true as const, data: payload.data }
}

export const getBookingById = async (bookingId: string) => {
  const cookie = await getCookieHeader()
  const response = await fetch(getApiUrl(`/api/v1/booking/${bookingId}`), {
    headers: {
      cookie,
    },
  })
  if (!response.ok) {
    // 👈
    return { ok: false as const }
  }
  const payload = await response.json().catch(() => null)
  if (!payload?.booking) {
    return { ok: false as const }
  }
  return { ok: true as const, data: payload }
}

export const getBookingWithAmount = async (bookingId: string) => {
  const cookie = await getCookieHeader()
  const response = await fetch(
    getApiUrl(`/api/v1/booking/${bookingId}/amount`),
    {
      headers: {
        cookie,
      },
    }
  )

   if (!response.ok) {
    return { ok: false as const }
  }
  const payload = await response.json().catch(() => null)
  if (!payload?.train) {
    return { ok: false as const }
  }
  return { ok: true as const, data: payload } 
}

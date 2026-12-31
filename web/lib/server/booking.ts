"use server"
import { getApiUrl, getCookieHeader } from "./api"

export const createBooking = async (input: unknown) => {
  const cookie = await getCookieHeader()
  if (!cookie) throw new Error("User not authenticated.")

  const resposnse = await fetch(getApiUrl("/api/v1/booking/createBooking"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "idempotency-key": crypto.randomUUID(),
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

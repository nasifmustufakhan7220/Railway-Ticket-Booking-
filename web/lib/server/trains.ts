import { getApiUrl, getCookieHeader } from "@/lib/server/api"

export type CreateTrainInput = {
  trainName: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  fare: number
}

export type CreateTrainResult =
  | { ok: true }
  | { ok: false; message: string }

/**
 * Creates a train through the API. The API derives the operator from the
 * forwarded session cookie, so no caller identity is sent in the body.
 */
export async function createTrain(
  input: CreateTrainInput
): Promise<CreateTrainResult> {
  const cookie = await getCookieHeader()

  const response = await fetch(getApiUrl("/api/v1/trains"), {
    method: "POST",
    headers: { "content-type": "application/json", cookie },
    body: JSON.stringify(input),
    cache: "no-store",
  })

  const payload = (await response.json().catch(() => null)) as {
    error?: { message?: unknown }
  } | null

  if (!response.ok) {
    return {
      ok: false,
      message:
        typeof payload?.error?.message === "string"
          ? payload.error.message
          : `Could not create the train (${response.status}).`,
    }
  }

  return { ok: true }
}

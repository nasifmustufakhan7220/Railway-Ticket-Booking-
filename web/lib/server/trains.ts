import { getApiUrl, getCookieHeader } from "@/lib/server/api"

export type TrainStatus = "PENDING" | "ACCEPTED"

export type DashboardTrain = {
  _id: string
  trainName: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  timezone: string
  fare: number
  capacity: number
  confirmedCount: number
  operatorId: string
  operatorName: string
  operatorEmail: string
  status: TrainStatus
  createdAt: string
  updatedAt: string
}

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

export type AcceptTrainResult =
  | { ok: true }
  | { ok: false; message: string }

/**
 * Loads every train through the API. The API returns pending and accepted
 * trains; each dashboard page decides which ones to display.
 */
export async function listTrains(): Promise<DashboardTrain[]> {
  const cookie = await getCookieHeader()

  const response = await fetch(getApiUrl("/api/v1/trains"), {
    headers: { cookie },
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Failed to load trains (${response.status}).`)
  }

  const payload = (await response.json()) as { data?: unknown }

  if (!Array.isArray(payload.data)) {
    return []
  }

  return payload.data as DashboardTrain[]
}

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

/**
 * Accepts a pending train through the API. The API decides the Admin role
 * from the forwarded session cookie, so the UI cannot claim it.
 */
export async function acceptTrain(trainId: string): Promise<AcceptTrainResult> {
  const cookie = await getCookieHeader()

  const response = await fetch(
    getApiUrl(`/api/v1/trains/${encodeURIComponent(trainId)}/accept`),
    {
      method: "PATCH",
      headers: { cookie },
      cache: "no-store",
    }
  )

  const payload = (await response.json().catch(() => null)) as {
    error?: { message?: unknown }
  } | null

  if (!response.ok) {
    return {
      ok: false,
      message:
        typeof payload?.error?.message === "string"
          ? payload.error.message
          : `Could not accept the train (${response.status}).`,
    }
  }

  return { ok: true }
}

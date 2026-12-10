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
 * Loads every train through the API for dashboard management views.
 * The API returns pending and accepted trains only for authorized staff.
 */
export async function listTrains(): Promise<DashboardTrain[]> {
  const cookie = await getCookieHeader()

  const response = await fetch(getApiUrl("/api/v1/trains?view=manage"), {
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

export async function getTrainByID(trainId: string): Promise<DashboardTrain | null> {
  const response = await fetch(getApiUrl(`/api/v1/trains/single/${trainId}`), {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Failed to load train (${response.status}).`)
  }

  const payload = (await response.json()) as { data?: unknown }

  if (!payload.data || typeof payload.data !== "object") {
    return null
  }

  return payload.data as DashboardTrain
}

export type PublicTrainSearchInput = {
  from?: string
  to?: string
  date?: string
  passengerCount?: string
}

/**
 * Loads public trains for the Find trains page.
 * With no search params, the API returns all ACCEPTED trains.
 * With search params, the API returns matching ACCEPTED trains only.
 * When passengers is provided, only trains with enough remaining seats are returned.
 */
export async function listPublicTrains(
  input: PublicTrainSearchInput = {}
): Promise<DashboardTrain[]> {
  const params = new URLSearchParams()

  if (input.from?.trim()) params.set("from", input.from.trim())
  if (input.to?.trim()) params.set("to", input.to.trim())
  if (input.date?.trim()) params.set("date", input.date.trim())
  if (input.passengerCount?.trim()) params.set("passengerCount", input.passengerCount.trim())

  const query = params.toString()
  const path = query ? `/api/v1/trains?${query}` : "/api/v1/trains"

  const response = await fetch(getApiUrl(path), {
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

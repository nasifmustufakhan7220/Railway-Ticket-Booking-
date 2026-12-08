"use server"

import { revalidatePath } from "next/cache"

import { getSessionUser } from "@/lib/server/session"
import { createTrain } from "@/lib/server/trains"

export type CreateTrainState = {
  status: "idle" | "success" | "error"
  message: string
}

function readField(formData: FormData, key: string) {
  const value = formData.get(key)

  return typeof value === "string" ? value.trim() : ""
}

export async function createTrainAction(
  _prevState: CreateTrainState,
  formData: FormData
): Promise<CreateTrainState> {
  const sessionUser = await getSessionUser()

  // Frontend-side authorization. The API checks the session again, so a
  // crafted request cannot bypass this.
  if (!sessionUser) {
    return { status: "error", message: "Please sign in to create a train." }
  }

  if (sessionUser.role !== "OPERATOR") {
    return { status: "error", message: "Only Operators can create trains." }
  }

  const trainName = readField(formData, "trainName")
  const origin = readField(formData, "origin")
  const destination = readField(formData, "destination")
  const departureTime = readField(formData, "departureTime")
  const arrivalTime = readField(formData, "arrivalTime")
  const fareValue = readField(formData, "fare")

  if (
    !trainName ||
    !origin ||
    !destination ||
    !departureTime ||
    !arrivalTime ||
    !fareValue
  ) {
    return {
      status: "error",
      message: "Please fill in every field before creating the train.",
    }
  }

  const fare = Number(fareValue)

  if (!Number.isFinite(fare) || fare < 0) {
    return { status: "error", message: "Fare must be a non-negative number." }
  }

  let result

  try {
    result = await createTrain({
      trainName,
      origin,
      destination,
      departureTime,
      arrivalTime,
      fare,
    })
  } catch {
    return {
      status: "error",
      message: "Unable to reach the API server. Please try again.",
    }
  }

  if (!result.ok) {
    return { status: "error", message: result.message }
  }

  revalidatePath("/dashboard/trains")

  return {
    status: "success",
    message: `“${trainName}” was saved and is pending review.`,
  }
}

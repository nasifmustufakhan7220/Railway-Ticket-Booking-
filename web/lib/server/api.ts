import { cookies } from "next/headers"

export function getApiUrl(path: string) {
  const baseUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL

  if (!baseUrl) {
    throw new Error("API_URL is not configured.")
  }

  return `${baseUrl.replace(/\/$/, "")}${path}`
}

/**
 * Reads the incoming request cookies so they can be forwarded to the API.
 * The API is the only place that verifies sessions and roles.
 */
export async function getCookieHeader() {
  const cookieStore = await cookies()
  console.log("cookieStore", cookieStore.toString())

  return cookieStore.toString()
}

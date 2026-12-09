"use server"
import { isRole, type Role } from "@/lib/roles"
import { getApiUrl, getCookieHeader } from "@/lib/server/api"

export type SessionUser = {
  id: string
  name: string
  email: string
  role: Role
}

/**
 * Asks the API who the current browser session belongs to.
 * Returns null when there is no valid session or the API is unreachable.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  const cookie = await getCookieHeader()

  if (!cookie) {
    return null
  }

  let response: Response

  try {
    response = await fetch(getApiUrl("/api/auth/get-session"), {
      headers: { cookie },
      cache: "no-store",
    })
  } catch {
    return null
  }

  if (!response.ok) {
    return null
  }

  const payload = (await response.json()) as {
    user?: {
      id?: unknown
      name?: unknown
      email?: unknown
      role?: unknown
    }
  } | null

  const user = payload?.user

  if (
    !user ||
    typeof user.id !== "string" ||
    typeof user.email !== "string" ||
    !isRole(user.role)
  ) {
    return null
  }

  return {
    id: user.id,
    name:
      typeof user.name === "string" && user.name.trim()
        ? user.name
        : user.email,
    email: user.email,
    role: user.role,
  }
}

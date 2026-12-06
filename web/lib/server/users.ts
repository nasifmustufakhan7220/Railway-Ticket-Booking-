import type { Role } from "@/lib/roles"
import { getApiUrl, getCookieHeader } from "@/lib/server/api"

export type DashboardUser = {
  id: string
  name: string
  email: string
  role: Role
}

export async function listUsers(): Promise<DashboardUser[]> {
  const cookie = await getCookieHeader()
  console.log("cookie", cookie)
  const response = await fetch(getApiUrl("/api/v1/admin/users"), {
    headers: { cookie },
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Failed to load users (${response.status}).`)
  }

  const payload = (await response.json()) as { data?: DashboardUser[] }

  return Array.isArray(payload.data) ? payload.data : []
}

export async function setUserRole(userId: string, role: Role) {
  const cookie = await getCookieHeader()
  const response = await fetch(
    getApiUrl(`/api/v1/admin/users/${encodeURIComponent(userId)}/role`),
    {
      method: "PATCH",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({ role }),
      cache: "no-store",
    }
  )

  return response.ok
}

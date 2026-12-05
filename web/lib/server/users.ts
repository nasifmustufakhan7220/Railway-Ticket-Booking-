import type { Role } from "@/lib/roles"

export type DashboardUser = {
  id: string
  name: string
  email: string
  role: Role
}

function getApiUrl(path: string) {
  const baseUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL

  if (!baseUrl) {
    throw new Error("API_URL is not configured.")
  }

  return `${baseUrl.replace(/\/$/, "")}${path}`
}

export async function listUsers(): Promise<DashboardUser[]> {
  const response = await fetch(getApiUrl("/api/v1/admin/users"), {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Failed to load users (${response.status}).`)
  }

  const payload = (await response.json()) as { data?: DashboardUser[] }

  return Array.isArray(payload.data) ? payload.data : []
}

export async function setUserRole(userId: string, role: Role) {
  const response = await fetch(
    getApiUrl(`/api/v1/admin/users/${encodeURIComponent(userId)}/role`),
    {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ role }),
      cache: "no-store",
    }
  )

  return response.ok
}

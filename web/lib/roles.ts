export const ROLES = ["PASSENGER", "OPERATOR", "ADMIN"] as const

export type Role = (typeof ROLES)[number]

export const ROLE_LABELS: Record<Role, string> = {
  PASSENGER: "Passenger",
  OPERATOR: "Operator",
  ADMIN: "Admin",
}

export function isRole(value: unknown): value is Role {
  return (
    typeof value === "string" && (ROLES as readonly string[]).includes(value)
  )
}

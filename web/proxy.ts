import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

/**
 * A dashboard route and the roles allowed to open it.
 * Keep this list in sync with the links in
 * `components/dashboard/dashboard-nav.tsx`.
 */
type DashboardRule = {
  pattern: RegExp
  roles: readonly string[]
}

const DASHBOARD_RULES: DashboardRule[] = [
  {
    pattern: /^\/dashboard$/,
    roles: ["PASSENGER", "OPERATOR", "ADMIN"],
  },
  {
    pattern: /^\/dashboard\/users(?:\/|$)/,
    roles: ["OPERATOR", "ADMIN"],
  },
  {
    // Only Operators can open the create-train form.
    pattern: /^\/dashboard\/trains\/create(?:\/|$)/,
    roles: ["OPERATOR"],
  },
  {
    pattern: /^\/dashboard\/trains(?:\/|$)/,
    roles: ["OPERATOR", "ADMIN"],
  },
  {
    pattern: /^\/dashboard\/bookings(?:\/|$)/,
    roles: ["OPERATOR", "ADMIN"],
  },
  {
    pattern: /^\/dashboard\/my-bookings(?:\/|$)/,
    roles: ["PASSENGER"],
  },
]

/**
 * Ask the API who owns the incoming cookie.
 * The API is the only place that verifies sessions and roles, so the proxy
 * never trusts the cookie directly — it forwards it and reads the role the
 * API returns from MongoDB.
 */
async function getSessionRole(cookie: string | null): Promise<string | null> {
  if (!cookie) {
    return null
  }

  const baseUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL

  if (!baseUrl) {
    return null
  }

  try {
    const response = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/auth/get-session`,
      {
        headers: { cookie },
        cache: "no-store",
      }
    )

    if (!response.ok) {
      return null
    }

    const payload = (await response.json()) as {
      user?: { role?: unknown }
    } | null

    return typeof payload?.user?.role === "string" ? payload.user.role : null
  } catch {
    return null
  }
}

/**
 * Runs before a dashboard route is rendered.
 * - No valid session  -> /login
 * - Wrong role        -> /login
 * - Allowed role      -> continue to the page
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const rule = DASHBOARD_RULES.find((item) => item.pattern.test(pathname))

  if (!rule) {
    return NextResponse.next()
  }

  const role = await getSessionRole(request.headers.get("cookie"))

  if (!role || !rule.roles.includes(role)) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*"],
}

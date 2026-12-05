import type { Metadata } from "next"
import { ShieldAlert, Users } from "lucide-react"

import { RoleForm } from "@/components/dashboard/role-form"
import { UserAvatar } from "@/components/site/user-avatar"
import { listUsers, type DashboardUser } from "@/lib/server/users"

export const metadata: Metadata = {
  title: "Users & roles — Dashboard",
  description:
    "Review accounts and assign Passenger, Operator, or Admin roles.",
}

export default async function DashboardUsersPage() {
  let users: DashboardUser[] = []
  let loadError: string | null = null

  try {
    users = await listUsers()
  } catch {
    loadError =
      "We could not load users right now. Check that the API server is running, then refresh this page."
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          Users &amp; roles
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
          Manage account roles
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          Assign each account the Passenger, Operator, or Admin role. Changes
          are saved to the account immediately.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-rail-orange/25 bg-rail-orange/[0.07] px-4 py-3 text-sm leading-6 text-rail-ink/75">
        <ShieldAlert
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-rail-orange"
          strokeWidth={1.9}
        />
        <p>
          This page is open while the dashboard is being built. Admin-only
          access checks will be added in a future update.
        </p>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/25 bg-destructive/4 px-6 py-8 text-sm text-rail-ink/75"
        >
          {loadError}
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
          No user accounts found.
        </div>
      ) : (
        <section aria-labelledby="user-list-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="user-list-heading"
              className="font-display text-xl font-semibold text-rail-forest"
            >
              Accounts
            </h2>
            <p className="text-xs tracking-[0.04em] text-rail-ink/50 uppercase">
              {users.length} {users.length === 1 ? "account" : "accounts"}
            </p>
          </div>

          <ul className="mt-4 divide-y divide-rail-forest/10 overflow-hidden rounded-2xl border border-rail-forest/12 bg-white/60 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)]">
            {users.map((user) => (
              <li
                key={user.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <UserAvatar
                    user={user}
                    className="size-10 text-[0.6875rem]"
                  />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-rail-forest">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-rail-ink/60">
                      {user.email}
                    </p>
                  </div>
                </div>

                <RoleForm userId={user.id} role={user.role} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="flex items-center gap-2 text-xs text-rail-ink/50">
        <Users aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
        Roles are owned by the authentication server. This page only requests
        role changes.
      </p>
    </div>
  )
}

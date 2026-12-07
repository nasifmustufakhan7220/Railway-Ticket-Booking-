import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { getSessionUser } from "@/lib/server/session"

export const metadata: Metadata = {
  title: "My bookings — Dashboard",
}

export default async function DashboardMyBookingsPage() {
  const user = await getSessionUser()

  if (!user || user.role !== "PASSENGER") {
    redirect("/login")
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          My bookings
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest">
          Booking history
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          Your own booking history will be implemented here. This page is a
          placeholder.
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
        No booking records loaded yet.
      </div>
    </div>
  )
}

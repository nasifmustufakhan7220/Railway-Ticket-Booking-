import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { getSessionUser } from "@/lib/server/session"

export const metadata: Metadata = {
  title: "Bookings — Dashboard",
}

export default async function DashboardBookingsPage() {
  const user = await getSessionUser()

  if (!user || (user.role !== "OPERATOR" && user.role !== "ADMIN")) {
    redirect("/login")
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          Bookings
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest">
          Booking administration
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          A read-only view of all bookings for staff will be implemented here.
          This page is a placeholder.
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-rail-forest/20 bg-white/40 px-6 py-10 text-sm text-rail-ink/60">
        No booking records loaded yet.
      </div>
    </div>
  )
}

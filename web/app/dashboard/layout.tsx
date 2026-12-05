import type { ReactNode } from "react"

import { DashboardNav } from "@/components/dashboard/dashboard-nav"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <div className="mx-auto w-full max-w-310 px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
              Dashboard
            </p>
            <p className="mt-2 font-display text-xl font-semibold tracking-[-0.01em] text-rail-forest">
              Railway operations
            </p>
            <p className="mt-2 text-sm leading-6 text-rail-ink/65">
              Manage users, trains, and bookings. Access controls will be
              enforced here in a future update.
            </p>

            <DashboardNav />
          </aside>

          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </main>
  )
}

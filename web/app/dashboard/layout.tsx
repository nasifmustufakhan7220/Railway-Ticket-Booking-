import type { ReactNode } from "react"
import { redirect } from "next/navigation"

import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { getSessionUser } from "@/lib/server/session"

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const user = await getSessionUser()

  if (!user) {
    redirect("/login")
  }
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
              {user.role === "PASSENGER" ? "Your account" : "Railway operations"}
            </p>
            <p className="mt-2 text-sm leading-6 text-rail-ink/65">
              {user.role === "PASSENGER"
                ? "Your account area. More passenger features will appear here soon."
                : "Manage the areas available to your account."}
            </p>

            <DashboardNav role={user.role} />
          </aside>

          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </main>
  )
}

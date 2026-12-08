import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import {
  ArrowRight,
  Clock3,
  Ticket,
  TrainFront,
  Users,
  type LucideIcon,
} from "lucide-react"

import type { Role } from "@/lib/roles"
import { getSessionUser } from "@/lib/server/session"

export const metadata: Metadata = {
  title: "Dashboard – Bangladesh Railway",
  description: "Role-based account and operations overview.",
}

type ModuleCard = {
  href: string
  title: string
  description: string
  icon: LucideIcon
}

const modulesByRole: Record<Role, ModuleCard[]> = {
  PASSENGER: [
    {
      href: "/dashboard/my-bookings",
      title: "My bookings",
      description: "Review your booking history.",
      icon: Ticket,
    },
  ],
  OPERATOR: [
    {
      href: "/dashboard/users",
      title: "View users",
      description: "Review accounts and their roles.",
      icon: Users,
    },
    {
      href: "/dashboard/trains",
      title: "Manage trains",
      description: "Create trains and update schedules and fares.",
      icon: TrainFront,
    },
    {
      href: "/dashboard/trains/pending",
      title: "Pending trains",
      description: "Review trains waiting for admin approval.",
      icon: Clock3,
    },
    {
      href: "/dashboard/bookings",
      title: "Bookings",
      description: "View booking records across all passengers.",
      icon: Ticket,
    },
  ],
  ADMIN: [
    {
      href: "/dashboard/users",
      title: "Manage users",
      description: "Create accounts and change roles.",
      icon: Users,
    },
    {
      href: "/dashboard/trains",
      title: "All trains",
      description: "Create trains and update schedules and fares.",
      icon: TrainFront,
    },
    {
      href: "/dashboard/bookings",
      title: "All bookings",
      description: "View booking records across all passengers.",
      icon: Ticket,
    },
  ],
}

export default async function DashboardPage() {
  const user = await getSessionUser()

  if (!user) {
    redirect("/login")
  }

  const modules = modulesByRole[user.role]
  const isPassenger = user.role === "PASSENGER"

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          Overview
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
          {isPassenger ? "Your travel overview" : "Railway operations"}
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          {isPassenger
            ? "Review your bookings. Use the Find trains link in the header to search for a journey."
            : user.role === "ADMIN"
              ? "Manage users, trains, and bookings from one place."
              : "Manage trains and review all bookings from one place."}
        </p>
      </div>

      <section aria-labelledby="modules-heading" className="space-y-4">
        <h2
          id="modules-heading"
          className="font-display text-xl font-semibold text-rail-forest"
        >
          {isPassenger ? "Your areas" : "Management areas"}
        </h2>

        <ul className="grid gap-3 sm:grid-cols-2">
          {modules.map((module) => {
            const Icon = module.icon

            return (
              <li key={module.href}>
                <Link
                  href={module.href}
                  className="group flex h-full flex-col rounded-2xl border border-rail-forest/12 bg-white/60 p-5 transition-colors hover:border-rail-forest/25 hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-rail-green/10 text-rail-green">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>

                  <span className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-display text-lg font-semibold text-rail-forest">
                      {module.title}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-rail-forest/40 transition-transform group-hover:translate-x-0.5 group-hover:text-rail-forest"
                      strokeWidth={1.9}
                    />
                  </span>

                  <span className="mt-1 text-sm leading-6 text-rail-ink/65">
                    {module.description}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}

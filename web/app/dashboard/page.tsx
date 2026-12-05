import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  ShieldAlert,
  Ticket,
  TrainFront,
  Users,
  type LucideIcon,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Dashboard — Bangladesh Railway",
  description: "Admin and operations overview.",
}

type ModuleCard = {
  href: string
  title: string
  description: string
  icon: LucideIcon
}

const modules: ModuleCard[] = [
  {
    href: "/dashboard/users",
    title: "Users & roles",
    description:
      "Review accounts and assign Passenger, Operator, or Admin roles.",
    icon: Users,
  },
  {
    href: "/dashboard/trains",
    title: "Trains",
    description: "Create trains and update schedules and fares.",
    icon: TrainFront,
  },
  {
    href: "/dashboard/bookings",
    title: "Bookings",
    description: "View booking records across all passengers.",
    icon: Ticket,
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          Overview
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
          Railway operations
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          Use this dashboard to manage accounts, trains, and bookings. Pick a
          section below or from the sidebar to get started.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-rail-orange/25 bg-rail-orange/[0.07] px-4 py-3 text-sm leading-6 text-rail-ink/75">
        <ShieldAlert
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-rail-orange"
          strokeWidth={1.9}
        />
        <p>
          Access controls are not enforced yet. Sign-in and role-based
          protection will be added in a future update.
        </p>
      </div>

      <section aria-labelledby="modules-heading" className="space-y-4">
        <h2
          id="modules-heading"
          className="font-display text-xl font-semibold text-rail-forest"
        >
          Management areas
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

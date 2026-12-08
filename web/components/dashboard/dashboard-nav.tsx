"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Clock3,
  LayoutDashboard,
  PlusSquare,
  Ticket,
  TrainFront,
  Users,
  type LucideIcon,
} from "lucide-react"

import type { Role } from "@/lib/roles"
import { cn } from "@/lib/utils"

type NavItem = {
  href: string
  label: string
  description: string
  icon: LucideIcon
}

const overview: NavItem = {
  href: "/dashboard",
  label: "Overview",
  description: "Account summary",
  icon: LayoutDashboard,
}

const linksByRole: Record<Role, NavItem[]> = {
  PASSENGER: [
    overview,
    {
      href: "/dashboard/my-bookings",
      label: "My bookings",
      description: "Your ticket history",
      icon: Ticket,
    },
  ],
  OPERATOR: [
    overview,
    {
      href: "/dashboard/users",
      label: "View users",
      description: "Accounts and roles",
      icon: Users,
    },
    {
      href: "/dashboard/trains",
      label: "Manage trains",
      description: "Schedules and fares",
      icon: TrainFront,
    },
    {
      href: "/dashboard/trains/pending",
      label: "Pending trains",
      description: "Awaiting admin approval",
      icon: Clock3,
    },
    {
      href: "/dashboard/trains/create",
      label: "Create train",
      description: "Add a new schedule",
      icon: PlusSquare,
    },
    {
      href: "/dashboard/bookings",
      label: "Bookings",
      description: "All booking records",
      icon: Ticket,
    },
  ],
  ADMIN: [
    overview,
    {
      href: "/dashboard/users",
      label: "Manage users",
      description: "Accounts and roles",
      icon: Users,
    },
    {
      href: "/dashboard/trains",
      label: "All trains",
      description: "Schedules and fares",
      icon: TrainFront,
    },
    {
      href: "/dashboard/bookings",
      label: "All bookings",
      description: "All booking records",
      icon: Ticket,
    },
  ],
}

function isActive(pathname: string, href: string) {
  if (href === "/dashboard" || href === "/dashboard/trains") {
    return pathname === href
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function DashboardNav({ role }: { role: Role }) {
  const pathname = usePathname()
  const items = linksByRole[role]

  return (
    <nav aria-label="Dashboard" className="mt-6">
      <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href)
          const Icon = item.icon

          return (
            <li key={`${item.href}-${item.label}`}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-start gap-3 rounded-xl border px-3 py-3 transition-colors",
                  active
                    ? "border-rail-forest/15 bg-rail-forest/6 text-rail-forest"
                    : "border-transparent text-rail-ink/75 hover:border-rail-forest/10 hover:bg-white/60 hover:text-rail-forest"
                )}
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={cn(
                    "mt-0.5 size-4.5 shrink-0",
                    active ? "text-rail-green" : "text-rail-forest/55"
                  )}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">
                    {item.label}
                  </span>
                  <span className="block text-xs text-rail-ink/55">
                    {item.description}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

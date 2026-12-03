import Link from "next/link"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

import { NAV_ITEMS, isActivePath } from "./navigation"
import { focusRing } from "./styles"

const MotionLink = motion.create(Link)

export function DesktopNav({
  pathname,
  reduceMotion,
}: {
  pathname: string
  reduceMotion: boolean | null
}) {
  return (
    <nav
      aria-label="Primary"
      className="hidden items-center justify-center gap-1 lg:flex"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActivePath(pathname, item.href)

        return (
          <MotionLink
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            whileHover={reduceMotion ? undefined : { y: -1 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "group relative inline-flex h-11 items-center px-3.5 font-ui text-[0.9375rem] font-medium tracking-[0.005em] transition-colors",
              active
                ? "text-rail-forest"
                : "text-rail-ink/75 hover:text-rail-forest",
              focusRing
            )}
          >
            <span className="relative">
              {item.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -bottom-2.25 left-0 h-1 w-full origin-left transition-transform duration-200 ease-out motion-reduce:transition-none",
                  active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )}
              >
                <span className="absolute inset-x-0 top-0 h-px bg-rail-green" />
                <span className="absolute inset-x-0 bottom-0 h-px bg-rail-green/70" />
              </span>
            </span>
          </MotionLink>
        )
      })}
    </nav>
  )
}

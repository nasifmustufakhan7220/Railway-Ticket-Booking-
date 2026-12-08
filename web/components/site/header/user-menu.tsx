"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

import { UserAvatar, getDisplayName, type SessionUser } from "../user-avatar"
import { focusRing } from "./styles"

export function UserMenu({
  user,
  signOutUser,
  isSigningOut,
}: {
  user: SessionUser
  signOutUser: () => void
  isSigningOut: boolean
}) {
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const displayName = getDisplayName(user)

  useEffect(() => {
    if (!open) {
      return
    }

    function onPointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    window.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  function handleSignOut() {
    setOpen(false)
    signOutUser()
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? "account-menu" : undefined}
        aria-label={`Account menu for ${displayName}`}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex h-11 items-center gap-2 rounded-md border border-rail-forest/15 bg-transparent py-0 pr-2 pl-1.5 text-rail-forest transition-colors hover:border-rail-forest/30 hover:bg-rail-forest/4",
          focusRing
        )}
      >
        <UserAvatar user={user} />
        <span className="hidden max-w-32 truncate font-ui text-[0.9375rem] font-medium xl:block">
          {displayName}
        </span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn(
            "size-4 transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="account-menu"
            key="account-menu"
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: EASE }}
            className="absolute top-[calc(100%+0.5rem)] right-0 z-50 w-64 origin-top-right overflow-hidden rounded-xl border border-rail-forest/15 bg-rail-cream shadow-[0_18px_40px_-20px_rgba(16,61,48,0.5)]"
          >
            <div className="flex items-center gap-3 border-b border-rail-forest/10 px-4 py-3.5">
              <UserAvatar user={user} className="size-10" />
              <div className="min-w-0">
                <p className="truncate font-ui text-sm font-semibold text-rail-forest">
                  {displayName}
                </p>
                <p className="truncate font-ui text-xs text-rail-ink/65">
                  {user.email}
                </p>
              </div>
            </div>

            <nav aria-label="Account" className="p-1.5">
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2.5 font-ui text-sm font-medium text-rail-ink/85 transition-colors hover:bg-rail-forest/4 hover:text-rail-forest",
                  focusRing
                )}
              >
                <LayoutDashboard
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4"
                />
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left font-ui text-sm font-medium text-rail-ink/85 transition-colors hover:bg-destructive/8 hover:text-destructive disabled:opacity-60",
                  focusRing
                )}
              >
                <LogOut
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4"
                />
                {isSigningOut ? "Signing out…" : "Sign out"}
              </button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

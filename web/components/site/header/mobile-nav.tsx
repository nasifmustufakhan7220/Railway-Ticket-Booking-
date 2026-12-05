import Link from "next/link"
import { LayoutDashboard, LogOut, Ticket } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { buttonVariants } from "@/components/ui/button"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

import { UserAvatar, getDisplayName, type SessionUser } from "../user-avatar"
import { NAV_ITEMS, isActivePath } from "./navigation"
import { bookButtonClass, focusRing, outlineButtonClass } from "./styles"

export function MobileNav({
  open,
  pathname,
  reduceMotion,
  user,
  isPending,
  isSigningOut,
  onSignOut,
  onNavigate,
}: {
  open: boolean
  pathname: string
  reduceMotion: boolean | null
  user: SessionUser | null
  isPending: boolean
  isSigningOut: boolean
  onSignOut: () => void
  onNavigate: () => void
}) {
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id="mobile-navigation"
          key="mobile-navigation"
          initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  height: { duration: 0.3, ease: EASE },
                  opacity: { duration: 0.18, ease: "easeOut" },
                }
          }
          className="overflow-hidden border-t border-rail-forest/15 lg:hidden"
        >
          <div className="mx-auto max-h-[calc(100svh-69px)] w-full max-w-310 overflow-y-auto overscroll-contain px-5 pt-2 pb-6 sm:px-8">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item, index) => {
                  const active = isActivePath(pathname, item.href)

                  return (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.22,
                              delay: 0.05 + index * 0.04,
                              ease: "easeOut",
                            }
                      }
                      className="border-b border-rail-forest/10 last:border-b-0"
                    >
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between py-3 font-ui text-base font-medium",
                          active ? "text-rail-forest" : "text-rail-ink/80",
                          focusRing
                        )}
                      >
                        {item.label}
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-rail-green"
                          />
                        ) : null}
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            <div className="mt-5 grid gap-2.5 sm:hidden">
              {isPending ? (
                <div
                  aria-hidden="true"
                  className="h-16 animate-pulse rounded-xl bg-rail-forest/6"
                />
              ) : user ? (
                <>
                  <div className="flex items-center gap-3 rounded-xl border border-rail-forest/12 px-3.5 py-3">
                    <UserAvatar user={user} className="size-10" />
                    <div className="min-w-0">
                      <p className="truncate font-ui text-sm font-semibold text-rail-forest">
                        {getDisplayName(user)}
                      </p>
                      <p className="truncate font-ui text-xs text-rail-ink/65">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/dashboard"
                    onClick={onNavigate}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      outlineButtonClass,
                      "w-full gap-2"
                    )}
                  >
                    <LayoutDashboard aria-hidden="true" strokeWidth={1.75} />
                    Dashboard
                  </Link>
                </>
              ) : null}

              <Link
                href="/book"
                onClick={onNavigate}
                className={cn(buttonVariants(), bookButtonClass, "w-full")}
              >
                <Ticket aria-hidden="true" strokeWidth={1.75} />
                Book Tickets
              </Link>

              {isPending ? null : user ? (
                <button
                  type="button"
                  onClick={() => {
                    onSignOut()
                    onNavigate()
                  }}
                  disabled={isSigningOut}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    outlineButtonClass,
                    "w-full gap-2 border-destructive/25 text-destructive hover:bg-destructive/[0.07] hover:text-destructive disabled:opacity-60"
                  )}
                >
                  <LogOut aria-hidden="true" strokeWidth={1.75} />
                  {isSigningOut ? "Signing out…" : "Sign out"}
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={onNavigate}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    outlineButtonClass,
                    "w-full"
                  )}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

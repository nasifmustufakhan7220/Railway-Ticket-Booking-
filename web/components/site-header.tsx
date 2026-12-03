"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Ticket, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const MotionLink = motion.create(Link)

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Train Routes", href: "/routes" },
  { label: "My Bookings", href: "/bookings" },
] as const

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rail-green"

const bookButtonClass =
  "h-11 gap-2 rounded-md bg-rail-green px-4 font-ui text-[0.9375rem] font-medium text-rail-cream transition-colors hover:bg-rail-forest focus-visible:border-rail-forest focus-visible:ring-2 focus-visible:ring-rail-forest focus-visible:ring-offset-2 focus-visible:ring-offset-rail-cream"

const outlineButtonClass =
  "h-11 rounded-md border-rail-forest/20 bg-transparent font-ui text-[0.9375rem] font-medium text-rail-forest transition-colors hover:bg-rail-forest/[0.04] hover:text-rail-forest focus-visible:border-rail-forest focus-visible:ring-2 focus-visible:ring-rail-forest focus-visible:ring-offset-2 focus-visible:ring-offset-rail-cream"

function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const desktop = window.matchMedia("(min-width: 1024px)")
    function onBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    desktop.addEventListener("change", onBreakpointChange)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      desktop.removeEventListener("change", onBreakpointChange)
    }
  }, [menuOpen])

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="sticky top-0 z-50 border-b border-rail-forest/15 bg-rail-cream"
    >
      <div className="mx-auto grid h-17 w-full max-w-310 grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:h-19.5 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className={cn(
            "group flex w-fit items-center gap-3 rounded-md",
            focusRing
          )}
        >
          <span className="relative grid size-10 shrink-0 place-items-center rounded-[8px] bg-rail-forest sm:size-10.5">
            <span
              aria-hidden="true"
              className="absolute inset-0.75 rounded-[5px] border border-rail-cream/20"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="relative size-5.5 text-rail-cream"
            >
              <path
                d="M8.2 20.5 11.2 4.5M15.8 20.5 12.8 4.5M6.5 20.5h11"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <path
                d="M9.6 16.9h4.8M10.25 12.9h3.5M10.9 8.9h2.2"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <span className="flex min-w-0 flex-col whitespace-nowrap">
            <span className="font-display text-[1.0625rem] leading-none font-semibold tracking-[-0.015em] text-rail-forest">
              Bangladesh Railway
            </span>
            <span
              lang="bn"
              className="mt-1.25 font-bengali text-[0.6875rem] leading-none text-rail-green/90"
            >
              বাংলাদেশ রেলওয়ে
            </span>
            <span className="sr-only"> home</span>
          </span>
        </Link>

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
                whileHover={prefersReducedMotion ? undefined : { y: -1 }}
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
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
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

        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
          <Link
            href="/login"
            className={cn(
              "hidden h-11 items-center rounded-md px-3.5 font-ui text-[0.9375rem] font-medium text-rail-ink/75 transition-colors hover:text-rail-forest sm:inline-flex",
              focusRing
            )}
          >
            Login
          </Link>

          <Link
            href="/book"
            className={cn(
              buttonVariants(),
              bookButtonClass,
              "hidden sm:inline-flex"
            )}
          >
            <Ticket aria-hidden="true" strokeWidth={1.75} />
            Book Tickets
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className={cn(
              "relative inline-flex size-11 items-center justify-center rounded-md border border-rail-forest/20 text-rail-forest transition-colors hover:border-rail-forest/35 hover:bg-rail-forest/4 lg:hidden",
              focusRing
            )}
          >
            <AnimatePresence initial={false} mode="wait">
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, rotate: -45 }
                  }
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotate: 45 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                  className="absolute"
                >
                  <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, rotate: 45 }
                  }
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotate: -45 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                  className="absolute"
                >
                  <Menu
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.75}
                  />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            transition={
              prefersReducedMotion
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
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: -4 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          prefersReducedMotion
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
                          onClick={() => setMenuOpen(false)}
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
                <Link
                  href="/book"
                  onClick={() => setMenuOpen(false)}
                  className={cn(buttonVariants(), bookButtonClass, "w-full")}
                >
                  <Ticket aria-hidden="true" strokeWidth={1.75} />
                  Book Tickets
                </Link>

                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    outlineButtonClass,
                    "w-full"
                  )}
                >
                  Login
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}

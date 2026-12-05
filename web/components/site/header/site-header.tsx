"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useStore } from "better-auth/react"
import { Menu, Ticket, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { useSignOut } from "@/components/site/use-sign-out"
import { buttonVariants } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

import { DesktopNav } from "./desktop-nav"
import { HeaderBrand } from "./header-brand"
import { MobileNav } from "./mobile-nav"
import { bookButtonClass, focusRing } from "./styles"
import { UserMenu } from "./user-menu"

export function SiteHeader() {
  const pathname = usePathname()
  const prefersReducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { data: session, isPending } = useStore(authClient.useSession)
  const { isSigningOut, signOut } = useSignOut()
  const user = session?.user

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
        <HeaderBrand />

        <DesktopNav pathname={pathname} reduceMotion={prefersReducedMotion} />

        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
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

          {isPending ? (
            <span
              aria-hidden="true"
              className="hidden h-11 w-24 animate-pulse rounded-md bg-rail-forest/6 sm:block"
            />
          ) : user ? (
            <div className="hidden sm:block">
              <UserMenu
                user={user}
                onSignOut={signOut}
                isSigningOut={isSigningOut}
              />
            </div>
          ) : (
            <Link
              href="/login"
              className={cn(
                "hidden h-11 items-center rounded-md px-3.5 font-ui text-[0.9375rem] font-medium text-rail-ink/75 transition-colors hover:text-rail-forest sm:inline-flex",
                focusRing
              )}
            >
              Login
            </Link>
          )}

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

      <MobileNav
        open={menuOpen}
        pathname={pathname}
        reduceMotion={prefersReducedMotion}
        user={user ?? null}
        isPending={isPending}
        isSigningOut={isSigningOut}
        onSignOut={signOut}
        onNavigate={() => setMenuOpen(false)}
      />
    </motion.header>
  )
}

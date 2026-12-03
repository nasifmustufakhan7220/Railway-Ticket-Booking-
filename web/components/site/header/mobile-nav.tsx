import Link from "next/link"
import { Ticket } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { buttonVariants } from "@/components/ui/button"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

import { NAV_ITEMS, isActivePath } from "./navigation"
import {
  bookButtonClass,
  focusRing,
  outlineButtonClass,
} from "./styles"

export function MobileNav({
  open,
  pathname,
  reduceMotion,
  onNavigate,
}: {
  open: boolean
  pathname: string
  reduceMotion: boolean | null
  onNavigate: () => void
}) {
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id="mobile-navigation"
          key="mobile-navigation"
          initial={
            reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
          }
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
                      initial={
                        reduceMotion ? false : { opacity: 0, y: -4 }
                      }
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
              <Link
                href="/book"
                onClick={onNavigate}
                className={cn(buttonVariants(), bookButtonClass, "w-full")}
              >
                <Ticket aria-hidden="true" strokeWidth={1.75} />
                Book Tickets
              </Link>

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
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

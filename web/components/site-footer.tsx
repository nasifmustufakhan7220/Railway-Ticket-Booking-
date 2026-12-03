"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rail-cream/80"

type FooterItem = {
  label: string
  href?: string
}

type FooterSection = {
  title: string
  items: FooterItem[]
}

const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "Quick Links",
    items: [
      { label: "Home", href: "/" },
      { label: "Train Routes", href: "/routes" },
      { label: "Search Trains", href: "/#hero-heading" },
      { label: "My Bookings", href: "/bookings" },
    ],
  },
  {
    title: "Passenger Support",
    items: [
      { label: "Help Center" },
      { label: "Frequently Asked Questions" },
      { label: "Booking Guide" },
      { label: "Contact Us" },
    ],
  },
  {
    title: "Important Information",
    items: [
      { label: "Terms and Conditions" },
      { label: "Privacy Policy" },
      { label: "Refund Policy" },
      { label: "Travel Guidelines" },
    ],
  },
]

function RailMark() {
  return (
    <span className="relative grid size-10 shrink-0 place-items-center rounded-[8px] bg-rail-green sm:size-10.5">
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
  )
}

function FooterItemLabel({ item }: { item: FooterItem }) {
  const className = cn(
    "inline-flex min-h-7 items-center font-ui text-[0.9375rem] leading-6 transition-colors duration-200 motion-reduce:transition-none",
    item.href
      ? "text-rail-cream/72 hover:text-rail-cream"
      : "text-rail-cream/64",
    focusRing,
    "rounded-sm"
  )

  if (item.href) {
    return (
      <Link href={item.href} className={className}>
        {item.label}
      </Link>
    )
  }

  return <span className={className}>{item.label}</span>
}

export function SiteFooter() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.footer
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="bg-rail-forest text-rail-cream"
    >
      <div className="mx-auto w-full max-w-310 px-5 py-12 sm:px-8 sm:py-16 lg:py-18">
        <div className="grid gap-10 border-b border-rail-cream/12 pb-10 sm:gap-12 sm:pb-12 lg:grid-cols-[minmax(0,1.15fr)_repeat(3,minmax(0,1fr))] lg:gap-10 lg:pb-14">
          <div className="max-w-sm">
            <Link
              href="/"
              className={cn(
                "inline-flex w-fit items-center gap-3 rounded-md",
                focusRing
              )}
            >
              <RailMark />
              <span className="flex min-w-0 flex-col whitespace-nowrap">
                <span className="font-display text-[1.0625rem] leading-none font-semibold tracking-[-0.015em] text-rail-cream">
                  BD Railway
                </span>
                <span
                  lang="bn"
                  className="mt-1.25 font-bengali text-[0.6875rem] leading-none text-rail-cream/72"
                >
                  বাংলাদেশ রেলওয়ে
                </span>
              </span>
            </Link>

            <p className="mt-4 max-w-72 font-ui text-[0.9375rem] leading-7 text-rail-cream/72">
              Making railway journeys easier, safer, and more accessible for
              everyone.
            </p>

            <div
              aria-hidden="true"
              className="mt-6 flex items-center gap-2.5 text-rail-cream/28"
            >
              <svg viewBox="0 0 72 12" fill="none" className="h-3 w-18">
                <path
                  d="M0 3h72M0 9h72"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <path
                  d="M8 1.5v9M24 1.5v9M40 1.5v9M56 1.5v9"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
              <span className="size-1.5 rounded-full bg-rail-orange/80" />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3 lg:gap-8">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-[0.9375rem] font-semibold tracking-[-0.01em] text-rail-cream">
                  {section.title}
                </h2>
                <ul className="mt-3.5 space-y-1.5">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <FooterItemLabel item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 font-ui text-[0.8125rem] leading-6 text-rail-cream/64 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>© 2026 BD Railway. All rights reserved.</p>
          <p className="text-rail-cream/72">
            <span className="text-rail-cream/64">A service of </span>
            <span className="font-display font-medium tracking-[-0.01em] text-rail-cream/88">
              Bangladesh Railway
            </span>
          </p>
        </div>
      </div>
    </motion.footer>
  )
}

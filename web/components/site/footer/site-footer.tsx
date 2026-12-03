"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"

import { RailMark } from "@/components/site/rail-mark"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

import { FOOTER_SECTIONS } from "./footer-content"
import { FooterSection } from "./footer-section"
import { focusRing } from "./styles"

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
              <RailMark tone="green" />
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
              <FooterSection key={section.title} section={section} />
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

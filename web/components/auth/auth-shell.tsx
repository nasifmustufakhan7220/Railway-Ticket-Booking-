"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

import { EASE } from "@/lib/motion"

import { AuthVisual } from "./auth-visual"

export function AuthShell({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <main
      id="main-content"
      className="bg-rail-cream font-ui text-rail-ink"
    >
      <div className="mx-auto grid w-full max-w-310 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:py-20 xl:gap-20">
        <section className="flex items-center justify-center lg:justify-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="w-full max-w-108"
          >
            {children}
          </motion.div>
        </section>

        <AuthVisual />
      </div>
    </main>
  )
}

export function AuthIntro({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <header>
      <div
        aria-hidden="true"
        className="flex items-center gap-2.5 text-rail-forest/30"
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
        <span className="size-1.5 rounded-full bg-rail-orange" />
      </div>

      <h1 className="mt-7 font-display text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.03em] text-rail-forest sm:text-[2.75rem]">
        {title}
      </h1>

      <p className="mt-3.5 max-w-104 text-[0.9875rem] leading-7 text-rail-ink/70">
        {description}
      </p>
    </header>
  )
}

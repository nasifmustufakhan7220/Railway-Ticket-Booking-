"use client"

import { motion, useReducedMotion } from "motion/react"

import { EASE } from "@/lib/motion"

import { BookingSearch } from "./booking-search"

export function HomeHero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-rail-cream"
    >
      <div className="mx-auto w-full max-w-310 px-5 pt-12 pb-20 sm:px-8 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mb-6 flex items-center gap-2.5 text-rail-forest/35"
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
        </motion.div>

        <motion.h1
          id="hero-heading"
          initial={reduceMotion ? false : { y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="max-w-216 font-display text-[2.875rem] leading-[0.96] font-semibold tracking-[-0.035em] text-rail-forest sm:text-[3.75rem] lg:text-[4.75rem]"
        >
          <span className="block">Every Journey</span>{" "}
          <span className="block">Starts Here</span>
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
          className="mt-5 max-w-136 text-[1.0625rem] leading-7 text-rail-ink/70 sm:text-[1.125rem] sm:leading-8"
        >
          Book your next railway journey with ease.
        </motion.p>

        <BookingSearch reduceMotion={reduceMotion} />
      </div>
    </section>
  )
}

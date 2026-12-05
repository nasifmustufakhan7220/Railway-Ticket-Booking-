"use client"

import { motion, useReducedMotion } from "motion/react"

import { EASE } from "@/lib/motion"

export function AuthVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <aside
      aria-hidden="true"
      className="relative hidden h-full min-h-160 overflow-hidden rounded-[1.75rem] bg-rail-forest text-rail-cream ring-1 ring-rail-cream/10 ring-inset lg:flex"
    >
      <div className="relative flex w-full flex-col justify-between p-9 xl:p-12">
        <div>
          <div className="flex items-center gap-2.5 text-rail-cream/30">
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

          <h2 className="mt-8 max-w-76 font-display text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.035em] xl:text-[3.125rem]">
            Travel the country by rail.
          </h2>

          <p className="mt-5 max-w-84 font-ui text-[0.9875rem] leading-7 text-rail-cream/68">
            One passenger account for every intercity journey, from Dhaka to
            the coast.
          </p>
        </div>

        <figure className="mt-12">
          <svg
            viewBox="0 0 560 230"
            fill="none"
            className="w-full overflow-visible"
          >
            <path
              d="M16 186C144 186 126 68 280 68S432 40 544 40"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeDasharray="3 9"
              className="text-rail-cream/20"
            />

            <motion.path
              d="M16 186C144 186 126 68 280 68S432 40 544 40"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="text-rail-cream/85"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.35, delay: 0.25, ease: EASE }}
            />

            <circle
              cx="16"
              cy="186"
              r="10"
              className="stroke-rail-cream/25"
              strokeWidth="1"
            />
            <circle cx="16" cy="186" r="4.5" className="fill-rail-cream" />

            <motion.circle
              cx="280"
              cy="68"
              r="11"
              className="fill-none stroke-rail-orange/25"
              strokeWidth="1"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            />
            <motion.circle
              cx="280"
              cy="68"
              r="4.5"
              className="fill-rail-orange"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            />

            <circle
              cx="544"
              cy="40"
              r="10"
              className="stroke-rail-cream/25"
              strokeWidth="1"
            />
            <circle cx="544" cy="40" r="4.5" className="fill-rail-cream" />

            <text
              x="16"
              y="216"
              className="fill-rail-cream/72 font-ui text-[0.75rem]"
            >
              Dhaka
            </text>
            <text
              x="544"
              y="20"
              textAnchor="end"
              className="fill-rail-cream/72 font-ui text-[0.75rem]"
            >
              Chattogram
            </text>
          </svg>
        </figure>
      </div>
    </aside>
  )
}

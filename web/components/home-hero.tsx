"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import {
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Search,
  Users,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const STATIONS = [
  "Dhaka",
  "Chattogram",
  "Cox's Bazar",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Rangpur",
  "Mymensingh",
  "Barishal",
] as const

const POPULAR_ROUTES = [
  { from: "Dhaka", to: "Chattogram" },
  { from: "Dhaka", to: "Cox's Bazar" },
  { from: "Dhaka", to: "Sylhet" },
] as const

const PASSENGER_COUNTS = Array.from({ length: 9 }, (_, index) => index + 1)

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"

function FieldLeading({
  children,
  tone = "green",
}: {
  children: ReactNode
  tone?: "green" | "orange"
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full border bg-rail-cream/70",
        tone === "orange"
          ? "border-rail-orange/30 text-rail-orange"
          : "border-rail-forest/12 text-rail-green"
      )}
    >
      {children}
    </span>
  )
}

function SearchField({
  id,
  label,
  leading,
  children,
  className,
}: {
  id: string
  label: string
  leading: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "group flex min-h-20 items-center rounded-xl px-4 py-3 transition-[background-color,box-shadow] focus-within:bg-rail-cream/80 focus-within:ring-2 focus-within:ring-rail-green focus-within:ring-inset hover:bg-rail-cream/50",
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {leading}
        <div className="min-w-0 flex-1">
          <label
            htmlFor={id}
            className="block text-[0.75rem] leading-none font-medium text-rail-ink/70 transition-colors group-focus-within:text-rail-forest group-hover:text-rail-ink/80"
          >
            {label}
          </label>
          <div className="mt-1.5">{children}</div>
        </div>
      </div>
    </div>
  )
}

function StationSelect({
  id,
  value,
  onChange,
}: {
  id: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full appearance-none bg-transparent pr-7 font-ui text-[1rem] font-semibold text-rail-forest outline-none"
      >
        {STATIONS.map((station) => (
          <option key={station} value={station}>
            {station}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        strokeWidth={1.75}
        className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-rail-forest/50"
      />
    </div>
  )
}

function BookingSearch({ reduceMotion }: { reduceMotion: boolean | null }) {
  const [from, setFrom] = useState<string>("Dhaka")
  const [to, setTo] = useState<string>("Chattogram")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [swapCount, setSwapCount] = useState(0)
  const [status, setStatus] = useState("")

  function swapStations() {
    setFrom(to)
    setTo(from)
    setSwapCount((count) => count + 1)
    setStatus("")
  }

  function chooseRoute(route: { from: string; to: string }) {
    setFrom(route.from)
    setTo(route.to)
    setStatus(`Route set: ${route.from} to ${route.to}.`)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("Search preview only. Live train results are coming soon.")
  }

  return (
    <>
      <motion.div
        initial={reduceMotion ? false : { y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
        className="mt-10 sm:mt-12"
      >
        <form
          role="search"
          aria-label="Train search"
          onSubmit={handleSubmit}
          className="rounded-2xl border border-rail-forest/12 bg-white p-2 shadow-[0_30px_70px_-38px_rgba(16,61,48,0.4),0_2px_8px_-4px_rgba(16,61,48,0.12)] md:p-2.5"
        >
          <div className="grid gap-1.5 md:grid-cols-2 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,0.72fr)_minmax(0,0.68fr)_auto]">
            <div className="grid gap-1.5 md:col-span-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:col-span-1">
              <SearchField
                id="from-station"
                label="From"
                leading={
                  <FieldLeading>
                    <span className="size-1.5 rounded-full bg-current" />
                  </FieldLeading>
                }
              >
                <StationSelect
                  id="from-station"
                  value={from}
                  onChange={setFrom}
                />
              </SearchField>

              <div className="relative flex h-11 items-center justify-center px-3 md:h-full md:px-0">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 top-1/2 border-t border-dashed border-rail-forest/15 md:hidden"
                />
                <motion.button
                  type="button"
                  onClick={swapStations}
                  aria-label="Swap from and to stations"
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  className={cn(
                    "relative z-10 grid size-11 place-items-center rounded-full border border-rail-forest/20 bg-white text-rail-forest shadow-[0_6px_16px_-10px_rgba(16,61,48,0.5)] transition-colors hover:border-rail-orange/70 hover:bg-rail-orange/10 hover:text-rail-forest",
                    focusRing
                  )}
                >
                  <motion.span
                    animate={{ rotate: swapCount * 180 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 320, damping: 22 }
                    }
                  >
                    <ArrowLeftRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-4"
                    />
                  </motion.span>
                </motion.button>
              </div>

              <SearchField
                id="to-station"
                label="To"
                leading={
                  <FieldLeading tone="orange">
                    <span className="size-1.5 rounded-full bg-current" />
                  </FieldLeading>
                }
              >
                <StationSelect id="to-station" value={to} onChange={setTo} />
              </SearchField>
            </div>

            <SearchField
              id="journey-date"
              label="Journey date"
              leading={
                <FieldLeading>
                  <CalendarDays
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4"
                  />
                </FieldLeading>
              }
            >
              <input
                id="journey-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="h-9 w-full min-w-0 bg-transparent font-ui text-[1rem] font-semibold text-rail-forest scheme-light outline-none [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-55"
              />
            </SearchField>

            <SearchField
              id="passengers"
              label="Passengers"
              leading={
                <FieldLeading>
                  <Users
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4"
                  />
                </FieldLeading>
              }
            >
              <div className="relative">
                <select
                  id="passengers"
                  value={passengers}
                  onChange={(event) => setPassengers(event.target.value)}
                  className="h-9 w-full appearance-none bg-transparent pr-7 font-ui text-[1rem] font-semibold text-rail-forest outline-none"
                >
                  {PASSENGER_COUNTS.map((count) => (
                    <option key={count} value={String(count)}>
                      {count} {count === 1 ? "passenger" : "passengers"}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-rail-forest/50"
                />
              </div>
            </SearchField>

            <div className="flex md:col-span-2 xl:col-span-1 xl:pl-1.5">
              <button
                type="submit"
                className={cn(
                  buttonVariants(),
                  "h-13 w-full gap-2.5 rounded-xl bg-rail-green px-6 font-ui text-[0.9375rem] font-semibold text-rail-cream shadow-[0_12px_28px_-16px_rgba(16,61,48,0.8)] transition-[background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-rail-forest hover:shadow-[0_16px_32px_-16px_rgba(16,61,48,0.85)] focus-visible:border-rail-forest focus-visible:ring-2 focus-visible:ring-rail-forest focus-visible:ring-offset-2 focus-visible:ring-offset-white xl:h-full xl:min-h-20 xl:w-auto xl:px-7"
                )}
              >
                <Search
                  aria-hidden="true"
                  strokeWidth={2}
                  className="size-4.5 transition-transform group-hover/button:scale-110"
                />
                Find Trains
              </button>
            </div>
          </div>
        </form>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { y: 14 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
        className="mt-3"
      >
        <p
          role="status"
          aria-live="polite"
          className="min-h-5 text-[0.8125rem] leading-5 text-rail-forest/70"
        >
          {status}
        </p>

        <section
          aria-labelledby="popular-routes-heading"
          className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-5"
        >
          <h2
            id="popular-routes-heading"
            className="font-display text-[0.9375rem] font-semibold tracking-[-0.01em] text-rail-forest"
          >
            Popular routes
          </h2>
          <p id="popular-routes-help" className="sr-only">
            Selecting a route fills the from and to stations.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {POPULAR_ROUTES.map((route) => (
              <li key={`${route.from}-${route.to}`}>
                <button
                  type="button"
                  onClick={() => chooseRoute(route)}
                  aria-describedby="popular-routes-help"
                  className={cn(
                    "group inline-flex min-h-8 items-center gap-1.5 border-b border-dashed border-rail-forest/20 pb-1 text-[0.875rem] font-medium text-rail-ink/70 transition-colors hover:border-solid hover:border-rail-green/50 hover:text-rail-forest",
                    focusRing
                  )}
                >
                  <span>{route.from}</span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-3.5 text-rail-orange transition-transform group-hover:translate-x-0.5"
                  />
                  <span>{route.to}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </motion.div>
    </>
  )
}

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

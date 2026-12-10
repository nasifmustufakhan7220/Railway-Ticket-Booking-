"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeftRight,
  CalendarDays,
  ChevronDown,
  Search,
  Users,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { buttonVariants } from "@/components/ui/button"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

import { PASSENGER_COUNTS, type PopularRoute } from "./constants"
import { FieldLeading } from "./field-leading"
import { PopularRoutes } from "./popular-routes"
import { SearchField } from "./search-field"
import { StationSelect } from "./station-select"
import { focusRing } from "./styles"

type SearchErrors = {
  from?: string
  to?: string
  date?: string
}

type BookingSearchProps = {
  reduceMotion?: boolean | null
  initialFrom?: string
  initialTo?: string
  initialDate?: string
  initialPassengerCount?: string
}

export function BookingSearch({
  reduceMotion,
  initialFrom = "Dhaka",
  initialTo = "Chattogram",
  initialDate = "",
  initialPassengerCount  = "1",
}: BookingSearchProps) {
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()
  const resolvedReduceMotion =
    reduceMotion === undefined ? prefersReducedMotion : reduceMotion
  const [from, setFrom] = useState<string>(initialFrom)
  const [to, setTo] = useState<string>(initialTo)
  const [date, setDate] = useState(initialDate)
  const [passengerCount , setpassengerCount ] = useState(initialPassengerCount)
  const [swapCount, setSwapCount] = useState(0)
  const [status, setStatus] = useState("")
  const [errors, setErrors] = useState<SearchErrors>({})

  function clearError(field: keyof SearchErrors) {
    setErrors((current) => {
      if (!current[field]) {
        return current
      }

      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function swapStations() {
    setFrom(to)
    setTo(from)
    setSwapCount((count) => count + 1)
    setStatus("")
    setErrors({})
  }

  function chooseRoute(route: PopularRoute) {
    setFrom(route.from)
    setTo(route.to)
    setStatus(`Route set: ${route.from} to ${route.to}.`)
    clearError("from")
    clearError("to")
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: SearchErrors = {}

    if (!from.trim()) {
      nextErrors.from = "Select a departure station."
    }

    if (!to.trim()) {
      nextErrors.to = "Select a destination station."
    }

    if (!date) {
      nextErrors.date = "Select a journey date."
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus("")
      return
    }

    setErrors({})
    setStatus("")

    const params = new URLSearchParams({
      from: from.trim(),
      to: to.trim(),
      date,
      passengerCount ,
    })

    router.push(`/routes?${params.toString()}`)
  }

  return (
    <>
      <motion.div
        initial={resolvedReduceMotion ? false : { y: 24 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
        className="mt-10 sm:mt-12"
      >
        <form
          role="search"
          aria-label="Train search"
          noValidate
          onSubmit={handleSubmit}
          className="rounded-2xl border border-rail-forest/12 bg-white p-2 shadow-[0_30px_70px_-38px_rgba(16,61,48,0.4),0_2px_8px_-4px_rgba(16,61,48,0.12)] md:p-2.5"
        >
          <div className="grid gap-1.5 md:grid-cols-2 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,0.72fr)_minmax(0,0.68fr)_auto]">
            <div className="grid gap-1.5 md:col-span-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:col-span-1">
              <SearchField
                id="from-station"
                label="From"
                error={errors.from}
                leading={
                  <FieldLeading>
                    <span className="size-1.5 rounded-full bg-current" />
                  </FieldLeading>
                }
              >
                <StationSelect
                  id="from-station"
                  value={from}
                  aria-invalid={Boolean(errors.from)}
                  aria-describedby={errors.from ? "from-station-error" : undefined}
                  onChange={(value) => {
                    setFrom(value)
                    clearError("from")
                  }}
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
                  whileTap={resolvedReduceMotion ? undefined : { scale: 0.94 }}
                  className={cn(
                    "relative z-10 grid size-11 place-items-center rounded-full border border-rail-forest/20 bg-white text-rail-forest shadow-[0_6px_16px_-10px_rgba(16,61,48,0.5)] transition-colors hover:border-rail-orange/70 hover:bg-rail-orange/10 hover:text-rail-forest",
                    focusRing
                  )}
                >
                  <motion.span
                    animate={{ rotate: swapCount * 180 }}
                    transition={
                      resolvedReduceMotion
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
                error={errors.to}
                leading={
                  <FieldLeading tone="orange">
                    <span className="size-1.5 rounded-full bg-current" />
                  </FieldLeading>
                }
              >
                <StationSelect
                  id="to-station"
                  value={to}
                  aria-invalid={Boolean(errors.to)}
                  aria-describedby={errors.to ? "to-station-error" : undefined}
                  onChange={(value) => {
                    setTo(value)
                    clearError("to")
                  }}
                />
              </SearchField>
            </div>

            <SearchField
              id="journey-date"
              label="Journey date"
              error={errors.date}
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
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "journey-date-error" : undefined}
                onChange={(event) => {
                  setDate(event.target.value)
                  clearError("date")
                }}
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
                  id="passengerCount"
                  value={passengerCount }
                  onChange={(event) => setpassengerCount (event.target.value)}
                  className="h-9 w-full appearance-none bg-transparent pr-7 font-ui text-[1rem] font-semibold text-rail-forest outline-none hover:bg-transparent focus:bg-transparent"
                >
                  {PASSENGER_COUNTS.map((count) => (
                    <option
                      key={count}
                      value={String(count)}
                      className="bg-white font-ui text-[1rem] font-semibold text-rail-forest"
                    >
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
        initial={resolvedReduceMotion ? false : { y: 14 }}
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

        <PopularRoutes onSelectRoute={chooseRoute} />
      </motion.div>
    </>
  )
}

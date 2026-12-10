import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  Check,
  CreditCard,
  Lock,
  ShieldCheck,
  TrainFront,
  Users,
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getSessionUser } from "@/lib/server/session"
import { redirect } from "next/navigation"
import { getTrainByID } from "@/lib/server/trains"
import { formatDateTime } from "@/app/routes/page"

export const metadata: Metadata = {
  title: "Review and pay – Bangladesh Railway",
  description:
    "Review the passenger details for your journey and continue to secure payment.",
}

type BookingDetailsPageProps = {
  params: Promise<{ bookingId: string }>
  searchParams: Promise<{
    from?: string
    to?: string
    date?: string
    passengerCount?: string
    passengersName?: string
  }>
}


function parsePassengerCount(value?: string) {
  const count = Number(value ?? "2")
  
  if (!Number.isInteger(count) || count < 1) {
    return 1
  }

  return Math.min(count, 10)
}

function formatFare(amount: number) {
  return `BDT ${amount.toLocaleString("en-BD")}`
}

function formatJourneyDate(value: string) {
  const date = new Date(`${value}T00:00:00+06:00`)
  
  if (Number.isNaN(date.getTime())) {
    return value
  }
  
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "full",
    timeZone: "Asia/Dhaka",
  }).format(date)
}


function buildFindTrainsHref(params: {
  from?: string
  to?: string
  date?: string
  passengerCount?: string
  passengersName?: string
}) {
  const search = new URLSearchParams()

  if (params.from) search.set("from", params.from)
  if (params.to) search.set("to", params.to)
  if (params.date) search.set("date", params.date)
  if (params.passengerCount) search.set("passengerCount", params.passengerCount)
  if (params.passengersName) search.set("passengersName", params.passengersName)

  const query = search.toString()
  return query ? `/routes?${query}` : "/routes"
}

const labelClass ="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase"

export default async function BookingDetailsPage({
  params,
  searchParams,
}: BookingDetailsPageProps) {
  const { bookingId } = await params
  const search = await searchParams;
  const user = await getSessionUser();
  if(!user || user.role !== "PASSENGER"){
    const currentPath = search;
    const returnPath = `/booking/${bookingId}?${new URLSearchParams(currentPath).toString()}`
    redirect(`/login?next=${encodeURIComponent(returnPath)}`);
  }
  const train = await getTrainByID(bookingId);
  console.log("Train details:", train);
const DUMMY_TRAIN_NAME = train?.trainName

const DUMMY_TRAIN_NUMBER = train?.trainName.split("Express")[1];
console.log(DUMMY_TRAIN_NUMBER);
const DUMMY_DEPARTURE_TIME =formatDateTime(train?.departureTime ?? "");
const DUMMY_ARRIVAL_TIME = formatDateTime(train?.arrivalTime ?? "");
const DUMMY_FARE = train?.fare ?? 500;
const DUMMY_EMAIL = user?.email

  const passengerCount = parsePassengerCount(
    search.passengerCount ?? search.passengerCount
  )
  const passengers = search.passengersName?.split(",") || [];

  const origin = search.from ?? "Dhaka"
  const destination = search.to ?? "Chattogram"
  const journeyDate = search.date ?? "2026-12-10"
  const totalFare = DUMMY_FARE * passengerCount
  const findTrainsHref = buildFindTrainsHref({
    from: search.from,
    to: search.to,
    date: search.date,
    passengerCount: search.passengerCount ?? search.passengerCount,
  })

  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <div className="mx-auto w-full max-w-310 px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={findTrainsHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-rail-green underline decoration-rail-green/35 underline-offset-4 transition-colors hover:text-rail-forest hover:decoration-rail-forest/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rail-green"
          >
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.9} />
            Back to Find trains
          </Link>

          <ol className="flex items-center gap-3 text-xs font-medium">
            <li className="inline-flex items-center gap-2 text-rail-ink/55">
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-rail-green/10 text-rail-green">
                <Check aria-hidden="true" className="size-3.5" strokeWidth={2.6} />
              </span>
              Passenger details
            </li>
            <li aria-hidden="true" className="h-px w-6 bg-rail-forest/15" />
            <li
              aria-current="step"
              className="inline-flex items-center gap-2 text-rail-forest"
            >
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-rail-green text-[0.6875rem] font-semibold text-rail-cream">
                2
              </span>
              Review &amp; payment
            </li>
          </ol>
        </div>

        <header className="mt-8 max-w-2xl">
          <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
            Checkout
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
            Review and pay
          </h1>
          <p className="mt-3 text-[0.9375rem] leading-7 text-rail-ink/70">
            Confirm the passenger names, check the journey details, then pay
            securely with SSLCommerz.
          </p>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <div className="space-y-6">
            <section
              aria-labelledby="journey-heading"
              className="rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)] sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-rail-green/10 text-rail-green">
                    <TrainFront
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>
                  <div>
                    <h2
                      id="journey-heading"
                      className="font-display text-lg font-semibold text-rail-forest"
                    >
                      {DUMMY_TRAIN_NAME}
                    </h2>
                    <p className="mt-1 text-sm text-rail-ink/60">
                      Train {DUMMY_TRAIN_NUMBER} · {passengerCount}{" "}
                      {passengerCount === 1 ? "ticket" : "tickets"}
                    </p>
                  </div>
                </div>

                <p className="rounded-full bg-rail-green/8 px-3 py-1 text-sm font-semibold text-rail-forest">
                  {formatFare(DUMMY_FARE)}{" "}
                  <span className="font-normal text-rail-ink/50">
                    / ticket
                  </span>
                </p>
              </div>

              <div className="mt-5 grid gap-4 rounded-xl border border-rail-forest/10 bg-rail-cream/35 p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div>
                  <p className={labelClass}>Departure</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-rail-forest">
                    {DUMMY_DEPARTURE_TIME}
                  </p>
                  <p className="mt-0.5 text-sm text-rail-ink/70">{origin}</p>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden items-center gap-2 sm:flex"
                >
                  <span className="size-2 rounded-full bg-rail-green/40" />
                  <span className="h-px flex-1 bg-rail-forest/20" />
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-rail-green/10 text-rail-green">
                    <TrainFront className="size-3.5" strokeWidth={1.9} />
                  </span>
                  <span className="h-px flex-1 bg-rail-forest/20" />
                  <span className="size-2 rounded-full bg-rail-green" />
                </div>

                <div className="sm:text-right">
                  <p className={labelClass}>Arrival</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-rail-forest">
                    {DUMMY_ARRIVAL_TIME}
                  </p>
                  <p className="mt-0.5 text-sm text-rail-ink/70">
                    {destination}
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className={labelClass}>Travel date</dt>
                  <dd className="mt-1 text-sm text-rail-ink/80">
                    {formatJourneyDate(journeyDate)}
                  </dd>
                </div>
                <div className="sm:text-right">
                  <dt className={labelClass}>Tickets</dt>
                  <dd className="mt-1 text-sm text-rail-ink/80">
                    {passengerCount}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 border-t border-rail-forest/10 pt-4 text-xs text-rail-ink/55">
                All times are shown in Bangladesh time (Asia/Dhaka). Remaining
                seats stay advisory until payment succeeds.
              </p>
            </section>

            <section
              aria-labelledby="passenger-heading"
              className="rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)] sm:p-7"
            >
              <div className="flex items-start gap-3 border-b border-rail-forest/10 pb-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-rail-green/10 text-rail-green">
                  <Users
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.75}
                  />
                </span>
                <div>
                  <h2
                    id="passenger-heading"
                    className="font-display text-xl font-semibold text-rail-forest"
                  >
                    User details
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-rail-ink/65">
                    One name per ticket. You can still edit each passenger
                    name before paying.
                  </p>
                </div>
              </div>

              <form className="mt-6 space-y-5">
                <div className="space-y-4">
                  {passengers.map((name, index) => {
                    const fieldId = `passenger-name-${index + 1}`

                    return (
                      <div key={fieldId} className="space-y-2">
                        <Label htmlFor={fieldId}>
                          Passenger {index + 1} full name
                        </Label>
                        <Input
                          id={fieldId}
                          name="passengerNames"
                          defaultValue={name}
                          placeholder="Enter passenger name"
                          autoComplete={index === 0 ? "name" : "off"}
                        />
                      </div>
                    )
                  })}
                </div>

                <div className="space-y-2 border-t border-rail-forest/10 pt-5">
                  <Label htmlFor="contact-email">
                    Email for confirmation
                  </Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    defaultValue={DUMMY_EMAIL}
                    readOnly
                    aria-describedby="contact-email-help"
                    className="bg-rail-ink/4 text-rail-ink/70"
                  />
                  <p
                    id="contact-email-help"
                    className="text-xs leading-5 text-rail-ink/55"
                  >
                    This is the registered email on your account. Ticket
                    confirmation is sent here.
                  </p>
                </div>
              </form>
            </section>
          </div>

          <aside className="lg:sticky lg:top-6">
            <section
              aria-labelledby="fare-heading"
              className="rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)]"
            >
              <h2
                id="fare-heading"
                className="font-display text-lg font-semibold text-rail-forest"
              >
                Fare summary
              </h2>

              <dl className="mt-4 space-y-3 text-sm text-rail-ink/75">
                <div className="flex items-baseline justify-between gap-4">
                  <dt>Fare per ticket</dt>
                  <dd className="font-medium text-rail-forest">
                    {formatFare(DUMMY_FARE)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt>Tickets</dt>
                  <dd className="font-medium text-rail-forest">
                    × {passengerCount}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-rail-forest/10 pt-3">
                  <dt className="font-semibold text-rail-forest">Total</dt>
                  <dd className="font-display text-xl font-semibold text-rail-forest">
                    {formatFare(totalFare)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rail-green px-5 text-sm font-semibold text-rail-cream transition-colors hover:bg-rail-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"
              >
                <CreditCard
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.9}
                />
                Continue to payment
              </button>

              <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-rail-ink/55">
                <Lock
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0"
                  strokeWidth={1.9}
                />
                You will be redirected to SSLCommerz to pay in BDT. Card
                details are entered there, never on this site.
              </p>

              <div className="mt-5 space-y-2 border-t border-rail-forest/10 pt-4 text-xs leading-5 text-rail-ink/55">
                <p className="flex items-start gap-2">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 size-3.5 shrink-0 text-rail-green"
                    strokeWidth={1.9}
                  />
                  A booking is confirmed only after payment succeeds and seats
                  are still available.
                </p>
                <p>
                  Booking draft ·{" "}
                  <span className="font-mono text-rail-ink/70">
                    {bookingId.slice(0, 8)}
                  </span>
                  . The booking reference is issued after confirmation.
                </p>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}

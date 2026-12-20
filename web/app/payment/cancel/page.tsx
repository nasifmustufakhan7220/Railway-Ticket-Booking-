import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Ban, RotateCcw } from "lucide-react"

export const metadata: Metadata = {
  title: "Payment cancelled – Bangladesh Railway",
  description: "The payment was cancelled before it was completed. You can return to your booking when you are ready.",
}

type PaymentCancelPageProps = {
  searchParams: Promise<{
    bookingId?: string
    tran_id?: string
  }>
}

function safeBookingPath(value: string | undefined) {
  if (!value) return null
  if (!/^[A-Za-z0-9-]+$/.test(value)) return null
  return `/booking/${value}`
}

export default async function PaymentCancelPage({
  searchParams,
}: PaymentCancelPageProps) {
  const params = await searchParams
  const bookingHref = safeBookingPath(params.bookingId)
  const transactionId = params.tran_id?.trim()

  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <div className="mx-auto flex w-full max-w-310 justify-center px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <section
          aria-labelledby="payment-cancel-heading"
          className="w-full max-w-2xl rounded-2xl border border-rail-forest/12 bg-white/70 p-7 shadow-[0_28px_70px_-44px_rgba(16,61,48,0.45)] sm:p-10"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-rail-orange/10 text-rail-orange ring-1 ring-rail-orange/20">
              <Ban aria-hidden="true" className="size-6" strokeWidth={1.8} />
            </span>

            <div className="min-w-0">
              <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-orange/90 uppercase">
                Payment cancelled
              </p>
              <h1
                id="payment-cancel-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl"
              >
                You cancelled the payment
              </h1>
              <p className="mt-4 max-w-xl text-[0.9375rem] leading-7 text-rail-ink/72">
                The payment was stopped before it finished. No ticket was
                confirmed and no seat was reserved by this cancelled attempt.
                If you still want to travel, you can return to your booking and
                pay when ready.
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 border-t border-rail-forest/10 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Payment status
              </dt>
              <dd className="mt-1 text-sm font-medium text-rail-forest">
                Cancelled
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Transaction ID
              </dt>
              <dd className="mt-1 font-mono text-sm text-rail-ink/75">
                {transactionId || "Not available"}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 border-t border-rail-forest/10 pt-6 sm:flex-row sm:items-center">
            {bookingHref ? (
              <Link
                href={bookingHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rail-green px-5 text-sm font-semibold text-rail-cream transition-colors hover:bg-rail-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"
              >
                <RotateCcw aria-hidden="true" className="size-4" strokeWidth={1.8} />
                Return to booking
              </Link>
            ) : (
              <Link
                href="/routes"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rail-green px-5 text-sm font-semibold text-rail-cream transition-colors hover:bg-rail-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"
              >
                <RotateCcw aria-hidden="true" className="size-4" strokeWidth={1.8} />
                Find trains
              </Link>
            )}

            <Link
              href="/dashboard/my-bookings"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-rail-forest/15 bg-transparent px-5 text-sm font-semibold text-rail-forest transition-colors hover:bg-rail-forest/4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green"
            >
              My bookings
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
            </Link>
          </div>

          <p className="mt-6 text-xs leading-5 text-rail-ink/55">
            If you saw a charge after cancelling, check your booking status and
            keep the transaction ID before trying again.
          </p>
        </section>
      </div>
    </main>
  )
}

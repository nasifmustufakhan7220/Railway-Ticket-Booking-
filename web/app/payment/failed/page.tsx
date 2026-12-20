import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, RotateCcw, XCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Payment failed – Bangladesh Railway",
  description: "The payment could not be completed. You can return to your booking and try again.",
}

type PaymentFailedPageProps = {
  searchParams: Promise<{
    bookingId?: string
    tran_id?: string
    reason?: string
  }>
}

function safeBookingPath(value: string | undefined) {
  if (!value) return null
  if (!/^[A-Za-z0-9-]+$/.test(value)) return null
  return `/booking/${value}`
}

export default async function PaymentFailedPage({
  searchParams,
}: PaymentFailedPageProps) {
  const params = await searchParams
  const bookingHref = safeBookingPath(params.bookingId)
  const transactionId = params.tran_id?.trim()
  const reason = params.reason?.trim()

  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <div className="mx-auto flex w-full max-w-310 justify-center px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <section
          aria-labelledby="payment-failed-heading"
          className="w-full max-w-2xl rounded-2xl border border-rail-forest/12 bg-white/70 p-7 shadow-[0_28px_70px_-44px_rgba(16,61,48,0.45)] sm:p-10"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive ring-1 ring-destructive/15">
              <XCircle
                aria-hidden="true"
                className="size-6"
                strokeWidth={1.8}
              />
            </span>

            <div className="min-w-0">
              <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-destructive/80 uppercase">
                Payment not completed
              </p>
              <h1
                id="payment-failed-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl"
              >
                Payment failed
              </h1>
              <p className="mt-4 max-w-xl text-[0.9375rem] leading-7 text-rail-ink/72">
                The payment did not complete, so no ticket was confirmed. Your
                seat is not reserved by a failed payment attempt. You can go
                back to your booking and try again.
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 border-t border-rail-forest/10 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Payment status
              </dt>
              <dd className="mt-1 text-sm font-medium text-rail-forest">
                Failed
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

          {reason ? (
            <div className="mt-5 rounded-xl border border-destructive/15 bg-destructive/4 px-4 py-3">
              <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Reason
              </p>
              <p className="mt-1 text-sm leading-6 text-rail-ink/75">{reason}</p>
            </div>
          ) : null}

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
            If money was deducted but this page shows a failure, do not buy a
            duplicate ticket right away. Check your booking status and keep the
            transaction ID.
          </p>
        </section>
      </div>
    </main>
  )
}

"use client"
function formatFare(amount: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount)
}
function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

interface names {
  passengerName: string
}
export interface Ticket {
  passengerName: string
}

export interface PaymentBooking {
  _id: string
  userId: string
  trainId: string
  idempotencyKey: string
  providerTransactionId: string
  status: "PENDING_PAYMENT" | "CONFIRMED" | "PAID_UNCONFIRMED"
  quantity: number
  tickets: Ticket[]
  totalPaid: number | null
  bookingReference: string | null
  paymentSucceededAt: string | null
  confirmedAt: string | null
  refundNotice: { code: "REFUND_48H"; shownAt: string } | null
  createdAt: string
  updatedAt: string
}
export interface PaymentTrain {
  _id: string
  trainName: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  timezone: string
  fare: number
  capacity: number
  confirmedCount: number
  status: "ACCEPTED"
  operatorId: string
  operatorName: string
  operatorEmail: string
  createdAt: string
  updatedAt: string
}

export interface PaymentPageFormProps {
  response: {
    ok: true
    data: { booking: PaymentBooking; amount: number }
  }
  train: {
    ok: true
    data: { train: PaymentTrain; amount: number }
  }
}

const handlePayment = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
}

const PaymentPageForm = ({ response, train }:  PaymentPageFormProps ) => {
  return (
    <div>
      <form onSubmit={handlePayment} className="mx-auto mt-10 mb-10 grid w-full max-w-4xl gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Journey summary */}
        <section className="rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_20px_50px_-38px_rgba(16,61,48,0.45)]">
          <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
            Your journey
          </p>
          <h1 className="mt-2 font-display text-2xl font-semibold tracking-[-0.01em] text-rail-forest">
            {train?.data.train.trainName}
          </h1>
          <p className="mt-1 text-sm text-rail-ink/65">
            {train?.data.train.origin} to {train?.data.train.destination}
          </p>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Departure
              </dt>
              <dd className="mt-1 text-sm text-rail-ink/80">
                {formatDateTime(train?.data.train.departureTime)}
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Arrival
              </dt>
              <dd className="mt-1 text-sm text-rail-ink/80">
                {formatDateTime(train?.data.train.arrivalTime)}
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Fare per seat
              </dt>
              <dd className="mt-1 text-sm text-rail-ink/80">
                {formatFare(train.data.amount)}
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
                Remaining seats
              </dt>
              <dd className="mt-1 text-sm text-rail-ink/80">
                {train?.data.train.capacity}{" "}
                <span className="text-rail-ink/50">
                  (advisory until payment)
                </span>
              </dd>
            </div>
          </dl>

          {/* Passenger names: one field per seat */}

          <fieldset className="mt-6 border-t border-rail-forest/10 pt-6">
            <legend className="text-sm font-semibold text-rail-forest">
              Passenger {response.data.booking.quantity === 1 ? "name" : "names"}
            </legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {response.data.booking.tickets.map((name: names, index: number) => (
                <div key={index}>
                  <label
                    htmlFor={`passenger-${index}`}
                    className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase"
                  >
                    Passenger {index + 1}
                  </label>
                  <input
                    id={`passenger-${index}`}
                    type="text"
                    required
                    autoComplete={index === 0 ? "name" : "off"}
                    defaultValue={name.passengerName}
                    placeholder="Full name"
                    className="mt-1 h-10 w-full rounded-xl border border-rail-forest/20 bg-white/80 px-3 text-sm text-rail-ink outline-none focus-visible:border-rail-green focus-visible:ring-2 focus-visible:ring-rail-green/20"
                  />
                </div>
              ))}
            </div>
          </fieldset>
        </section>

        {/* Price summary + confirm */}
        <aside className="h-fit rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_20px_50px_-38px_rgba(16,61,48,0.45)] lg:sticky lg:top-24">
          <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-rail-ink/50 uppercase">
            Price summary
          </p>
          <div className="mt-4 flex justify-between text-sm text-rail-ink/75">
            <span>
              {formatFare(train.data.train.fare)} × {response.data.booking.quantity}
            </span>
            <span>{formatFare(response.data.amount)}</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-rail-forest/10 pt-4 font-semibold text-rail-forest">
            <span>Total</span>
            <span>{formatFare(response.data.amount)}</span>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-rail-green px-5 text-sm font-semibold text-rail-cream transition-colors hover:bg-rail-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rail-green disabled:opacity-50"
          >
            {"Pay the amount of " + formatFare(response.data.amount)}
          </button>

          <p className="mt-3 text-xs text-rail-ink/55">
            Seats are not held. Your booking is confirmed only after payment
            succeeds.
          </p>
        </aside>
      </form>
    </div>
  )
}

export default PaymentPageForm

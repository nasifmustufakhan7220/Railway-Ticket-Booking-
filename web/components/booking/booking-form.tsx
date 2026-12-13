"use client"

import { useState } from "react"
import { Loader2, UserRound } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createBooking } from "@/lib/server/booking"


type BookingFormProps = {
  defaultPassengerName: string
  passengerCount: number
  trainId?: string
  from?: string
  to?: string
  date?: string
}

function normalizePassengerCount(value: number) {
  if (!Number.isInteger(value) || value < 1) {
    return 1
  }

  return Math.min(value, 10)
}

export function BookingForm({
  defaultPassengerName,
  passengerCount,
  trainId,
  from,
  to,
  date,
}: BookingFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const count = normalizePassengerCount(passengerCount)
  const [passengerNames, setPassengerNames] = useState<string[]>(() =>
    Array.from({ length: count }, (_, index) =>
      index === 0 ? defaultPassengerName : ""
    )
  )

  function updatePassengerName(index: number, value: string) {
    setPassengerNames((current) =>
      current.map((name, nameIndex) => (nameIndex === index ? value : name))
    )
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!trainId) {
      setError("No train was selected. Go back and select a train first.")
      return
    }

    const names = passengerNames.map((name) => name.trim())
    if (names.some((name) => name.length === 0)) {
      setError("Enter a name for every passenger.")
      return
    }

    setLoading(true)

    try {
      const result = await createBooking({
        trainId,
        quantity: count,
        passengerNames: names,
        idempotencyKey: crypto.randomUUID(),
      })

      if (!result.ok) {
        setError(result.message)
        return
      }

      router.push(`/booking/${result.data._id}`)
    } catch {
      setError("Could not create the booking. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)] sm:p-7">
      <div className="flex items-start gap-3 border-b border-rail-forest/10 pb-5">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-rail-green/10 text-rail-green">
          <UserRound aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold text-rail-forest">
            Passenger information
          </h2>
          <p className="mt-1 text-sm leading-6 text-rail-ink/65">
            Enter the passenger name for each ticket. You can edit the name
            before continuing.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 rounded-xl border border-rail-forest/10 bg-rail-cream/35 p-4 text-sm text-rail-ink/75 sm:grid-cols-2">
        <p>
          <span className="font-medium text-rail-forest">Train ID:</span>{" "}
          {trainId ?? "Not selected"}
        </p>
        <p>
          <span className="font-medium text-rail-forest">Passengers:</span>{" "}
          {count}
        </p>
        <p>
          <span className="font-medium text-rail-forest">Route:</span>{" "}
          {from && to ? `${from} to ${to}` : "Not specified"}
        </p>
        <p>
          <span className="font-medium text-rail-forest">Journey date:</span>{" "}
          {date ?? "Not specified"}
        </p>
      </div>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-4">
          {passengerNames.map((name, index) => {
            const fieldId = `passenger-name-${index + 1}`

            return (
              <div key={fieldId} className="space-y-2">
                <Label htmlFor={fieldId}>Passenger {index + 1} name</Label>
                <Input
                  id={fieldId}
                  name={fieldId}
                  value={name}
                  onChange={(event) =>
                    updatePassengerName(index, event.target.value)
                  }
                  placeholder="Enter passenger name"
                  autoComplete={index === 0 ? "name" : "off"}
                />
              </div>
            )
          })}
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        ) : null}

        <div className="flex items-center justify-end border-t border-rail-forest/10 pt-5">
          <Button
            disabled={loading}
            type="submit"
            className={`bg-rail-green ${loading ? "cursor-not-allowed opacity-50" : "hover:bg-rail-forest"} text-rail-cream`}
          >
            {loading ? (
              <>
                <Loader2 aria-hidden="true" className="animate-spin" />{" "}
                Saving...
              </>
            ) : (
              "Continue"
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
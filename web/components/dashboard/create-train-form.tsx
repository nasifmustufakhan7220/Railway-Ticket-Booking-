"use client"

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { CircleCheckBig, TrainFront } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"

type TrainFormValues = {
  trainName: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  fare: string,
  operatorId?: string,
  operatorName?: string,
  operatorEmail?: string,
  status?: "PENDING" | "ACCEPTED",
}

const emptyForm: TrainFormValues = {
  trainName: "",
  origin: "",
  destination: "",
  departureTime: "",
  arrivalTime: "",
  fare: "",
  status: "PENDING",
}

export function CreateTrainForm() {
  const [values, setValues] = useState<TrainFormValues>(emptyForm)
  const [submitted, setSubmitted] = useState<TrainFormValues | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { data: session, isPending } = authClient.useSession();
  useEffect(() => {
    const getUserId = async () => {
      if (session?.user?.id) {
        setValues((current) => ({ ...current, operatorId: session.user.id, operatorName: session.user.name, operatorEmail: session.user.email }))
      }
    }

    getUserId()
  }, [session?.user.id, session?.user.name, session?.user.email])
  
  
  if(isPending) {
    return null;
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setError(null)
    setSubmitted(null)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      !values.trainName.trim() ||
      !values.origin.trim() ||
      !values.destination.trim() ||
      !values.departureTime ||
      !values.arrivalTime ||
      !values.fare
    ) {
      setError("Please fill in every field before creating the train.")
      return
    }

    console.log("Create train (demo only):", { ...values, capacity: 100 })
    setSubmitted({ ...values })

  }

  return (
    <div className="rounded-2xl border border-rail-forest/12 bg-white/65 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.45)] sm:p-7">
      <div className="flex items-start gap-3 border-b border-rail-forest/10 pb-5">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-rail-green/10 text-rail-green">
          <TrainFront aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold text-rail-forest">
            Train details
          </h2>
          <p className="mt-1 text-sm leading-6 text-rail-ink/65">
            Enter the schedule and fare. This form is frontend-only for now, so
            nothing is saved to the database.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="trainName">Train name / number</Label>
            <Input
              id="trainName"
              name="trainName"
              placeholder="e.g. Suborno Express 701"
              value={values.trainName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="origin">Origin</Label>
            <Input
              id="origin"
              name="origin"
              placeholder="Departure station"
              value={values.origin}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination">Destination</Label>
            <Input
              id="destination"
              name="destination"
              placeholder="Arrival station"
              value={values.destination}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="departureTime">Departure time</Label>
            <Input
              id="departureTime"
              name="departureTime"
              type="datetime-local"
              value={values.departureTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="arrivalTime">Arrival time</Label>
            <Input
              id="arrivalTime"
              name="arrivalTime"
              type="datetime-local"
              value={values.arrivalTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fare">Fare (BDT)</Label>
            <Input
              id="fare"
              name="fare"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={values.fare}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity">Capacity</Label>
            <Input id="capacity" name="capacity" value="100" readOnly disabled />
            <p className="text-xs leading-5 text-rail-ink/55">
              Fixed at 100 seats for MVP.
            </p>
          </div>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-destructive/25 bg-destructive/4 px-4 py-3 text-sm text-rail-ink/75"
          >
            {error}
          </p>
        ) : null}

        {submitted ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-rail-green/20 bg-rail-green/6 px-4 py-3 text-sm text-rail-ink/75"
          >
            <CircleCheckBig
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-rail-green"
              strokeWidth={1.9}
            />
            <p>
              <span className="font-medium text-rail-forest">
                Form submitted (demo only).
              </span>{" "}
              “{submitted.trainName}” was not saved because the database
              connection is not implemented yet.
            </p>
          </div>
        ) : null}

        <div className="flex items-center justify-end border-t border-rail-forest/10 pt-5">
          <Button
            type="submit"
            className="bg-rail-green text-rail-cream hover:bg-rail-forest"
          >
            Create train
          </Button>
        </div>
      </form>
    </div>
  )
}

"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { CircleCheckBig, TrainFront } from "lucide-react"

import {
  createTrainAction,
  type CreateTrainState,
} from "@/app/dashboard/trains/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const initialState: CreateTrainState = { status: "idle", message: "" }

export function CreateTrainForm() {
  const router = useRouter()
  const [state, formAction, isPending] = useActionState(
    createTrainAction,
    initialState
  )

  useEffect(() => {
    if (state.status === "success") {
      router.push("/dashboard/trains/pending")
    }
  }, [state.status, router])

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
            Enter the schedule and fare. New trains are saved to the database
            and start as pending.
          </p>
        </div>
      </div>

      <form action={formAction} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="trainName">Train name / number</Label>
            <Input
              id="trainName"
              name="trainName"
              placeholder="e.g. Suborno Express 701"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="origin">Origin</Label>
            <Input
              id="origin"
              name="origin"
              placeholder="Departure station"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination">Destination</Label>
            <Input
              id="destination"
              name="destination"
              placeholder="Arrival station"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="departureTime">Departure time</Label>
            <Input
              id="departureTime"
              name="departureTime"
              type="datetime-local"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="arrivalTime">Arrival time</Label>
            <Input
              id="arrivalTime"
              name="arrivalTime"
              type="datetime-local"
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

        {state.status === "error" ? (
          <p
            role="alert"
            className="rounded-xl border border-destructive/25 bg-destructive/4 px-4 py-3 text-sm text-rail-ink/75"
          >
            {state.message}
          </p>
        ) : null}

        {state.status === "success" ? (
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
                Train created.
              </span>{" "}
              {state.message}
            </p>
          </div>
        ) : null}

        <div className="flex items-center justify-end border-t border-rail-forest/10 pt-5">
          <Button
            type="submit"
            disabled={isPending}
            className="bg-rail-green text-rail-cream hover:bg-rail-forest"
          >
            {isPending ? "Creating…" : "Create train"}
          </Button>
        </div>
      </form>
    </div>
  )
}

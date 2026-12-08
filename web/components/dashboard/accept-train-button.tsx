"use client"

import { useState } from "react"
import { CircleCheckBig, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"

type AcceptState = "idle" | "loading" | "accepted"

const ACCEPT_DELAY_MS = 800

/**
 * Frontend-only Accept button. Clicking it shows a short loading state, then
 * an "Accepted" disabled state. The API call will replace the timer later.
 */
export function AcceptTrainButton({ trainName }: { trainName: string }) {
  const [state, setState] = useState<AcceptState>("idle")

  function handleAccept() {
    if (state !== "idle") {
      return
    }

    setState("loading")

    // Placeholder for the real accept action.
    window.setTimeout(() => {
      setState("accepted")
    }, ACCEPT_DELAY_MS)
  }

  return (
    <Button
      type="button"
      onClick={handleAccept}
      disabled={state !== "idle"}
      aria-label={`Accept ${trainName}`}
      className="bg-rail-green text-rail-cream hover:bg-rail-forest"
    >
      {state === "idle" ? (
        "Accept"
      ) : state === "loading" ? (
        <>
          <Loader2
            aria-hidden="true"
            className="animate-spin"
            strokeWidth={2}
          />
          Accepting…
        </>
      ) : (
        <>
          <CircleCheckBig aria-hidden="true" strokeWidth={2} />
          Accepted
        </>
      )}
    </Button>
  )
}

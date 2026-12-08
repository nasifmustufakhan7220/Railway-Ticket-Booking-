"use client"

import { useActionState } from "react"
import { CircleCheckBig, Loader2 } from "lucide-react"

import {
  acceptTrainAction,
  type AcceptTrainState,
} from "@/app/dashboard/trains/actions"
import { Button } from "@/components/ui/button"

const initialState: AcceptTrainState = { status: "idle", message: "" }

/**
 * Accepts a pending train through the server action. The action re-checks the
 * session and the API re-checks the Admin role, so the button is only a
 * convenience, never the authorization.
 */
export function AcceptTrainButton({
  trainId,
  trainName,
}: {
  trainId: string
  trainName: string
}) {
  const [state, formAction, isPending] = useActionState(
    acceptTrainAction,
    initialState
  )

  const isAccepted = state.status === "success"

  return (
    <form action={formAction} className="flex flex-col items-end gap-1.5">
      <input type="hidden" name="trainId" value={trainId} />

      <Button
        type="submit"
        aria-label={`Accept ${trainName}`}
        className="bg-rail-green text-rail-cream hover:bg-rail-forest"
      >
        {isAccepted ? (
          <>
            <CircleCheckBig aria-hidden="true" strokeWidth={2} />
            Accepted
          </>
        ) : isPending ? (
          <>
            <Loader2
              aria-hidden="true"
              className="animate-spin"
              strokeWidth={2}
            />
            Accepting…
          </>
        ) : (
          "Accept"
        )}
      </Button>

      {state.status === "error" ? (
        <p
          role="alert"
          className="max-w-56 text-right text-xs leading-5 text-destructive"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  )
}

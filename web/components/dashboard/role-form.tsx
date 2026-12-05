"use client"

import { useActionState } from "react"

import {
  updateUserRoleAction,
  type RoleActionState,
} from "@/app/dashboard/users/actions"
import { buttonVariants } from "@/components/ui/button"
import { ROLES, ROLE_LABELS, type Role } from "@/lib/roles"
import { cn } from "@/lib/utils"

const initialState: RoleActionState = { status: "idle", message: "" }

export function RoleForm({ userId, role }: { userId: string; role: Role }) {
  const [state, formAction, isPending] = useActionState(
    updateUserRoleAction,
    initialState
  )

  return (
    <form action={formAction} className="w-full sm:w-auto">
      <input type="hidden" name="userId" value={userId} />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor={`role-${userId}`}>
          Role for this user
        </label>
        <select
          key={role}
          id={`role-${userId}`}
          name="role"
          defaultValue={role}
          disabled={isPending}
          className="h-10 w-full rounded-lg border border-rail-forest/18 bg-white px-3 font-ui text-sm text-rail-ink transition-colors outline-none hover:border-rail-forest/30 focus:border-rail-green focus:ring-2 focus:ring-rail-green/20 focus:ring-inset disabled:cursor-not-allowed disabled:opacity-60 sm:w-40"
        >
          {ROLES.map((value) => (
            <option key={value} value={value}>
              {ROLE_LABELS[value]}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={isPending}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-10 rounded-lg border-rail-forest/20 bg-transparent px-4 font-ui text-sm font-medium text-rail-forest hover:bg-rail-forest/4 disabled:opacity-60"
          )}
        >
          {isPending ? "Saving…" : "Save"}
        </button>
      </div>

      <p
        aria-live="polite"
        className={cn(
          "mt-2 min-h-5 text-xs",
          state.status === "error" ? "text-destructive" : "text-rail-green"
        )}
      >
        {state.message}
      </p>
    </form>
  )
}

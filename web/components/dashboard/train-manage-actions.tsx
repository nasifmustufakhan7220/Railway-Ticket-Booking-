import { Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"

/**
 * UI-only manage actions for an operator-owned train card.
 * Edit/delete behavior will be wired up later.
 */
export function TrainManageActions({ trainName }: { trainName: string }) {
  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        className="border-rail-forest/20 bg-white/70 text-rail-forest hover:bg-rail-cream"
        aria-label={`Edit ${trainName}`}
      >
        <Pencil aria-hidden="true" className="size-4" strokeWidth={1.8} />
        Edit
      </Button>

      <Button
        type="button"
        variant="outline"
        className="border-destructive/25 bg-white/70 text-destructive hover:bg-destructive/5 hover:text-destructive"
        aria-label={`Delete ${trainName}`}
      >
        <Trash2 aria-hidden="true" className="size-4" strokeWidth={1.8} />
        Delete
      </Button>
    </div>
  )
}

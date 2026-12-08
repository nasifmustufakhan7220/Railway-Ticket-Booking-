import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { CreateTrainForm } from "@/components/dashboard/create-train-form"
import { getSessionUser } from "@/lib/server/session"

export const metadata: Metadata = {
  title: "Create train — Dashboard",
}

export default async function CreateTrainPage() {
  const user = await getSessionUser()

  // Only Operators can create trains. Admin reviews trains from the All trains page.
  if (!user || user.role !== "OPERATOR") {
    redirect("/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-rail-green/75 uppercase">
          Trains
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
          Create a train
        </h1>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-7 text-rail-ink/70">
          Add a new train schedule and fare. The train is saved to the database
          and starts as pending until it is reviewed.
        </p>
      </div>

      <CreateTrainForm />
    </div>
  )
}

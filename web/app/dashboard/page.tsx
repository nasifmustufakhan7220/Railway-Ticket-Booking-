import type { Metadata } from "next"
import Link from "next/link"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { ArrowLeft, ShieldCheck } from "lucide-react"

import { UserAvatar, getDisplayName } from "@/components/site/user-avatar"
import { buttonVariants } from "@/components/ui/button"
import { auth } from "@/lib/auth"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Dashboard — Bangladesh Railway",
  description: "Your passenger account overview.",
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session) {
    redirect("/login")
  }
  
  const { user } = session
  console.log(user);
  const displayName = getDisplayName(user)
  const firstName = displayName.split(/\s+/)[0]

  return (
    <main
      id="main-content"
      className="min-h-[calc(100svh-69px)] bg-rail-cream font-ui text-rail-ink lg:min-h-[calc(100svh-79px)]"
    >
      <div className="mx-auto w-full max-w-310 px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <p className="flex items-center gap-2.5 text-[0.75rem] font-semibold tracking-[0.16em] text-rail-green/80 uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-rail-green/40" />
          Passenger dashboard
        </p>

        <h1 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-rail-forest sm:text-4xl">
          Welcome back, {firstName}
        </h1>

        <p className="mt-3 max-w-xl text-[0.9375rem] leading-7 text-rail-ink/70">
          This is your account overview. The details below come from your
          signed-in Bangladesh Railway account.
        </p>

        <div className="mt-10 max-w-2xl">
          <section
            aria-labelledby="account-heading"
            className="rounded-2xl border border-rail-forest/12 bg-white/60 p-6 shadow-[0_24px_60px_-42px_rgba(16,61,48,0.5)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="account-heading"
                  className="font-display text-xl font-semibold text-rail-forest"
                >
                  Account details
                </h2>
                <p className="mt-1 text-sm text-rail-ink/60">
                  Your Bangladesh Railway account
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-rail-green/10 px-2.5 py-1 text-xs font-medium text-rail-green">
                <ShieldCheck
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={2}
                />
                Signed in
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4 border-t border-rail-forest/10 pt-6">
              <UserAvatar user={user} className="size-14 text-sm" />

              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-rail-forest">
                  {displayName}
                </p>
                <p className="truncate text-sm text-rail-ink/65">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 gap-2 rounded-md border-rail-forest/20 bg-transparent px-4 font-ui text-[0.9375rem] font-medium text-rail-forest hover:bg-rail-forest/4 hover:text-rail-forest"
                )}
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.75}
                />
                Back to home
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

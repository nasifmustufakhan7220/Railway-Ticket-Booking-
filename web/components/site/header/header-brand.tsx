import Link from "next/link"

import { RailMark } from "@/components/site/rail-mark"
import { cn } from "@/lib/utils"

import { focusRing } from "./styles"

export function HeaderBrand() {
  return (
    <Link
      href="/"
      className={cn("group flex w-fit items-center gap-3 rounded-md", focusRing)}
    >
      <RailMark />

      <span className="flex min-w-0 flex-col whitespace-nowrap">
        <span className="font-display text-[1.0625rem] leading-none font-semibold tracking-[-0.015em] text-rail-forest">
          Bangladesh Railway
        </span>
        <span
          lang="bn"
          className="mt-1.25 font-bengali text-[0.6875rem] leading-none text-rail-green/90"
        >
          বাংলাদেশ রেলওয়ে
        </span>
        <span className="sr-only"> home</span>
      </span>
    </Link>
  )
}

import Link from "next/link"

import { cn } from "@/lib/utils"

import type { FooterItem, FooterSectionData } from "./footer-content"
import { focusRing } from "./styles"

function FooterItemLabel({ item }: { item: FooterItem }) {
  const className = cn(
    "inline-flex min-h-7 items-center font-ui text-[0.9375rem] leading-6 transition-colors duration-200 motion-reduce:transition-none",
    item.href
      ? "text-rail-cream/72 hover:text-rail-cream"
      : "text-rail-cream/64",
    focusRing,
    "rounded-sm"
  )

  if (item.href) {
    return (
      <Link href={item.href} className={className}>
        {item.label}
      </Link>
    )
  }

  return <span className={className}>{item.label}</span>
}

export function FooterSection({ section }: { section: FooterSectionData }) {
  return (
    <div>
      <h2 className="font-display text-[0.9375rem] font-semibold tracking-[-0.01em] text-rail-cream">
        {section.title}
      </h2>
      <ul className="mt-3.5 space-y-1.5">
        {section.items.map((item) => (
          <li key={item.label}>
            <FooterItemLabel item={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}

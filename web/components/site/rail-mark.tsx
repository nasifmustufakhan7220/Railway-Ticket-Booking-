import { cn } from "@/lib/utils"

export function RailMark({
  tone = "forest",
}: {
  tone?: "forest" | "green"
}) {
  return (
    <span
      className={cn(
        "relative grid size-10 shrink-0 place-items-center rounded-[8px] sm:size-10.5",
        tone === "green" ? "bg-rail-green" : "bg-rail-forest"
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0.75 rounded-[5px] border border-rail-cream/20"
      />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="relative size-5.5 text-rail-cream"
      >
        <path
          d="M8.2 20.5 11.2 4.5M15.8 20.5 12.8 4.5M6.5 20.5h11"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M9.6 16.9h4.8M10.25 12.9h3.5M10.9 8.9h2.2"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

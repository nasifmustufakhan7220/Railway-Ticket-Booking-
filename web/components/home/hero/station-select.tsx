import { ChevronDown } from "lucide-react"

import { STATIONS } from "./constants"

export function StationSelect({
  id,
  value,
  onChange,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full appearance-none bg-transparent pr-7 font-ui text-[1rem] font-semibold text-rail-forest outline-none hover:bg-transparent focus:bg-transparent"
      >
        {STATIONS.map((station) => (
          <option
            key={station}
            value={station}
            className="bg-white font-ui text-[1rem] font-semibold text-rail-forest"
          >
            {station}
          </option>
        ))}
      </select>

      <ChevronDown
        aria-hidden="true"
        strokeWidth={1.75}
        className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-rail-forest/50"
      />
    </div>
  )
}

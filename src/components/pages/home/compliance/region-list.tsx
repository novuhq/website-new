import Image from "next/image"

import { cn } from "@/lib/utils"

import { REGION_FLAGS } from "./constants"
import type { IComplianceRegion, IComplianceRegions } from "./types"

/** Novu Cloud regions as small flags: every plan's first, then Enterprise's, dimmer. */
export function RegionList({ regions }: { regions: IComplianceRegions }) {
  return (
    <ul
      className="flex flex-wrap items-center gap-2.5"
      aria-label="Novu Cloud regions"
    >
      {regions.everyPlan.map((region) => (
        <RegionFlag key={region.code} region={region} />
      ))}
      <li className="mx-1 h-3 w-px bg-gray-20" aria-hidden />
      {regions.enterprise.map((region) => (
        <RegionFlag key={region.code} region={region} isEnterprise />
      ))}
    </ul>
  )
}

function RegionFlag({
  region: { code, name },
  isEnterprise = false,
}: {
  region: IComplianceRegion
  isEnterprise?: boolean
}) {
  return (
    <li title={isEnterprise ? `${name} (Enterprise)` : name}>
      <Image
        className={cn(
          // Muted so the flags stay quieter than the copy below.
          "h-3.5 w-auto rounded-xs ring-1 ring-white/10 saturate-50 transition-[opacity,filter] duration-300 group-hover:saturate-100",
          isEnterprise
            ? "opacity-40 group-hover:opacity-70"
            : "opacity-70 group-hover:opacity-100"
        )}
        src={REGION_FLAGS[code]}
        alt={isEnterprise ? `${name}, Enterprise` : name}
        loading="lazy"
      />
    </li>
  )
}

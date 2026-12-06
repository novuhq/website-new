import Image from "next/image"

import { CERTIFICATION_SEALS } from "./constants"
import type { TCertification } from "./types"

/** The real certification seals, each over its short label. */
export function CertificationSeals({
  certifications,
}: {
  certifications: readonly TCertification[]
}) {
  return (
    <ul className="flex items-end gap-4" aria-label="Certifications">
      {certifications.map((name) => (
        <li key={name} className="flex flex-col items-center gap-2">
          <Image
            className="h-9 w-auto opacity-45 transition-opacity duration-300 group-hover:opacity-70"
            src={CERTIFICATION_SEALS[name]}
            alt=""
            loading="lazy"
          />
          <span className="font-mono text-[0.625rem] leading-none tracking-tight whitespace-nowrap text-gray-40 uppercase">
            {name}
          </span>
        </li>
      ))}
    </ul>
  )
}

"use client"

import { useRef, type CSSProperties } from "react"
import { LockKeyhole } from "lucide-react"
import { useInView } from "motion/react"

import { cn } from "@/lib/utils"
import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"

import { FEATURE_ICONS } from "./constants"
import type { TCertification } from "./types"

/** Seconds for the beam to travel the orbit once. */
const ORBIT_PERIOD = 8
/** Orbit radius, as a percentage of the core's width. */
const ORBIT_RADIUS = 40
/** Seconds between the first chip and the next one switching on. */
const CHIP_STAGGER = 0.09

const CORE_ICONS = [
  { key: "default", Icon: LockKeyhole },
  ...Object.entries(FEATURE_ICONS).map(([key, Icon]) => ({ key, Icon })),
]

// Certifications sit on the diagonals, starting top right.
function orbitAngle(index: number, count: number) {
  return 45 + (360 / count) * index
}

function orbitPosition(angle: number) {
  const radians = (angle * Math.PI) / 180

  return {
    left: `${(50 + ORBIT_RADIUS * Math.sin(radians)).toFixed(3)}%`,
    top: `${(50 - ORBIT_RADIUS * Math.cos(radians)).toFixed(3)}%`,
  }
}

/**
 * A lock inside two hairline rings, with the certifications on the orbit.
 * A light travels the outer ring and lights each certification as it passes.
 * On first view the core switches on (rings, tile, chips, beam) and the
 * panel's cell copy follows. Hover links and the entrance live in
 * compliance.css.
 */
export function TrustCore({
  certifications,
  className,
}: {
  certifications: readonly TCertification[]
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { amount: 0.2 })
  // The cell copy waits on this too (see compliance.css).
  const reveal = useBelowFoldEntrance(ref, { amount: 0.35 })

  return (
    <div
      ref={ref}
      className={cn("trust-core relative aspect-square w-full", className)}
      data-live={isInView}
      data-reveal={reveal}
      style={{ "--trust-period": `${ORBIT_PERIOD}s` } as CSSProperties}
      aria-hidden
    >
      <div className="trust-ring absolute inset-[10%] rounded-full border border-gray-20" />
      <div
        className="trust-ring absolute inset-[27%] rounded-full border border-gray-20/70"
        style={{ "--enter-delay": "0.08s" } as CSSProperties}
      />
      <div className="absolute inset-[10%]">
        <div className="trust-beam" />
      </div>

      <div className="trust-core-tile absolute top-1/2 left-1/2 flex size-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl">
        {CORE_ICONS.map(({ key, Icon }) => (
          <Icon
            key={key}
            className="trust-core-icon absolute size-[34%] text-foreground"
            data-core-icon={key}
            strokeWidth={1.2}
          />
        ))}
      </div>

      {certifications.map((label, index) => {
        const angle = orbitAngle(index, certifications.length)

        return (
          <span
            key={label}
            className="trust-chip absolute inline-flex h-7 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-gray-20 bg-[#0B0C0E] pr-2.5 pl-2 text-xs leading-none tracking-tight whitespace-nowrap text-gray-60"
            style={
              {
                ...orbitPosition(angle),
                "--chip-phase": angle / 360,
                "--enter-delay": `${0.3 + index * CHIP_STAGGER}s`,
              } as CSSProperties
            }
          >
            <span className="trust-chip-dot size-1 rounded-full bg-gray-40" />
            {label}
          </span>
        )
      })}
    </div>
  )
}

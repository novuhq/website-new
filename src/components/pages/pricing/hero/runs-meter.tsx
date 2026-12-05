"use client"

import { useRef, type CSSProperties } from "react"

import { cn } from "@/lib/utils"
import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"

interface IRunsMeterProps {
  className?: string
  filled: number
  segments: number
}

/**
 * Segmented bar showing a plan's included runs. Decorative: the label above
 * it carries the number.
 */
function RunsMeter({ className, filled, segments }: IRunsMeterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const entrance = useBelowFoldEntrance(ref, { amount: 0.6 })

  return (
    <div
      ref={ref}
      className={cn(
        "pricing-meter flex h-4.5 w-full gap-0.5 xl:max-w-59.5",
        className
      )}
      data-fill={entrance === "hidden" ? "wait" : "play"}
      aria-hidden
    >
      {Array.from({ length: segments }, (_, index) => (
        // 4px segments in the four-column grid (238px); below xl the bar spans
        // the card so it lines up with the button above it.
        <span
          key={index}
          className="relative min-w-0 flex-1 rounded-[1px] bg-gray-20"
        >
          {index < filled && (
            <span
              className="pricing-meter-fill absolute inset-0 rounded-[inherit] bg-foreground"
              style={{ "--i": index } as CSSProperties}
            />
          )}
        </span>
      ))}
    </div>
  )
}

export default RunsMeter

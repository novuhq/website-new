"use client"

import { useRef, type CSSProperties } from "react"
import type { IPricingHeroPlan } from "@/data/pages/pricing/hero"
import CheckIcon from "@/svgs/pages/pricing/hero/check.inline.svg"

import { cn } from "@/lib/utils"
import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"

import ChannelBadges from "./channel-badges"

interface IIncludesListProps {
  className?: string
  heading: string
  items: IPricingHeroPlan["includes"]
}

/** What a plan adds, with checks that draw in on first view. */
function IncludesList({ className, heading, items }: IIncludesListProps) {
  const ref = useRef<HTMLUListElement>(null)
  const entrance = useBelowFoldEntrance(ref, { amount: 0.4 })

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h3 className="font-geist-mono text-xs leading-[1.25] font-normal text-gray-50 uppercase">
        {heading}
      </h3>
      <ul
        ref={ref}
        className="pricing-includes flex flex-col gap-3"
        data-draw={entrance === "hidden" ? "wait" : "play"}
      >
        {items.map(({ label, showChannels }, index) => (
          <li
            key={label}
            className="flex items-center gap-2.5 text-sm leading-[1.25] tracking-[-0.01em] text-foreground/80"
          >
            <CheckIcon
              className="pricing-check shrink-0 text-foreground"
              style={{ "--i": index } as CSSProperties}
              aria-hidden
            />
            {label}
            {showChannels && <ChannelBadges size="sm" />}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default IncludesList

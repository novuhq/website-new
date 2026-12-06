import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

import { StatValue } from "../stat-value"
import { CELL_PADDING, GLOW_CELL } from "./constants"
import type { IComplianceStat } from "./types"

export function StatCell({
  className,
  stat,
  ...props
}: ComponentProps<"div"> & { stat: IComplianceStat }) {
  return (
    <div
      className={cn(
        // A label/value row on mobile, value over label from md.
        "flex items-center justify-between gap-6 md:flex-col-reverse md:items-start md:justify-start md:gap-4",
        GLOW_CELL,
        CELL_PADDING,
        className
      )}
      {...props}
    >
      <dt className="max-w-40 font-mono text-xs leading-snug tracking-tight text-gray-60 uppercase md:max-w-none md:leading-none">
        {stat.label}
      </dt>
      <dd className="shrink-0 text-4xl leading-none font-normal tracking-plus-tight text-foreground md:text-5xl lg:text-[3.5rem]">
        <StatValue
          value={stat.value}
          decimals={stat.decimals}
          suffix={stat.suffix}
        />
      </dd>
    </div>
  )
}

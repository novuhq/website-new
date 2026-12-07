import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"

import { PRICING_CONTAINER } from "../container"
import SectionHeader from "../section-header"
import { HostCard, HostLink, HostRow } from "./host-card"
import type { IHostingProps } from "./types"

const HEADING_ID = "pricing-hosting-heading"

/** Dashed outline grouping the options that run in the same place. */
function Zone({
  className,
  label,
  aside,
  delay,
  children,
}: {
  className?: string
  label: string
  /** Sits opposite the label, e.g. a link comparing the zone's options. */
  aside?: ReactNode
  delay?: number
  children: ReactNode
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4 rounded-[1.25rem] border border-dashed border-gray-20 px-3 pt-4.5 pb-3",
        className
      )}
      delay={delay}
    >
      <div className="flex min-h-5 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3">
        <p className="font-geist-mono text-xs leading-none tracking-wider text-gray-50 uppercase">
          {label}
        </p>
        {aside}
      </div>
      {children}
    </Reveal>
  )
}

/** "Our cloud or yours": Novu Cloud, enterprise self-hosted and open source. */
function Hosting({
  className,
  title,
  subtitle,
  description,
  cloud,
  own,
}: IHostingProps) {
  return (
    <section
      className={cn("font-inter", className)}
      aria-labelledby={HEADING_ID}
    >
      <div className={PRICING_CONTAINER}>
        <SectionHeader
          title={title}
          subtitle={subtitle}
          description={description}
          descriptionClassName="max-w-115"
          headingId={HEADING_ID}
        />
        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[25.1875rem_minmax(0,1fr)]">
          <Zone label={cloud.label}>
            <HostCard className="flex-1" option={cloud.option} />
          </Zone>
          <Zone
            label={own.label}
            aside={<HostLink link={own.compare} />}
            delay={80}
          >
            <div className="flex flex-1 flex-col gap-3">
              <HostCard
                className="flex-1"
                option={own.selfHosted}
                layout="split"
              />
              <HostRow option={own.openSource} />
            </div>
          </Zone>
        </div>
      </div>
    </section>
  )
}

export default Hosting

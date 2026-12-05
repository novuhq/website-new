import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"

import Annotation from "../annotation"
import { PRICING_CONTAINER } from "../container"
import SectionHeader from "../section-header"
import HostCard from "./host-card"
import type { IHostingProps } from "./types"

const HEADING_ID = "pricing-hosting-heading"

/** "Our cloud or yours": Novu Cloud, open source and enterprise self-hosted. */
function Hosting({
  className,
  title,
  subtitle,
  description,
  annotation,
  options,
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
        <div className="relative mt-10 lg:mt-14">
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {options.map((option, index) => (
              // The list item wraps Reveal rather than the other way round:
              // merging Reveal onto a server-rendered child drops the card
              // when that child is still streaming in.
              <li key={option.id}>
                <Reveal className="h-full" delay={index * 80}>
                  <HostCard option={option} />
                </Reveal>
              </li>
            ))}
          </ul>
          <Annotation side="right" className="top-46">
            {annotation.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Annotation>
        </div>
      </div>
    </section>
  )
}

export default Hosting

import { cn } from "@/lib/utils"

import { PRICING_CONTAINER } from "../container"
import SectionHeader from "../section-header"
import ComparisonTable from "./comparison-table"
import type { IBuildVsBuyProps } from "./types"

const HEADING_ID = "pricing-build-vs-buy-heading"

/** "Focus on your core product": what you'd build yourself vs. with Novu. */
function BuildVsBuy({
  className,
  title,
  subtitle,
  description,
  annotation,
  columns,
  srLabels,
  rows,
  tallyLabel,
}: IBuildVsBuyProps) {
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
        <ComparisonTable
          className="mt-10 lg:mt-14"
          labelledBy={HEADING_ID}
          annotation={annotation}
          columns={columns}
          srLabels={srLabels}
          rows={rows}
          tallyLabel={tallyLabel}
        />
      </div>
    </section>
  )
}

export default BuildVsBuy

import { Fragment } from "react"

import { cn } from "@/lib/utils"

import { PRICING_CONTAINER } from "../container"
import SectionHeader from "../section-header"
import RunFlow from "./run-flow"
import type { IWorkflowRunProps } from "./types"

import "@/styles/pricing-workflow-run.css"

const HEADING_ID = "workflow-run-heading"

/**
 * "Pay per workflow run. Not per message." One run plays across every
 * channel while the message count climbs and the run count stays at 1.
 */
function WorkflowRun({
  className,
  eyebrow,
  title,
  subtitle,
  description,
  stepsLabel,
  steps,
  counter,
}: IWorkflowRunProps) {
  return (
    // The strip is full-bleed; clipping here keeps the page from scrolling
    // sideways.
    <section
      className={cn("workflow-run overflow-x-clip font-inter", className)}
      aria-labelledby={HEADING_ID}
    >
      <div className={PRICING_CONTAINER}>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          headingId={HEADING_ID}
          descriptionClassName="text-[0.9375rem] leading-[1.375rem] md:text-[0.9375rem] md:leading-[1.375rem] lg:text-right"
          description={description.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && " "}
              <span className="lg:block">{line}</span>
            </Fragment>
          ))}
        />
        <RunFlow steps={steps} counter={counter} label={stepsLabel} />
      </div>
    </section>
  )
}

export default WorkflowRun

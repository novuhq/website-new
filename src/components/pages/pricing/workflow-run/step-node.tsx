import type { CSSProperties } from "react"
import StatusMark from "@/svgs/pages/pricing/workflow-run/status-mark.inline.svg"

import { cn } from "@/lib/utils"

import { CHANNEL_ICONS, CONNECTORS } from "./constants"
import type { IWorkflowRunStep, TWorkflowRunChannel } from "./types"

export type TStepState = "pending" | "done"

interface IStepNodeProps {
  step: IWorkflowRunStep
  /** Channel of the step before, for the connector that leads in. */
  previousChannel?: TWorkflowRunChannel
  state: TStepState
}

/**
 * One step of the run: its incoming connector, then the node card with the
 * status chip above it. Every visual change between "pending" and "done" is a
 * CSS transition keyed off `data-state`, so the run timeline only flips that
 * attribute.
 */
function StepNode({ step, previousChannel, state }: IStepNodeProps) {
  const Icon = CHANNEL_ICONS[step.channel]
  const Connector = previousChannel
    ? CONNECTORS[`${previousChannel}:${step.channel}`]
    : undefined

  return (
    <li
      className="workflow-run-step flex shrink-0 snap-center items-center"
      data-state={state}
      style={
        {
          "--channel": `var(--workflow-run-${step.channel})`,
        } as CSSProperties
      }
    >
      {Connector && (
        // Above both nodes, so its end dots sit whole on their edges.
        <span
          className="workflow-run-dim relative z-10 h-3 w-11 shrink-0"
          aria-hidden
        >
          <Connector className="workflow-run-connector absolute top-0" />
        </span>
      )}

      <div className="workflow-run-node relative flex w-53 flex-col gap-1 border border-transparent p-1">
        <span className="workflow-run-node-surface" aria-hidden />
        <span
          className="workflow-run-node-border"
          data-tone="idle"
          aria-hidden
        />
        <span
          className="workflow-run-node-border"
          data-tone="lit"
          aria-hidden
        />

        {step.tab && (
          <span className="workflow-run-tab absolute bottom-full left-2 text-[0.625rem] leading-normal font-medium tracking-[0.04em] text-gray-60 uppercase">
            {step.tab}
          </span>
        )}

        <div className="relative flex items-center gap-2.25 p-1.5">
          <span className="workflow-run-icon size-6 shrink-0 overflow-hidden rounded">
            <Icon className="size-6" aria-hidden />
          </span>
          <p className="text-[0.8125rem] leading-normal font-medium whitespace-nowrap text-foreground">
            {step.name}
          </p>
        </div>

        <div className="relative rounded-[0.4375rem] bg-white/4 px-2.5 py-2">
          <p
            className={cn(
              "text-xs leading-normal whitespace-nowrap text-gray-60",
              step.channel === "trigger" && "font-geist-mono"
            )}
          >
            {step.detail}
          </p>
        </div>

        <span className="workflow-run-dim absolute -top-7.25 -right-px">
          <span className="workflow-run-chip flex items-center rounded-md border text-[0.6875rem] leading-normal font-medium">
            <StatusMark className="workflow-run-mark shrink-0" aria-hidden />
            {step.status}
          </span>
        </span>
      </div>
    </li>
  )
}

export default StepNode

"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import gridImage from "@/images/pages/pricing/workflow-run/grid.svg"
import { useReducedMotion } from "motion/react"

import RunCounter from "./run-counter"
import StepNode from "./step-node"
import type { IWorkflowRunCounter, IWorkflowRunStep } from "./types"
import { useRunTimeline } from "./use-run-timeline"

interface IRunFlowProps {
  steps: IWorkflowRunStep[]
  counter: IWorkflowRunCounter
  /** Accessible name for the list of steps. */
  label: string
}

/**
 * The run: a full-bleed strip of steps over a static dot grid, then the run
 * count. Below `xl` the strip scrolls sideways: it opens on its middle steps
 * and follows the run while it plays. From `xl` it's centered and clipped,
 * like the design.
 */
function RunFlow({ steps, counter, label }: IRunFlowProps) {
  const stripRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  // Any scroll input hands the strip back to the visitor until the next replay.
  const isFollowingRef = useRef(true)
  const prefersReducedMotion = useReducedMotion()
  const [isScrollable, setIsScrollable] = useState(false)
  const messageSteps = useMemo(
    () => steps.map((step) => step.countsAsMessage),
    [steps]
  )
  const { snapshot, settled, isPlaying, replay } = useRunTimeline(
    stripRef,
    messageSteps
  )

  // Open the scrolling strip on its middle steps, and only make it a tab stop
  // while it actually scrolls.
  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return

    let lastWidth = 0
    const observer = new ResizeObserver(() => {
      const canScroll =
        getComputedStyle(strip).overflowX === "auto" &&
        strip.scrollWidth > strip.clientWidth

      setIsScrollable(canScroll)
      if (canScroll && strip.clientWidth !== lastWidth) {
        strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) / 2
      }
      lastWidth = strip.clientWidth
    })

    observer.observe(strip)
    return () => observer.disconnect()
  }, [])

  // While the run plays in a scrolling strip, bring the step that just ran to
  // the middle so the run never plays out of sight.
  useEffect(() => {
    const strip = stripRef.current
    const step = listRef.current?.children[Math.max(snapshot.resolved - 1, 0)]

    if (
      !strip ||
      !step ||
      !isPlaying ||
      !isScrollable ||
      !isFollowingRef.current ||
      prefersReducedMotion
    ) {
      return
    }

    const stepBox = step.getBoundingClientRect()
    const stripBox = strip.getBoundingClientRect()

    strip.scrollTo({
      left:
        strip.scrollLeft +
        stepBox.left -
        stripBox.left -
        (strip.clientWidth - stepBox.width) / 2,
      behavior: "smooth",
    })
  }, [snapshot.resolved, isPlaying, isScrollable, prefersReducedMotion])

  const stopFollowing = () => {
    isFollowingRef.current = false
  }

  const handleReplay = () => {
    isFollowingRef.current = true
    replay()
  }

  return (
    <div className="relative mt-12 pb-5.5">
      <Image
        className="pointer-events-none absolute top-0 left-1/2 max-w-none -translate-x-1/2 select-none"
        src={gridImage}
        width={1216}
        height={236}
        alt=""
        aria-hidden
      />

      <div
        ref={stripRef}
        className="workflow-run-strip relative left-1/2 w-screen -translate-x-1/2 snap-x snap-proximity overflow-x-auto overflow-y-hidden pt-11 focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-gray-40 xl:overflow-hidden"
        tabIndex={isScrollable ? 0 : undefined}
        role={isScrollable ? "region" : undefined}
        aria-label={isScrollable ? label : undefined}
        onPointerDown={stopFollowing}
        onWheel={stopFollowing}
        onKeyDown={stopFollowing}
      >
        <div className="workflow-run-track w-max xl:relative xl:left-1/2 xl:-translate-x-1/2">
          <ol
            ref={listRef}
            className="workflow-run-steps flex"
            aria-label={label}
          >
            {steps.map((step, index) => (
              <StepNode
                key={step.key}
                step={step}
                previousChannel={steps[index - 1]?.channel}
                state={index < snapshot.resolved ? "done" : "pending"}
              />
            ))}
          </ol>
          {/* Spans the whole run: every step above it is one run. */}
          <div
            className="mt-5.5 h-2.5 border-x border-b border-white/22"
            aria-hidden
          />
        </div>
      </div>

      <RunCounter
        labels={counter}
        messages={snapshot.messages}
        totalMessages={settled.messages}
        isStillOneRun={snapshot.isStillOneRun}
        isPlaying={isPlaying}
        onReplay={handleReplay}
      />
    </div>
  )
}

export default RunFlow

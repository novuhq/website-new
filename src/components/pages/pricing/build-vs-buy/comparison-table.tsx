"use client"

import { useEffect, useId, useRef, useState, type CSSProperties } from "react"
import CheckIcon from "@/svgs/pages/pricing/build-vs-buy/check.inline.svg"
import NovuMark from "@/svgs/pages/pricing/build-vs-buy/novu-mark.inline.svg"
import XMarkIcon from "@/svgs/pages/pricing/build-vs-buy/x-mark.inline.svg"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"

import Annotation from "../annotation"
import ChannelLogos from "./channel-logos"
import { FLIPPED_JOB_ICONS, JOB_ICONS } from "./constants"
import type { IBuildVsBuyProps } from "./types"

import "@/styles/pricing-build-vs-buy.css"

type TComparisonTableProps = Pick<
  IBuildVsBuyProps,
  "annotation" | "columns" | "srLabels" | "rows" | "tallyLabel"
> & {
  className?: string
  /** The section heading, which names the table. */
  labelledBy: string
}

// Figma columns are 416 / 400 / 400 of 1216px.
const COL_JOB = "lg:w-[34.2105%]"
const COL_REST = "lg:w-[32.8947%]"
// Below lg every row is a stacked block: job, then the two outcomes indented
// under the job name (28px tile + 12px gap).
const CELL = "max-lg:block lg:py-4.5 lg:pr-5 lg:pl-7 lg:align-middle"
const OUTCOME_CELL = "max-lg:pl-10"
const HEAD_CELL =
  "py-3.5 pr-5 pl-7 text-left align-middle font-geist-mono text-xs leading-[normal] font-normal uppercase"
const DIVIDER = "border-b border-gray-20/70"
// Single lines center on the 20px line box; wrapped copy keeps the mark on
// the first line.
const MARK = "mt-0.75 shrink-0"
const COUNT_STEP_MS = 60

/** The comparison itself, plus the tally easter egg under it. */
function ComparisonTable({
  className,
  labelledBy,
  annotation,
  columns,
  srLabels,
  rows,
  tallyLabel,
}: TComparisonTableProps) {
  const tableRef = useRef<HTMLTableElement>(null)
  const entrance = useBelowFoldEntrance(tableRef, { amount: 0.25 })
  const prefersReducedMotion = useReducedMotion()
  const tallyId = useId()
  const total = rows.length
  const [isTallyOpen, setIsTallyOpen] = useState(false)
  const [count, setCount] = useState(0)
  const hasCountedRef = useRef(false)

  // Counts up once, the first time the tally opens; after that it just shows.
  useEffect(() => {
    if (!isTallyOpen || hasCountedRef.current) return
    hasCountedRef.current = true

    if (prefersReducedMotion) {
      setCount(total)
      return
    }

    const interval = window.setInterval(() => {
      setCount((current) => {
        const next = Math.min(current + 1, total)
        if (next === total) window.clearInterval(interval)
        return next
      })
    }, COUNT_STEP_MS)

    return () => window.clearInterval(interval)
  }, [isTallyOpen, prefersReducedMotion, total])

  return (
    <div className={cn("relative", className)}>
      <Annotation side="left" className="top-14.5">
        {annotation.map((line, index) => (
          <span key={line} className="block">
            {line}
            {index < annotation.length - 1 && " "}
          </span>
        ))}
      </Annotation>

      {/* The raised "with Novu" column: a card behind the last column that
          overhangs the table by 14px top and bottom. */}
      <div
        className="pointer-events-none absolute -inset-y-3.5 right-0 hidden w-[calc(32.8947%+4px)] rounded-[14px] border border-[#30313a] bg-linear-to-b from-[#17181d] to-[#0f1013] lg:block"
        aria-hidden
      />

      <table
        ref={tableRef}
        className="bvb-table relative w-full border-collapse max-lg:block lg:table-fixed"
        aria-labelledby={labelledBy}
        data-entrance={entrance}
        // Explicit roles: below lg the table is restyled to blocks, which
        // drops its implicit semantics in some browsers.
        role="table"
      >
        <colgroup>
          <col className={COL_JOB} />
          <col className={COL_REST} />
          <col className={COL_REST} />
        </colgroup>
        <thead className="max-lg:hidden">
          <tr className={DIVIDER}>
            <th scope="col" className={cn(HEAD_CELL, "text-gray-50")}>
              {columns.job}
            </th>
            <th scope="col" className={cn(HEAD_CELL, "text-gray-50")}>
              {/* A quiet easter egg: tallies what you would own. The hit
                  area grows to 44px without moving the header. */}
              <button
                type="button"
                className="relative cursor-pointer rounded-sm text-left uppercase transition-colors duration-200 before:absolute before:-inset-x-2 before:-inset-y-4 before:content-[''] hover:text-gray-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-3/85"
                aria-expanded={isTallyOpen}
                aria-controls={tallyId}
                onClick={() => setIsTallyOpen((isOpen) => !isOpen)}
              >
                {columns.build}
              </button>
            </th>
            <th scope="col" className={cn(HEAD_CELL, "text-white")}>
              <span className="flex items-center gap-2">
                <NovuMark className="shrink-0" aria-hidden />
                {columns.novu}
              </span>
            </th>
          </tr>
        </thead>
        <tbody
          role="rowgroup"
          className="max-lg:block max-lg:border-t max-lg:border-gray-20/70"
        >
          {rows.map((row, index) => {
            const JobIcon = JOB_ICONS[row.icon]

            return (
              <tr
                key={row.icon}
                role="row"
                className={cn(
                  "bvb-row max-lg:block max-lg:py-5",
                  DIVIDER,
                  "last:border-b-0 max-lg:last:border-b"
                )}
                style={{ "--bvb-row": index } as CSSProperties}
              >
                <th
                  scope="row"
                  role="rowheader"
                  className={cn(CELL, "text-left font-medium text-white")}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg">
                      <JobIcon
                        className={cn(
                          "bvb-job-icon opacity-60",
                          FLIPPED_JOB_ICONS.has(row.icon) && "-scale-y-100"
                        )}
                        aria-hidden
                      />
                    </span>
                    <span className="text-sm text-pretty">{row.job}</span>
                  </span>
                </th>
                <td
                  role="cell"
                  className={cn(CELL, OUTCOME_CELL, "max-lg:mt-2")}
                >
                  <span className="flex items-start gap-2.5">
                    <XMarkIcon className={cn("bvb-x", MARK)} aria-hidden />
                    <span className="bvb-build text-sm text-pretty text-[#6b6d78]">
                      <span className="sr-only">{srLabels.build} </span>
                      <span className="bvb-strike">{row.build}</span>
                    </span>
                  </span>
                </td>
                <td
                  role="cell"
                  className={cn(CELL, OUTCOME_CELL, "max-lg:mt-1.5")}
                >
                  <span className="flex items-start gap-2.5">
                    <CheckIcon className={cn("bvb-check", MARK)} aria-hidden />
                    <span className="bvb-novu flex flex-wrap items-start gap-x-2.5 gap-y-1 text-sm font-medium text-pretty text-white">
                      <span>
                        <span className="sr-only">{srLabels.novu} </span>
                        {row.novu}
                      </span>
                      {row.hasChannelLogos && (
                        <ChannelLogos className="mt-px" />
                      )}
                    </span>
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* The tally's line is always reserved so opening it moves nothing.
          It sits under the "you build" column it belongs to. */}
      <p
        id={tallyId}
        className={cn(
          "mt-6 hidden h-4 pl-[calc(34.2105%+1.75rem)] font-geist-mono text-xs leading-4 text-gray-50 transition-[opacity,visibility] duration-200 motion-reduce:transition-none lg:block",
          isTallyOpen ? "opacity-100" : "invisible opacity-0"
        )}
        aria-live="polite"
      >
        {isTallyOpen && (
          <>
            <span className="tabular-nums" aria-hidden>
              {count}
            </span>
            <span className="sr-only">{total}</span> {tallyLabel}
          </>
        )}
      </p>
    </div>
  )
}

export default ComparisonTable

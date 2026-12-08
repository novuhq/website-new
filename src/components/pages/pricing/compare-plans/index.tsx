"use client"

import { useState } from "react"
import Image from "next/image"
import {
  COMPARE_GROUPS,
  COMPARE_PLANS,
  type ICompareRow,
  type TCompareGroupIcon,
  type TCompareValue,
} from "@/data/pages/pricing/compare-plans"
import {
  PLAN_IDS,
  PLANS,
  type IPlan,
  type TPlanId,
} from "@/data/pages/pricing/plans"
import {
  BadgeCheck,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Component,
  Globe,
  Layers,
  LockKeyhole,
  MessagesSquare,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { REGION_FLAGS } from "@/components/pages/home/compliance/constants"
import MagicBento from "@/components/pages/home/magic-bento"
import Annotation from "@/components/pages/pricing/annotation"
import BrandMarks from "@/components/pages/pricing/brand-marks"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"
import PlanCta from "@/components/pages/pricing/plan-cta"
import SectionHeader from "@/components/pages/pricing/section-header"

import PlanPrice from "./plan-price"

import "@/styles/pricing-compare.css"

const GROUP_ICONS = {
  platform: Layers,
  channels: MessagesSquare,
  workflow: Workflow,
  agents: Bot,
  components: Component,
  security: LockKeyhole,
  compliance: BadgeCheck,
  residency: Globe,
  hosting: Server,
} satisfies Record<TCompareGroupIcon, LucideIcon>

/** The row the "Never priced per user." note points at. */
const ANNOTATED_ROW = "Subscribers"

const HEADING_ID = "pricing-compare-heading"

/** Below lg only one plan column shows; the arrows step through them. */
const DEFAULT_MOBILE_PLAN: TPlanId = "pro"

/**
 * The header (cells on desktop, one block on mobile) sticks under the site
 * header; the fade below them lets rows
 * dissolve as they slide underneath instead of being cut off.
 */
const STICKY_HEAD =
  "sticky top-16 z-20 bg-black pt-4 pb-5 align-bottom after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-10 after:bg-linear-to-b after:from-black after:to-transparent"

/** Joins the cursor line glow (see MagicBento and pricing-compare.css). */
const ROW_CELL =
  "magic-bento-card h-11.5 border-t border-transparent py-2 leading-snug"

function CompareValue({ value }: { value: TCompareValue }) {
  if (value === true) {
    return (
      <>
        <Check
          className="size-3.5 text-foreground"
          strokeWidth={1.2}
          aria-hidden
        />
        <span className="sr-only">Included</span>
      </>
    )
  }

  if (value === false) {
    return (
      <>
        <span className="block h-px w-2.5 bg-gray-4" aria-hidden />
        <span className="sr-only">Not included</span>
      </>
    )
  }

  return <>{value}</>
}

function RowLabel({ row }: { row: ICompareRow }) {
  const text = (
    <>
      {row.label}
      {row.footnote}
    </>
  )

  return (
    <span className="flex items-center gap-2">
      {row.flag && (
        <Image
          className="h-3.5 w-auto shrink-0 rounded-xs ring-1 ring-white/10"
          src={REGION_FLAGS[row.flag]}
          alt=""
          loading="lazy"
        />
      )}
      {row.hint ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <span
              // Focusable so keyboard users can open the hint too.
              tabIndex={0}
              className="cursor-help underline decoration-gray-40 decoration-dotted underline-offset-4"
            >
              {text}
            </span>
          </TooltipTrigger>
          <TooltipContent sideOffset={8}>{row.hint}</TooltipContent>
        </Tooltip>
      ) : (
        <span>{text}</span>
      )}
      {row.marks && <BrandMarks marks={row.marks} />}
    </span>
  )
}

/** A plan's name and price, as the table's column heading. */
function PlanHeading({ plan }: { plan: IPlan }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-base font-medium text-foreground">
        {plan.name}
        {plan.isRecommended && (
          <span className="rounded-sm bg-[rgb(75_115_236/0.16)] px-1.5 py-0.5 text-xs font-medium text-[#7c9cff]">
            Recommended
          </span>
        )}
      </p>
      <p className="mt-1.5 h-5 text-sm leading-5 whitespace-nowrap text-gray-50">
        <PlanPrice plan={plan} />
      </p>
    </div>
  )
}

/** "Compare plans." Every limit and feature, plan by plan. */
function ComparePlans({ className }: { className?: string }) {
  const [mobilePlan, setMobilePlan] = useState<TPlanId>(DEFAULT_MOBILE_PLAN)
  const [noteLine1, noteLine2] = COMPARE_PLANS.annotation
  const selectedPlan = PLANS.find((plan) => plan.id === mobilePlan) ?? PLANS[0]

  /** Moves to the neighbouring plan, wrapping at either end. */
  const stepMobilePlan = (step: 1 | -1) => {
    const index = PLAN_IDS.indexOf(mobilePlan)

    setMobilePlan(PLAN_IDS[(index + step + PLAN_IDS.length) % PLAN_IDS.length])
  }

  /** Hides every plan column but the picked one below lg. */
  const planCellClass = (planId: TPlanId) =>
    planId !== mobilePlan && "max-lg:hidden"

  return (
    <section
      className={cn(PRICING_CONTAINER, "relative", className)}
      aria-labelledby={HEADING_ID}
    >
      <SectionHeader
        headingId={HEADING_ID}
        title={COMPARE_PLANS.title}
        subtitle={COMPARE_PLANS.subtitle}
      />

      <Reveal className="mt-10 lg:mt-14">
        <MagicBento
          className="pricing-compare"
          particles={false}
          spotlight={false}
        >
          <div className={cn(STICKY_HEAD, "flex items-end lg:hidden")}>
            <div
              className="flex w-1/2 gap-2"
              role="group"
              aria-label="Plan to show"
            >
              <Button
                variant="secondary"
                size="icon"
                type="button"
                onClick={() => stepMobilePlan(-1)}
                aria-label="Previous plan"
              >
                <ChevronLeft strokeWidth={1.2} aria-hidden />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                type="button"
                onClick={() => stepMobilePlan(1)}
                aria-label="Next plan"
              >
                <ChevronRight strokeWidth={1.2} aria-hidden />
              </Button>
            </div>
            <div className="flex w-1/2 flex-col gap-4" aria-live="polite">
              <PlanHeading plan={selectedPlan} />
              <PlanCta plan={selectedPlan} clickLocation="pricing_compare" />
            </div>
          </div>
          <table className="w-full border-separate border-spacing-0 text-left text-sm">
            <caption className="sr-only">
              Features and limits for each plan
            </caption>
            <thead className="max-lg:hidden">
              <tr>
                <td className={cn(STICKY_HEAD, "w-104")} />
                {PLANS.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                    className={cn(STICKY_HEAD, "w-50 font-normal")}
                  >
                    <div className="flex w-44 flex-col gap-4">
                      <PlanHeading plan={plan} />
                      <PlanCta plan={plan} clickLocation="pricing_compare" />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {COMPARE_GROUPS.map((group) => {
              const GroupIcon = GROUP_ICONS[group.icon]

              return (
                <tbody key={group.title}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={PLANS.length + 1}
                      className="pt-10 pb-3 font-normal"
                    >
                      <span className="flex items-center gap-2.5 font-geist-mono text-xs leading-none text-gray-50 uppercase">
                        <GroupIcon
                          className="size-3.5"
                          strokeWidth={1.2}
                          aria-hidden
                        />
                        {group.title}
                      </span>
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="group">
                      <th
                        scope="row"
                        className={cn(
                          ROW_CELL,
                          "pr-4 font-normal text-[#c7c8cf] transition-colors duration-300 group-hover:text-foreground max-lg:w-1/2",
                          row.label === ANNOTATED_ROW && "relative"
                        )}
                      >
                        <RowLabel row={row} />
                        {row.label === ANNOTATED_ROW && (
                          <Annotation side="left" className="inset-y-0">
                            {noteLine1}
                            <br />
                            {noteLine2}
                          </Annotation>
                        )}
                      </th>
                      {PLANS.map((plan) => (
                        <td
                          key={plan.id}
                          className={cn(
                            ROW_CELL,
                            "whitespace-nowrap text-white/90",
                            planCellClass(plan.id)
                          )}
                        >
                          <CompareValue
                            value={row.values[PLAN_IDS.indexOf(plan.id)]}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              )
            })}
          </table>
        </MagicBento>

        {COMPARE_PLANS.footnotes.map((note) => (
          <p key={note} className="pt-2 text-[0.8125rem] text-gray-50">
            {note}
          </p>
        ))}
      </Reveal>
    </section>
  )
}

export default ComparePlans

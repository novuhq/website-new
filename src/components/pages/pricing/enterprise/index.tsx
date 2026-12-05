import type { ReactNode } from "react"
import { ROUTE } from "@/constants/routes"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Link } from "@/components/ui/link"
import { Reveal } from "@/components/ui/reveal"
import BookADemoSchedulingButton from "@/components/pages/book-a-demo/scheduling-button"
import { CertificationSeals } from "@/components/pages/home/compliance/certification-seals"
import {
  FEATURE_ICONS,
  GLOW_CELL,
} from "@/components/pages/home/compliance/constants"
import { IconCell } from "@/components/pages/home/compliance/icon-cell"
import { RegionList } from "@/components/pages/home/compliance/region-list"
import type { TComplianceFeatureKey } from "@/components/pages/home/compliance/types"
import MagicBento from "@/components/pages/home/magic-bento"

import { PRICING_CONTAINER } from "../container"
import type { IEnterpriseProps } from "./types"
// The panel's line glow comes from the home compliance section.
import "@/styles/compliance.css"

const HEADING_ID = "pricing-enterprise-heading"

// Dividers for a two-by-two grid: one column on mobile, two from sm.
const CELL_DIVIDERS = [
  "border-b sm:border-r",
  "border-b",
  "border-b sm:border-r sm:border-b-0",
  "",
]

/**
 * "Ready for your security review." The home compliance section's cells in a
 * compact form: the pitch on the left, the four trust points beside it.
 * Hosting models have their own section on this page, so they're left out.
 */
function Enterprise({
  className,
  eyebrow,
  title,
  description,
  certifications,
  regions,
  features,
  callAction,
}: IEnterpriseProps) {
  // Real marks in place of the icon, so the cell reads at a glance.
  const featureMedia: Partial<Record<TComplianceFeatureKey, ReactNode>> = {
    certified: <CertificationSeals certifications={certifications} />,
    residency: <RegionList regions={regions} />,
  }

  return (
    <section
      className={cn("font-inter", className)}
      aria-labelledby={HEADING_ID}
    >
      <div
        className={cn(
          PRICING_CONTAINER,
          "grid gap-10 lg:grid-cols-3 lg:items-center lg:gap-0"
        )}
      >
        <Reveal className="flex flex-col items-start lg:pr-10">
          <p className="font-geist-mono text-xs leading-none tracking-wider text-gray-50 uppercase">
            {eyebrow}
          </p>
          <h2
            id={HEADING_ID}
            className="mt-4 text-[2rem] leading-[1.2] font-normal tracking-plus-tight text-balance text-foreground md:text-[2.5rem] lg:text-5xl lg:leading-[1.2]"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-normal text-pretty text-gray-60 md:text-lg md:leading-normal">
            {description}
          </p>
          <div className="mt-8 flex items-center gap-6">
            <BookADemoSchedulingButton
              variant="primary"
              size="lg"
              clickLocation={callAction.clickLocation}
              clickText={callAction.clickText}
              source={callAction.source}
            >
              {callAction.label}
            </BookADemoSchedulingButton>
            <Link
              className="group leading-none font-medium tracking-tight"
              href={ROUTE.trustPage}
              variant="white"
              data-click-location={callAction.clickLocation}
              data-click-text="trust_center"
            >
              Trust Center
              <ArrowUpRight
                className="size-4 text-gray-60 transition-[translate,color] duration-300 group-hover:text-foreground motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                strokeWidth={1.2}
                aria-hidden
              />
            </Link>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-2" delay={80}>
          {/* Line glow only: the border and dividers light up near the cursor. */}
          <MagicBento particles={false} spotlight={false}>
            <ul
              className={cn(
                "compliance-panel grid overflow-hidden rounded-xl border border-gray-20 sm:grid-cols-2",
                GLOW_CELL
              )}
            >
              {features.map((feature, index) => {
                const media = featureMedia[feature.icon]

                return (
                  <IconCell
                    key={feature.icon}
                    // Copy sits on the cell's floor, so titles line up across
                    // a row whatever sits above them.
                    className={cn(
                      CELL_DIVIDERS[index],
                      media ? "justify-between" : "lg:justify-between"
                    )}
                    icon={FEATURE_ICONS[feature.icon]}
                    media={media}
                    title={feature.title}
                    description={feature.description}
                  />
                )
              })}
            </ul>
          </MagicBento>
        </Reveal>
      </div>
    </section>
  )
}

export default Enterprise

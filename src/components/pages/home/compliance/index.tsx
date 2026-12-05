import type { ReactNode } from "react"
import { ROUTE } from "@/constants/routes"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Link } from "@/components/ui/link"
import BookADemoSchedulingButton from "@/components/pages/book-a-demo/scheduling-button"
import { BookADemoSchedulingProvider } from "@/components/pages/book-a-demo/scheduling-provider"

import MagicBento from "../magic-bento"
import { CertificationSeals } from "./certification-seals"
import {
  DEPLOYMENT_ICONS,
  FEATURE_ICONS,
  GLOW_CELL,
  revealProps,
} from "./constants"
import { IconCell } from "./icon-cell"
import { RegionList } from "./region-list"
import { StatCell } from "./stat-cell"
import { TrustCore } from "./trust-core"
import type { IComplianceProps, TComplianceFeatureKey } from "./types"

import "@/styles/compliance.css"

// The two feature columns flank the trust core: stacked on mobile, side by
// side on sm, stacked again beside the core on lg.
const FEATURE_COLUMN =
  "relative grid border-t border-gray-20 sm:grid-cols-2 lg:grid-cols-1 lg:border-t-0"
const FEATURE_DIVIDER =
  "border-b sm:border-r sm:border-b-0 lg:border-r-0 lg:border-b"
// Feature cells stretch to the trust core's height: icon top, copy bottom.
const FEATURE_CELL = "lg:min-h-52 lg:justify-between lg:gap-10"
const ROW = "relative grid divide-y divide-gray-20 border-t border-gray-20"
// Deployment copy needs the width: three columns only from lg.
const DEPLOYMENT_ROW = "lg:grid-cols-3 lg:divide-x lg:divide-y-0"
const STAT_ROW = "md:grid-cols-3 md:divide-x md:divide-y-0"

function Compliance({
  className,
  eyebrow,
  title,
  description,
  certifications,
  regions,
  features,
  deployments,
  stats,
  githubStars,
}: IComplianceProps) {
  const leftFeatures = features.slice(0, 2)
  const rightFeatures = features.slice(2, 4)
  // Real marks in place of the icon, so the cell reads at a glance.
  const featureMedia: Partial<Record<TComplianceFeatureKey, ReactNode>> = {
    certified: <CertificationSeals certifications={certifications} />,
    residency: <RegionList regions={regions} />,
  }
  const statItems = [
    stats.messages,
    {
      value: githubStars / 1000,
      decimals: 1,
      suffix: "K",
      label: stats.stars.label,
    },
    stats.contributors,
  ]

  return (
    <section
      className={cn(
        "compliance mt-24 font-inter md:mt-28 lg:mt-32 xl:mt-55",
        className
      )}
      aria-labelledby="enterprise-heading"
    >
      <div className="mx-auto w-full max-w-3xl px-5 md:px-8 lg:max-w-336">
        {/* On the panel's 3-column grid, so the copy lines up with the right
            column's text below. */}
        <header className="grid gap-6 lg:grid-cols-3 lg:items-end lg:gap-0">
          <div className="lg:col-span-2">
            <p className="font-mono text-xs leading-snug tracking-tight text-balance text-gray-60 uppercase md:leading-none">
              {eyebrow}
            </p>
            <h2
              id="enterprise-heading"
              className="mt-5 max-w-136 text-[2rem] leading-[1.125] font-normal tracking-plus-tight text-balance text-foreground md:mt-6 md:text-5xl md:leading-[1.125] xl:text-[3.5rem]"
            >
              {title}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-8 lg:px-8 lg:pb-1.5">
            <p className="max-w-121 text-base font-normal tracking-tighter text-pretty text-gray-60 md:text-lg md:leading-normal">
              {description}
            </p>
            <div className="flex items-center gap-6">
              <BookADemoSchedulingProvider utmCampaign="book_a_demo_connect">
                <BookADemoSchedulingButton
                  className="h-10.5 rounded-md px-5 text-base leading-none tracking-tight normal-case"
                  size="none"
                  clickLocation="homepage_compliance"
                  clickText="book_a_call"
                  source="book_a_demo_connect"
                >
                  Book a call
                </BookADemoSchedulingButton>
              </BookADemoSchedulingProvider>
              <Link
                className="group leading-none font-medium tracking-tight"
                href={ROUTE.trustPage}
                variant="white"
                data-click-location="homepage_compliance"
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
          </div>
        </header>

        {/* Line glow only: the border and dividers light up near the cursor. */}
        <MagicBento
          className="mt-12 md:mt-16"
          particles={false}
          spotlight={false}
        >
          <div
            className={cn(
              "compliance-panel relative overflow-hidden rounded-xl border border-gray-20 bg-[#0B0C0E]",
              GLOW_CELL
            )}
          >
            {/* Security and governance around the trust core */}
            <div className="grid lg:grid-cols-3">
              <ul
                className={cn(
                  FEATURE_COLUMN,
                  "order-2 lg:order-1 lg:border-r",
                  GLOW_CELL
                )}
              >
                {leftFeatures.map((feature, index) => (
                  <IconCell
                    key={feature.icon}
                    className={cn(FEATURE_CELL, index === 0 && FEATURE_DIVIDER)}
                    data-feature={feature.icon}
                    {...revealProps(index)}
                    icon={FEATURE_ICONS[feature.icon]}
                    media={featureMedia[feature.icon]}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
              </ul>

              <div className="relative order-1 flex items-center justify-center px-6 py-8 lg:order-2 lg:p-6">
                <TrustCore
                  className="relative max-w-88 lg:max-w-none"
                  certifications={certifications}
                />
              </div>

              <ul
                className={cn(FEATURE_COLUMN, "order-3 lg:border-l", GLOW_CELL)}
              >
                {rightFeatures.map((feature, index) => (
                  <IconCell
                    key={feature.icon}
                    className={cn(FEATURE_CELL, index === 0 && FEATURE_DIVIDER)}
                    data-feature={feature.icon}
                    {...revealProps(index)}
                    icon={FEATURE_ICONS[feature.icon]}
                    media={featureMedia[feature.icon]}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
              </ul>
            </div>

            {/* Deployment models */}
            <ul className={cn(ROW, DEPLOYMENT_ROW, GLOW_CELL)}>
              {deployments.map((deployment, index) => (
                <IconCell
                  key={deployment.key}
                  {...revealProps(2 + index)}
                  icon={DEPLOYMENT_ICONS[deployment.key]}
                  title={deployment.title}
                  description={deployment.summary}
                />
              ))}
            </ul>

            {/* Scale */}
            <dl className={cn(ROW, STAT_ROW, GLOW_CELL)}>
              {statItems.map((stat, index) => (
                <StatCell
                  key={stat.label}
                  stat={stat}
                  {...revealProps(5 + index)}
                />
              ))}
            </dl>
          </div>
        </MagicBento>
      </div>
    </section>
  )
}

export default Compliance

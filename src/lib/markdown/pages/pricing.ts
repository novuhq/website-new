import { SEO_DATA } from "@/constants/seo-data"
import { HOME_FEATURED_CUSTOMERS } from "@/data/pages/home"
import { PRICING_BUILD_VS_BUY } from "@/data/pages/pricing/build-vs-buy"
import {
  COMPARE_GROUPS,
  COMPARE_PLANS,
  type ICompareGroup,
  type TCompareValue,
} from "@/data/pages/pricing/compare-plans"
import { PRICING_CTA } from "@/data/pages/pricing/cta"
import { PRICING_ENTERPRISE } from "@/data/pages/pricing/enterprise"
import { PRICING_FAQ } from "@/data/pages/pricing/faq"
import { PRICING_HERO } from "@/data/pages/pricing/hero"
import { PRICING_HOSTING } from "@/data/pages/pricing/hosting"
import { INCLUDED, INCLUDED_FEATURES } from "@/data/pages/pricing/included"
import {
  formatPrice,
  getPlanPrice,
  PLANS,
  type IPlan,
  type TPlanCta,
} from "@/data/pages/pricing/plans"
import { PRICING_WORKFLOW_RUN } from "@/data/pages/pricing/workflow-run"

import {
  escapeMarkdownTableCell,
  escapeMarkdownText,
  formatMarkdownLink,
} from "../markdown-format"
import { bulletList, faqMarkdown, pageFromSeo } from "../page-utils"
import type { MarkdownPage } from "../types"

/** Joins the non-empty blocks of a section with a blank line between them. */
function section(...blocks: Array<string | false | null | undefined>) {
  return blocks.filter(Boolean).join("\n\n")
}

function heading(...parts: string[]) {
  return `## ${escapeMarkdownText(parts.join(" "))}`
}

function tableRow(cells: string[]) {
  return `| ${cells.join(" | ")} |`
}

function table(head: string[], rows: string[][]) {
  return [
    tableRow(head.map(escapeMarkdownTableCell)),
    tableRow(head.map(() => "---")),
    ...rows.map((cells) => tableRow(cells.map(escapeMarkdownTableCell))),
  ].join("\n")
}

function planCtaMarkdown(cta: TPlanCta) {
  return cta.kind === "link"
    ? formatMarkdownLink(cta.label, cta.href)
    : escapeMarkdownText(cta.label)
}

function planPriceText(plan: IPlan) {
  const monthly = getPlanPrice(plan, "monthly")
  const annually = getPlanPrice(plan, "annually")

  if (monthly === null || annually === null || plan.annualPrice === null) {
    return plan.customPriceLabel ?? ""
  }

  if (monthly === 0) return `${formatPrice(monthly)}${PRICING_HERO.perMonth}`

  return `${formatPrice(monthly)}${PRICING_HERO.perMonth}, or ${formatPrice(plan.annualPrice)}/year billed annually (${formatPrice(annually)}${PRICING_HERO.perMonth})`
}

function planMarkdown(plan: IPlan) {
  const card = PRICING_HERO.plans[plan.id]
  const name = plan.isRecommended
    ? `${plan.name} (${PRICING_HERO.recommended})`
    : plan.name

  return section(
    `### ${escapeMarkdownText(name)}`,
    bulletList([`Price: ${planPriceText(plan)}`, plan.note, card.runsLabel]),
    `${escapeMarkdownText(card.includesHeading)}:`,
    bulletList(card.includes.map((item) => item.label)),
    planCtaMarkdown(plan.cta)
  )
}

function compareValueText(value: TCompareValue) {
  if (typeof value === "string") return value

  return value ? "Yes" : "No"
}

function compareGroupMarkdown(group: ICompareGroup) {
  return section(
    `### ${escapeMarkdownText(group.title)}`,
    table(
      ["Feature", ...PLANS.map((plan) => plan.name)],
      group.rows.map((row) => [
        `${row.label}${row.footnote ?? ""}`,
        ...row.values.map(compareValueText),
      ])
    )
  )
}

export async function getPricing(
  pathname: string
): Promise<MarkdownPage | null> {
  if (pathname !== "/pricing") return null

  const { selfHosted } = PRICING_HERO
  const buildVsBuy = PRICING_BUILD_VS_BUY
  const workflowRun = PRICING_WORKFLOW_RUN
  const messageCount = workflowRun.steps.filter(
    (step) => step.countsAsMessage
  ).length

  const body = section(
    section(
      escapeMarkdownText(`${PRICING_HERO.title} ${PRICING_HERO.titleMuted}`),
      escapeMarkdownText(PRICING_HERO.description),
      bulletList([...PRICING_HERO.perks])
    ),
    section("## Plans", ...PLANS.map(planMarkdown)),
    section(
      heading(selfHosted.title, selfHosted.titleMuted),
      bulletList(
        selfHosted.specs.map(
          (spec) =>
            `${spec.label}: ${spec.values.map((value) => value.label).join(", ")}`
        )
      )
    ),
    section(
      heading(INCLUDED.title, INCLUDED.subtitle),
      escapeMarkdownText(INCLUDED.description),
      bulletList(
        INCLUDED_FEATURES.map(
          (feature) => `${feature.title}: ${feature.description}`
        )
      )
    ),
    section(
      heading(COMPARE_PLANS.title, COMPARE_PLANS.subtitle),
      ...COMPARE_GROUPS.map(compareGroupMarkdown),
      ...COMPARE_PLANS.footnotes.map(escapeMarkdownText)
    ),
    section(
      heading(buildVsBuy.title, buildVsBuy.subtitle),
      escapeMarkdownText(buildVsBuy.description),
      table(
        [
          buildVsBuy.columns.job,
          buildVsBuy.columns.build,
          buildVsBuy.columns.novu,
        ],
        buildVsBuy.rows.map((row) => [row.job, row.build, row.novu])
      )
    ),
    section(
      heading(PRICING_HOSTING.title, PRICING_HOSTING.subtitle),
      escapeMarkdownText(PRICING_HOSTING.description),
      ...[PRICING_HOSTING.cloud.option, PRICING_HOSTING.own.selfHosted].map(
        (option) =>
          section(
            `### ${escapeMarkdownText(`${option.title} (${option.eyebrow})`)}`,
            escapeMarkdownText(option.description),
            option.featuresLabel &&
              `${escapeMarkdownText(option.featuresLabel)}:`,
            bulletList(option.features.map((feature) => feature.label)),
            option.cta.kind === "link"
              ? formatMarkdownLink(option.cta.label, option.cta.href)
              : escapeMarkdownText(option.cta.label)
          )
      ),
      section(
        `### ${escapeMarkdownText(`${PRICING_HOSTING.own.openSource.title} (${PRICING_HOSTING.own.openSource.eyebrow})`)}`,
        escapeMarkdownText(PRICING_HOSTING.own.openSource.description),
        formatMarkdownLink(
          PRICING_HOSTING.own.openSource.link.label,
          PRICING_HOSTING.own.openSource.link.href
        )
      ),
      formatMarkdownLink(
        PRICING_HOSTING.own.compare.label,
        PRICING_HOSTING.own.compare.href
      )
    ),
    section(
      heading(PRICING_ENTERPRISE.title),
      escapeMarkdownText(PRICING_ENTERPRISE.description),
      bulletList(
        PRICING_ENTERPRISE.features.map(
          (feature) => `${feature.title}: ${feature.description}`
        )
      )
    ),
    section(
      heading(HOME_FEATURED_CUSTOMERS.title),
      ...HOME_FEATURED_CUSTOMERS.items.map(
        (item) =>
          `> ${escapeMarkdownText(item.quote)}\n>\n> ${escapeMarkdownText(`${item.authorName}, ${item.authorPosition}, ${item.company}`)}`
      )
    ),
    section(
      heading(workflowRun.title, workflowRun.subtitle),
      escapeMarkdownText(workflowRun.description.join(" ")),
      bulletList(
        workflowRun.steps.map(
          (step) => `${step.name}: ${step.detail} (${step.status})`
        )
      ),
      escapeMarkdownText(
        `${workflowRun.counter.run}, ${messageCount} ${workflowRun.counter.messages}.`
      )
    ),
    faqMarkdown(PRICING_FAQ),
    section(
      heading(PRICING_CTA.title),
      escapeMarkdownText(PRICING_CTA.description),
      PRICING_CTA.plans
        .map((plan) => `- ${planCtaMarkdown(plan.cta)}`)
        .join("\n")
    )
  )

  return pageFromSeo(SEO_DATA.pricing, body, false)
}

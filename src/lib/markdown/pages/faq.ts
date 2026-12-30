import { SEO_DATA } from "@/constants/seo-data"
import {
  FAQ_HERO,
  FAQ_KEY_FACT_ITEMS,
  FAQ_KEY_FACTS,
  FAQ_STILL_HAVE_QUESTIONS,
  FAQ_TOPICS,
  FAQ_TOPICS_SECTION,
  type IFaqAnswer,
} from "@/data/pages/faq"

import { absoluteUrl } from "@/lib/site-url"

import { escapeMarkdownText, formatMarkdownLink } from "../markdown-format"
import { bulletList, pageFromSeo } from "../page-utils"
import type { MarkdownPage } from "../types"

/** Site paths become absolute URLs; external links stay as they are. */
function toUrl(href: string) {
  return href.startsWith("/") ? absoluteUrl(href) : href
}

/** Escapes the prose and keeps the `inline code` spans as code. */
function inlineMarkdown(text: string) {
  return text
    .split("`")
    .map((part, index) =>
      index % 2 === 1 ? `\`${part}\`` : escapeMarkdownText(part)
    )
    .join("")
}

function answerMarkdown({ lead, body, links, linkJoiner = "and" }: IFaqAnswer) {
  const closing = links
    .map((link) => formatMarkdownLink(link.label, toUrl(link.href)))
    .join(` ${linkJoiner} `)

  return `${inlineMarkdown(`${lead} ${body}`.trim())} ${closing}.`
}

export async function getFaq(pathname: string): Promise<MarkdownPage | null> {
  if (pathname !== "/faq") return null

  const keyFacts = [
    `## ${escapeMarkdownText(FAQ_KEY_FACTS.title)}`,
    bulletList(
      FAQ_KEY_FACT_ITEMS.map(
        ({ title, description }) => `${title}: ${description}`
      )
    ),
  ].join("\n\n")

  const topics = [
    `## ${escapeMarkdownText(FAQ_TOPICS_SECTION.title)}`,
    ...FAQ_TOPICS.map((topic) =>
      [
        `### ${escapeMarkdownText(topic.title)}`,
        `${escapeMarkdownText(topic.description)} More: ${formatMarkdownLink(
          topic.source.label,
          toUrl(topic.source.href)
        )}`,
        ...topic.questions.map(
          ({ question, answer }) =>
            `#### ${escapeMarkdownText(question)}\n\n${answerMarkdown(answer)}`
        ),
      ].join("\n\n")
    ),
  ].join("\n\n")

  const contact = [
    `## ${escapeMarkdownText(FAQ_STILL_HAVE_QUESTIONS.title)}`,
    formatMarkdownLink(
      FAQ_STILL_HAVE_QUESTIONS.human.label,
      toUrl(FAQ_STILL_HAVE_QUESTIONS.human.href)
    ),
  ].join("\n\n")

  return {
    ...pageFromSeo(
      SEO_DATA.faq,
      [
        escapeMarkdownText(FAQ_HERO.description),
        keyFacts,
        topics,
        contact,
      ].join("\n\n")
    ),
    updatedAt: FAQ_HERO.updatedAt,
  }
}

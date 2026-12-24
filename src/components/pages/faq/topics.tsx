import type { ComponentType, SVGProps } from "react"
import {
  FAQ_TOPICS,
  FAQ_TOPICS_SECTION,
  type IFaqTopic,
  type TFaqTopicIcon,
} from "@/data/pages/faq"
import ArrowUpRightIcon from "@/svgs/pages/faq/icons/arrow-up-right-small.inline.svg"
import CodeIcon from "@/svgs/pages/faq/icons/code.inline.svg"
import GlobeIcon from "@/svgs/pages/faq/icons/globe.inline.svg"
import GridLayoutIcon from "@/svgs/pages/faq/icons/grid-layout-small.inline.svg"
import InboxIcon from "@/svgs/pages/faq/icons/inbox.inline.svg"
import RadioIcon from "@/svgs/pages/faq/icons/radio.inline.svg"
import ShieldCheckIcon from "@/svgs/pages/faq/icons/shield-check.inline.svg"
import WebhookIcon from "@/svgs/pages/faq/icons/webhook.inline.svg"
import { Tag } from "lucide-react"

import { cn } from "@/lib/utils"
import { Link } from "@/components/ui/link"
import { Reveal } from "@/components/ui/reveal"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"
import SectionHeader from "@/components/pages/pricing/section-header"

import Answer from "./answer"

type TTopicIcon = ComponentType<SVGProps<SVGSVGElement>>

// No exported asset for the tag icon; Lucide's matches the line set.
function TagIcon(props: SVGProps<SVGSVGElement>) {
  return <Tag strokeWidth={1.75} {...props} />
}

// The tile holds a 15px icon; the shared 20px line icons scale down into it.
const ICONS = {
  grid: GridLayoutIcon,
  inbox: InboxIcon,
  radio: RadioIcon,
  webhook: WebhookIcon,
  globe: GlobeIcon,
  shield: ShieldCheckIcon,
  tag: TagIcon,
  code: CodeIcon,
} satisfies Record<TFaqTopicIcon, TTopicIcon>

const HEADING_ID = "faq-topics-heading"

function Topic({ topic }: { topic: IFaqTopic }) {
  const { id, title, description, icon, source, questions } = topic
  const Icon = ICONS[icon]
  const headingId = `faq-topic-${id}`

  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-gray-15 pt-8 pb-10 last:border-b lg:flex lg:items-start lg:gap-16"
      aria-labelledby={headingId}
    >
      <Reveal className="flex flex-col gap-5 lg:w-72 lg:shrink-0 lg:pr-6">
        <span className="flex size-10 items-center justify-center rounded-[0.625rem] border border-gray-20 bg-white/3">
          <Icon className="size-3.75 text-gray-80" aria-hidden />
        </span>
        <div className="flex flex-col gap-1.5">
          <h3
            id={headingId}
            className="text-xl leading-[1.3] tracking-[-0.02em] text-foreground"
          >
            {title}
          </h3>
          <p className="max-w-80 text-sm leading-normal text-gray-70">
            {description}
          </p>
        </div>
        <Link
          className="group gap-x-1 self-start text-sm leading-normal text-gray-70 hover:text-foreground"
          href={source.href}
          variant="clean"
          size="none"
          data-click-location="faq_topic"
          data-click-text={id}
        >
          {source.label}
          <ArrowUpRightIcon
            className="transition-transform duration-300 motion-safe:group-hover:translate-x-px motion-safe:group-hover:-translate-y-px"
            aria-hidden
          />
        </Link>
      </Reveal>

      <Reveal className="mt-8 min-w-0 flex-1 lg:mt-0" delay={80}>
        <dl>
          {questions.map(({ question, answer }) => (
            <div
              key={question}
              className="border-b border-gray-15 py-6 first:pt-0 last:border-b-0"
            >
              <dt className="text-base leading-normal font-medium text-foreground">
                {question}
              </dt>
              <dd className="mt-2 text-[0.9375rem] leading-[1.6] text-gray-70">
                <Answer answer={answer} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}

/** Every question, grouped by what the reader is deciding, all answers open. */
function Topics({ className }: { className?: string }) {
  return (
    <section
      className={cn(PRICING_CONTAINER, className)}
      aria-labelledby={HEADING_ID}
    >
      <SectionHeader headingId={HEADING_ID} title={FAQ_TOPICS_SECTION.title} />
      <div className="mt-10 lg:mt-14">
        {FAQ_TOPICS.map((topic) => (
          <Topic key={topic.id} topic={topic} />
        ))}
      </div>
    </section>
  )
}

export default Topics

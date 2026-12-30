import type { ComponentType, SVGProps } from "react"
import { FAQ_STILL_HAVE_QUESTIONS, type TFaqAssistant } from "@/data/pages/faq"
import ChatgptLogo from "@/svgs/pages/faq/assistants/chatgpt.inline.svg"
import ClaudeLogo from "@/svgs/pages/faq/assistants/claude.inline.svg"
import GeminiLogo from "@/svgs/pages/faq/assistants/gemini.inline.svg"
import PerplexityLogo from "@/svgs/pages/faq/assistants/perplexity.inline.svg"
import ArrowRightIcon from "@/svgs/pages/faq/icons/arrow-right.inline.svg"
import ArrowUpRightIcon from "@/svgs/pages/faq/icons/arrow-up-right.inline.svg"

import { cn } from "@/lib/utils"
import { Link } from "@/components/ui/link"
import { Reveal } from "@/components/ui/reveal"
import Annotation from "@/components/pages/pricing/annotation"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"

const ASSISTANTS = {
  chatgpt: {
    Logo: ChatgptLogo,
    href: (prompt) => `https://chatgpt.com/?q=${prompt}`,
  },
  gemini: {
    Logo: GeminiLogo,
    href: (prompt) => `https://gemini.google.com/app?q=${prompt}`,
  },
  claude: {
    Logo: ClaudeLogo,
    href: (prompt) => `https://claude.ai/new?q=${prompt}`,
  },
  perplexity: {
    Logo: PerplexityLogo,
    href: (prompt) => `https://www.perplexity.ai/search?q=${prompt}`,
  },
} satisfies Record<
  TFaqAssistant,
  {
    Logo: ComponentType<SVGProps<SVGSVGElement>>
    href: (encodedPrompt: string) => string
  }
>

const HEADING_ID = "faq-still-have-questions-heading"

const CELL =
  "group flex items-center gap-3.5 px-6 py-7 font-geist-mono text-sm leading-[1.4] tracking-[0.04em] text-foreground uppercase transition-colors duration-300 hover:bg-white/3 md:px-8 md:py-10"

const ARROW =
  "shrink-0 text-gray-70 transition-[translate,color] duration-300 group-hover:text-foreground"

/** Hand the question to an AI assistant, or to the team. */
function StillHaveQuestions({ className }: { className?: string }) {
  const { title, description, prompt, assistants, human, annotation } =
    FAQ_STILL_HAVE_QUESTIONS
  const encodedPrompt = encodeURIComponent(prompt)
  const [noteLine1, noteLine2] = annotation

  return (
    <section
      className={cn(PRICING_CONTAINER, "relative", className)}
      aria-labelledby={HEADING_ID}
    >
      <Reveal className="overflow-hidden rounded-xl border border-gray-20 lg:flex">
        <div className="flex flex-col justify-center gap-5 p-6 md:p-12 lg:flex-1 lg:border-r lg:border-gray-15">
          <h2
            id={HEADING_ID}
            className="text-[2rem] leading-[1.2] font-normal tracking-plus-tight text-foreground md:text-[2.5rem] lg:text-5xl lg:leading-[1.2]"
          >
            {title}
          </h2>
          <p className="text-base leading-normal text-gray-70 md:text-lg md:leading-normal">
            {description}
          </p>
        </div>

        <div className="border-t border-gray-15 lg:w-150 lg:shrink-0 lg:border-t-0">
          <ul className="grid sm:grid-cols-2">
            {assistants.map(({ id, label }) => {
              const { Logo, href } = ASSISTANTS[id]

              return (
                <li
                  key={id}
                  className="border-b border-gray-15 sm:odd:border-r"
                >
                  <a
                    className={CELL}
                    href={href(encodedPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-click-location="faq_still_have_questions"
                    data-click-text={`ask_${id}`}
                  >
                    <Logo className="shrink-0" aria-hidden />
                    <span className="flex-1">{label}</span>
                    <ArrowUpRightIcon
                      className={cn(
                        ARROW,
                        "motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                      )}
                      aria-hidden
                    />
                  </a>
                </li>
              )
            })}
          </ul>
          <Link
            className={cn(CELL, "flex bg-white/3 hover:bg-white/6")}
            href={human.href}
            variant="clean"
            size="none"
            data-click-location="faq_still_have_questions"
            data-click-text="talk_to_a_human"
          >
            <span className="flex-1">{human.label}</span>
            <ArrowRightIcon
              className={cn(ARROW, "motion-safe:group-hover:translate-x-0.5")}
              aria-hidden
            />
          </Link>
        </div>
      </Reveal>

      <Annotation side="right" className="top-33">
        {noteLine1}
        <br />
        {noteLine2}
      </Annotation>
    </section>
  )
}

export default StillHaveQuestions

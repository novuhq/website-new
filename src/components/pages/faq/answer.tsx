import { Fragment } from "react"
import type { IFaqAnswer } from "@/data/pages/faq"

import { Link } from "@/components/ui/link"

/** Copy with `inline code` in backticks, as written in the FAQ data. */
function InlineText({ text }: { text: string }) {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code
        key={index}
        className="rounded-sm bg-white/6 px-1 py-0.5 font-geist-mono text-[0.8125rem] text-foreground"
      >
        {part}
      </code>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  )
}

/** One answer: the brighter lead, the detail, and its closing links. */
function Answer({ answer }: { answer: IFaqAnswer }) {
  const { lead, body, links, linkJoiner = "and" } = answer

  return (
    <>
      <span className="text-foreground">
        <InlineText text={lead} />
      </span>{" "}
      <InlineText text={body} />{" "}
      {links.map((link, index) => (
        <Fragment key={link.href + link.label}>
          {index > 0 && ` ${linkJoiner} `}
          <Link
            className="inline text-foreground underline decoration-gray-40 underline-offset-[0.2em] hover:decoration-foreground"
            href={link.href}
            variant="clean"
            size="none"
            data-click-location="faq_answer"
            data-click-text={link.label}
          >
            {link.label}
          </Link>
        </Fragment>
      ))}
      .
    </>
  )
}

export default Answer

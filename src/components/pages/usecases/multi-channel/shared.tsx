import { Fragment } from "react"
import NextLink from "next/link"
import type { IMultiChannelAction } from "@/data/pages/usecase-multi-channel"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"

/** Shared section frame: 768px up to lg, then the 1280px Figma content box. */
export const CONTAINER = "mx-auto w-full max-w-3xl px-5 md:px-8 lg:max-w-336"

export const HEADING =
  "text-[32px] leading-[1.13] font-normal tracking-plus-tight text-white md:text-[40px] xl:text-5xl"

export const DESCRIPTION =
  "text-base leading-normal tracking-tight text-white/80 md:text-lg md:text-gray-70"

const CLICK_LOCATION_PREFIX = "usecase_multi_channel"

const BREAK_CLASS = {
  md: "max-md:hidden",
  xl: "max-xl:hidden",
} as const

/**
 * Figma breaks this copy by hand. Headings keep the breaks from md; body
 * copy only at xl, where its column has the Figma width.
 */
export function TitleLines({
  lines,
  breakFrom = "md",
}: {
  lines: string[]
  breakFrom?: keyof typeof BREAK_CLASS
}) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && (
        <>
          {" "}
          <br className={BREAK_CLASS[breakFrom]} />
        </>
      )}
      {line}
    </Fragment>
  ))
}

interface IActionButtonProps {
  action: IMultiChannelAction
  section: string
  variant: "primary" | "secondary"
  className?: string
  /** Analytics prefix; other use case pages that reuse this frame pass their own. */
  clickLocationPrefix?: string
}

export function ActionButton({
  action,
  section,
  variant,
  className,
  clickLocationPrefix = CLICK_LOCATION_PREFIX,
}: IActionButtonProps) {
  const isExternal = !action.href.startsWith("/")
  const trackingProps = {
    "data-click-location": `${clickLocationPrefix}_${section}`,
    "data-click-text": action.clickText,
  }

  return (
    <Button
      asChild
      className={cn("w-full sm:w-fit", className)}
      size="lg"
      variant={variant === "primary" ? "default" : "outline-transparent"}
    >
      {isExternal ? (
        <a href={action.href} rel="noopener noreferrer" {...trackingProps}>
          {action.label}
        </a>
      ) : (
        <NextLink href={action.href} {...trackingProps}>
          {action.label}
        </NextLink>
      )}
    </Button>
  )
}

const INLINE_LINK = /(\[[^\]]+\]\([^)]+\))/
const LINK_PARTS = /^\[([^\]]+)\]\(([^)]+)\)$/

/** Renders the FAQ copy's [text](url) marks as links. */
export function RichText({ text }: { text: string }) {
  return text.split(INLINE_LINK).map((part, index) => {
    const link = LINK_PARTS.exec(part)

    return link ? (
      <Link className="inline" href={link[2]} size="none" key={index}>
        {link[1]}
      </Link>
    ) : (
      part
    )
  })
}

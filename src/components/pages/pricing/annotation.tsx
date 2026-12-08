import type { ReactNode } from "react"
import ArrowIcon from "@/svgs/pages/pricing/annotation-arrow.inline.svg"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"

interface IAnnotationProps {
  /** Vertical placement inside the nearest `relative` ancestor, e.g. `top-51`. */
  className?: string
  /** Which gutter the note sits in; its arrow always points at the content. */
  side: "left" | "right"
  children: ReactNode
}

/**
 * Margin note with an arrow pointing at the content beside it.
 *
 * It lives in the page gutter, so it only renders once the viewport is wide
 * enough to hold it next to the 76rem content column.
 */
function Annotation({ className, side, children }: IAnnotationProps) {
  return (
    <Reveal
      role="note"
      delay={240}
      className={cn(
        "pointer-events-none absolute hidden items-center gap-3 text-[0.8125rem] leading-[1.1875rem] whitespace-nowrap text-gray-60 min-[100rem]:flex",
        side === "left"
          ? "right-full mr-2 flex-row-reverse text-right"
          : "left-full ml-2",
        className
      )}
    >
      <ArrowIcon
        className={cn("shrink-0", side === "left" && "-scale-x-100")}
        aria-hidden
      />
      <span>{children}</span>
    </Reveal>
  )
}

export default Annotation

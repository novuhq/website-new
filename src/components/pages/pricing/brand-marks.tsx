import type { TCompareMark } from "@/data/pages/pricing/compare-plans"
import GithubMark from "@/svgs/pages/pricing/marks/github.inline.svg"
import GoogleMark from "@/svgs/pages/pricing/marks/google.inline.svg"

import { cn } from "@/lib/utils"

const MARKS = {
  google: { Mark: GoogleMark, name: "Google" },
  github: { Mark: GithubMark, name: "GitHub" },
} satisfies Record<TCompareMark, { Mark: typeof GoogleMark; name: string }>

/** Small sign-in provider marks after a label; decorative, the label names them. */
function BrandMarks({
  className,
  marks,
}: {
  className?: string
  marks: readonly TCompareMark[]
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      {marks.map((key) => {
        const { Mark } = MARKS[key]

        return (
          <Mark
            key={key}
            className="size-3.25 shrink-0 text-white/70"
            aria-hidden
          />
        )
      })}
    </span>
  )
}

export default BrandMarks

import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"

interface ISectionHeaderProps {
  className?: string
  /** Mono label above the title. */
  eyebrow?: string
  /** First line, in the foreground color. */
  title: string
  /** Second line, dimmed. */
  subtitle?: string
  /** Sits on the title's baseline from `lg`, and under it below that. */
  description?: ReactNode
  descriptionClassName?: string
  /** `id` for the heading, so the section can point `aria-labelledby` at it. */
  headingId?: string
}

/** Two-tone heading with an optional note, shared by the pricing sections. */
function SectionHeader({
  className,
  eyebrow,
  title,
  subtitle,
  description,
  descriptionClassName,
  headingId,
}: ISectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10",
        className
      )}
    >
      <div>
        {eyebrow && (
          <p className="mb-4 font-geist-mono text-xs leading-none tracking-wider text-gray-50 uppercase">
            {eyebrow}
          </p>
        )}
        <h2
          id={headingId}
          className="text-[2rem] leading-[1.2] font-normal tracking-plus-tight text-foreground md:text-[2.5rem] lg:text-5xl lg:leading-[1.2]"
        >
          {title}
          {subtitle && <span className="block text-gray-50">{subtitle}</span>}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            "max-w-xl text-base leading-normal text-gray-60 md:text-lg md:leading-normal lg:pb-1.5",
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

export default SectionHeader

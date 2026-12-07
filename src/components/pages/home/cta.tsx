import type { ReactNode } from "react"

import type { TSectionAction } from "@/types/common"
import { DEFAULT_CONNECT_PROMPT } from "@/lib/connect-prompt"
import { cn } from "@/lib/utils"
import ActionGroup from "@/components/ui/action-group"
import type { ButtonProps } from "@/components/ui/button"
import { CopyCommand } from "@/components/ui/copy-command"
import { Reveal } from "@/components/ui/reveal"
import { FinalCtaVideo } from "@/components/pages/final-cta"

import AnimatedCopyCheck from "./animated-copy-check"
import CopyPromptButton from "./copy-prompt-button"

interface ICTAProps {
  actions?: TSectionAction[]
  /** Custom action row; replaces `actions` and the copy-command fallback. */
  children?: ReactNode
  className?: string
  command?: string
  description: string
  prompt?: string
  promptButtonVariant?: ButtonProps["variant"]
  title: string
}

function Cta({
  actions,
  children,
  className,
  title,
  description,
  command = "npx novu connect",
  prompt = DEFAULT_CONNECT_PROMPT,
  promptButtonVariant = "outline-transparent",
}: ICTAProps) {
  return (
    <section
      className={cn(
        "cta px-safe relative mt-20 overflow-hidden font-inter md:mt-32 lg:mt-44",
        className
      )}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-210.5 flex-col items-center px-5 text-center md:px-8 lg:px-0">
        <Reveal asChild>
          <h2
            id="cta-heading"
            className="w-full font-inter text-[2.5rem] leading-[1.125] font-normal tracking-plus-tight text-balance text-white md:text-[3.25rem] lg:text-[4rem]"
          >
            {title}
          </h2>
        </Reveal>
        <Reveal asChild delay={80}>
          <p className="mt-4 max-w-151.5 text-base font-normal tracking-tighter text-balance text-gray-60 lg:text-xl/normal">
            {description}
          </p>
        </Reveal>
        <Reveal className="flex w-full justify-center" delay={160}>
          {children ? (
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5">
              {children}
            </div>
          ) : actions?.length ? (
            <ActionGroup
              className="mt-8 gap-x-5 max-sm:w-full max-sm:flex-col md:gap-x-5 [&_[data-slot=button]]:min-w-0 max-sm:[&_[data-slot=button]]:w-full"
              actions={actions}
            />
          ) : (
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-5 sm:w-auto sm:flex-row">
              <CopyCommand
                // Grow with the command instead of clipping it; the min width keeps
                // short commands at the original size.
                className="w-full max-w-xs sm:w-auto sm:max-w-full sm:min-w-70.5"
                controlClassName="pl-3"
                command={command}
                variant="highlighted"
                copiedContent={<AnimatedCopyCheck />}
              />
              <CopyPromptButton
                className="w-full max-w-xs sm:w-39 [&_svg]:!size-3.5"
                variant={promptButtonVariant}
                size="lg"
                resetInterval={2000}
                value={prompt}
              />
            </div>
          )}
        </Reveal>
      </div>

      <FinalCtaVideo className="relative -mt-20 aspect-auto h-65 md:-mt-40 md:h-100 lg:-mt-54 lg:aspect-1920/742 lg:h-184" />
    </section>
  )
}

export default Cta

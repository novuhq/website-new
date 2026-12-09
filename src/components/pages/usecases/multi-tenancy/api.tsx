import Image from "next/image"
import { API } from "@/data/pages/usecase-multi-tenancy"

import { cn } from "@/lib/utils"

import {
  ActionButton,
  CONTAINER,
  DESCRIPTION,
  HEADING,
  SPLIT_HEADER,
  TitleLines,
} from "./shared"

// Syntax colours of the Figma code card `82957-1020`.
const TOKEN = {
  keyword: "text-[#c25cd6]",
  string: "text-[#f5cffc]",
} as const

type TToken = [text: string, kind?: keyof typeof TOKEN]

const CODE: TToken[][] = [
  [["await", "keyword"], [" novu.trigger({"]],
  [["  workflowId: "], ['"task-assigned"', "string"], [","]],
  [["  to: { subscriberId: "], ['"user-123"', "string"], [" },"]],
  [["  "], ["context", "keyword"], [": {"]],
  [["    "], ["tenant", "keyword"], [": "], ['"acme"', "string"]],
  [["  },"]],
  [["  payload: {"]],
  [["    taskTitle: "], ['"Review proposal"', "string"]],
  [["  }"]],
  [["});"]],
]

/**
 * "Multi-tenancy with a single API integration" `82957-990`. The 1280x420
 * panel is live markup so the trigger code stays selectable: four steps on
 * the left, the 776px code card on the right, stacked below lg.
 */
export function MultiTenancyApi() {
  return (
    <section aria-labelledby="multi-tenancy-api-title">
      <div className={CONTAINER}>
        <div className={SPLIT_HEADER}>
          <h2
            id="multi-tenancy-api-title"
            className={cn(HEADING, "lg:max-w-190")}
          >
            <TitleLines lines={API.titleLines} />
          </h2>
          <p className={cn(DESCRIPTION, "lg:max-w-105 lg:pt-1.5")}>
            {API.description}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-8 rounded-2xl border border-[#1f2026] bg-[#0a0a0c] p-4 md:mt-10 md:p-5.75 lg:mt-16 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <ul
            className="grid gap-6 px-2 pt-2 sm:grid-cols-2 lg:flex lg:w-100 lg:shrink-0 lg:flex-col lg:gap-7 lg:px-4 lg:pt-6"
            role="list"
          >
            {API.steps.map((step) => (
              <li
                key={step.title}
                className="flex items-start gap-4 lg:min-h-14"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#24252c] bg-[#141519]">
                  <Image
                    alt=""
                    aria-hidden
                    className="size-5"
                    src={step.icon}
                  />
                </span>
                <div>
                  <h3 className="text-lg leading-[1.2] font-medium tracking-tighter text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.4] tracking-tighter text-gray-50">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="min-w-0 overflow-hidden rounded-xl border border-[#24252c] bg-[#0f1013] lg:w-194 lg:shrink-0">
            <p className="flex h-12 items-center border-b border-[#24252c] px-4.75 text-[13px] leading-[1.4] tracking-tighter text-gray-50">
              {API.codeLabel}
            </p>
            {/* No inner `code`: the global `pre code` rule (shiki.css) would
                override Figma's 15px/1.7 mono type. */}
            <pre className="overflow-x-auto pt-5.75 pb-6 font-geist-mono text-[13px] leading-[1.7] text-[#d7d9e0] md:text-[15px] lg:pb-11">
              <span className="block min-w-max">
                {CODE.map((line, index) => (
                  <span
                    key={index}
                    className={cn(
                      "relative flex pr-5",
                      index === API.highlightedLine &&
                        "bg-[rgba(125,82,244,0.14)] before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-[#a48bf8]"
                    )}
                  >
                    <span
                      aria-hidden
                      className="w-8.25 shrink-0 text-right text-[#3a3b44] select-none"
                    >
                      {index + 1}
                    </span>
                    <span className="pl-3 whitespace-pre">
                      {line.map(([text, kind], tokenIndex) => (
                        <span
                          key={tokenIndex}
                          className={kind ? TOKEN[kind] : undefined}
                        >
                          {text}
                        </span>
                      ))}
                    </span>
                  </span>
                ))}
              </span>
            </pre>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <p className={DESCRIPTION}>{API.footnote}</p>
          <ActionButton
            action={API.action}
            className="shrink-0"
            section="api"
            variant="secondary"
          />
        </div>
      </div>
    </section>
  )
}

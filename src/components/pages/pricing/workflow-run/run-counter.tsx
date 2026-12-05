import { cn } from "@/lib/utils"

import type { IWorkflowRunCounter } from "./types"

interface IRunCounterProps {
  labels: IWorkflowRunCounter
  messages: number
  /** Messages once the run has finished; the only count screen readers get. */
  totalMessages: number
  isStillOneRun: boolean
  /** Animates the digit only while the run plays, never on first paint. */
  isPlaying: boolean
  onReplay: () => void
}

/**
 * "1 workflow run" over the live message count. The run label never changes
 * while the count climbs; it's also the replay button.
 */
function RunCounter({
  labels,
  messages,
  totalMessages,
  isStillOneRun,
  isPlaying,
  onReplay,
}: IRunCounterProps) {
  const messageWord = messages === 1 ? labels.message : labels.messages

  return (
    <div className="relative mt-4 flex flex-col items-center gap-1">
      {/* The pseudo-element grows the hit area to 44px without moving the
          count below it. */}
      <button
        type="button"
        className="relative cursor-pointer rounded-sm text-lg leading-normal text-foreground transition-opacity duration-200 after:absolute after:-inset-x-3 after:-inset-y-3 hover:opacity-80 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gray-60"
        aria-label={labels.replay}
        onClick={onReplay}
      >
        {labels.run}
      </button>

      <p
        className="font-geist-mono text-xs leading-normal text-gray-60 uppercase"
        aria-live="polite"
      >
        <span className="sr-only">
          {isStillOneRun
            ? labels.stillOneRun
            : `${totalMessages} ${labels.messages}`}
        </span>
        {/* Both labels share one grid cell, so the box is always as wide as
            the longer one and nothing shifts when they swap. */}
        <span className="grid justify-items-center" aria-hidden>
          <span
            className={cn(
              "col-start-1 row-start-1 transition-opacity duration-300",
              isStillOneRun && "opacity-0"
            )}
          >
            [{" "}
            <span
              key={messages}
              className={cn(
                "inline-block tabular-nums",
                isPlaying && "workflow-run-tick"
              )}
            >
              {messages}
            </span>{" "}
            {messageWord} ]
          </span>
          <span
            className={cn(
              "col-start-1 row-start-1 transition-opacity duration-300",
              !isStillOneRun && "opacity-0"
            )}
          >
            [ {labels.stillOneRun} ]
          </span>
        </span>
      </p>
    </div>
  )
}

export default RunCounter

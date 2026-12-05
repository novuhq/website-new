export type TWorkflowRunChannel =
  | "trigger"
  | "in-app"
  | "email"
  | "delay"
  | "push"
  | "sms"
  | "digest"
  | "chat"

export interface IWorkflowRunStep {
  key: string
  channel: TWorkflowRunChannel
  name: string
  /** One line under the name; the trigger shows its event id in mono. */
  detail: string
  /** Chip above the node once the step has run, e.g. "Sent". */
  status: string
  /** Small tab on the node's top edge, used for the trigger. */
  tab?: string
  /** Delivered a message, so it ticks the counter under the strip. */
  countsAsMessage: boolean
}

export interface IWorkflowRunCounter {
  /** Never changes while the run plays: that's the point of the section. */
  run: string
  /** Accessible name of the run label, which replays the run. */
  replay: string
  message: string
  messages: string
  /** Swapped in for the message count after the third replay. */
  stillOneRun: string
}

export interface IWorkflowRunProps {
  className?: string
  eyebrow: string
  title: string
  subtitle: string
  /** One entry per line; the lines break only from `lg`. */
  description: string[]
  /** Accessible name for the list of steps. */
  stepsLabel: string
  steps: IWorkflowRunStep[]
  counter: IWorkflowRunCounter
}

/**
 * /faq content, also used for the /faq.md alternate and the FAQPage JSON-LD.
 * Pure data: icons and assistant logos are keys that the component layer maps
 * to assets.
 */

import { ROUTE } from "@/constants/routes"

const DOCS = "https://docs.novu.co"

export type TFaqKeyFactIcon =
  | "inbox"
  | "preferences"
  | "digest"
  | "code"
  | "connect"
  | "mcp"
  | "workflow-runs"
  | "compliance"
  | "regions"
  | "uptime"

export type TFaqTopicIcon =
  | "grid"
  | "inbox"
  | "radio"
  | "webhook"
  | "globe"
  | "shield"
  | "tag"
  | "code"

export type TFaqAssistant = "chatgpt" | "gemini" | "claude" | "perplexity"

export interface IFaqKeyFact {
  title: string
  description: string
  icon: TFaqKeyFactIcon
}

export interface IFaqLink {
  label: string
  href: string
}

/**
 * Answer copy. `lead` and `body` may hold `inline code` in backticks; the
 * links follow the body as one closing sentence, e.g. "Learn more."
 */
export interface IFaqAnswer {
  /** The direct answer, set brighter than the detail after it. */
  lead: string
  body: string
  links: readonly IFaqLink[]
  /** Joins two links: "[Learn more] or [compare plans]." */
  linkJoiner?: "and" | "or"
}

export interface IFaqQuestion {
  question: string
  answer: IFaqAnswer
}

export interface IFaqTopic {
  /** Anchor id, e.g. `/faq#pricing`. */
  id: string
  title: string
  description: string
  icon: TFaqTopicIcon
  /** Page with the full story, shown as its bare URL. */
  source: { label: string; href: string }
  questions: readonly IFaqQuestion[]
}

/** Lead and body as plain text, for JSON-LD: backticks dropped, no links. */
export function faqAnswerText({ lead, body }: IFaqAnswer) {
  return `${lead} ${body}`.replace(/`/g, "").trim()
}

export const FAQ_HERO = {
  title: "Novu FAQ",
  description: "Answers about Novu’s products, pricing, hosting and security.",
  /** ISO date of the last content review; shown as "Updated DEC 23, 2026". */
  updatedAt: "2026-12-23",
} as const

export const FAQ_KEY_FACTS = {
  title: "Key facts",
} as const

// prettier-ignore
export const FAQ_KEY_FACT_ITEMS: readonly IFaqKeyFact[] = [
  { title: "<Inbox /> component", description: "React, Next.js, Vue and Angular.", icon: "inbox" },
  { title: "Preferences", description: "Per workflow and per channel.", icon: "preferences" },
  { title: "Digests", description: "By time window, count or cron.", icon: "digest" },
  { title: "Open source", description: "MIT-licensed core on GitHub.", icon: "code" },
  { title: "Novu Connect", description: "One command to put an agent on a channel.", icon: "connect" },
  { title: "MCP server", description: "23+ tools for Claude, Cursor and ChatGPT.", icon: "mcp" },
  { title: "Workflow runs", description: "Billed per run, never per message.", icon: "workflow-runs" },
  { title: "Compliance", description: "SOC 2 Type II, ISO 27001, GDPR, HIPAA.", icon: "compliance" },
  { title: "Regions", description: "US or EU cloud, or self-hosted.", icon: "regions" },
  { title: "Uptime SLA", description: "99% on Free, 99.9% from Pro.", icon: "uptime" },
]

export const FAQ_TOPICS_SECTION = {
  title: "Questions by topic",
} as const

export const FAQ_TOPICS: readonly IFaqTopic[] = [
  {
    id: "about",
    title: "About Novu",
    description: "What Novu is and the ways you can run it.",
    icon: "grid",
    source: { label: "novu.co", href: ROUTE.index as string },
    questions: [
      {
        question: "What is Novu?",
        answer: {
          lead: "Novu provides communication infrastructure for products and AI agents.",
          body: "Novu Notify powers transactional and product notifications through workflows, delivery channels, templates, subscriber preferences, and an embeddable Inbox. Novu Connect provides ACI, Agent Communication Infrastructure, handling the messaging layer between an agent and the people who use it.",
          links: [
            { label: "Learn more", href: `${DOCS}/platform/what-is-novu` },
          ],
        },
      },
      {
        question: "Is Novu open source or a managed cloud service?",
        answer: {
          lead: "Novu offers a managed cloud service, an open-source Community edition you can self-host, and a commercially licensed Enterprise Edition for self-hosted deployments.",
          body: "With Novu Cloud, we manage the infrastructure. If you self-host, your team manages infrastructure, upgrades, backups, and scaling. Docker deployments require you to track and apply database migrations manually. Community Self-Hosted includes core notification workflows, channels, and Inbox, but does not include workflow translations, custom environments, outbound webhooks, or advanced access controls such as SSO and RBAC. Cloud feature availability varies by plan.",
          links: [
            {
              label: "Compare deployment options",
              href: `${DOCS}/community/self-hosted-and-novu-cloud`,
            },
            {
              label: "learn about migrations",
              href: `${DOCS}/community/self-hosting-novu/data-migrations`,
            },
          ],
          linkJoiner: "or",
        },
      },
    ],
  },
  {
    id: "workflows",
    title: "Workflows and delivery",
    description: "Workflows, providers, retries, digests and translations.",
    icon: "webhook",
    source: {
      label: "novu.co/integrations",
      href: ROUTE.integrations as string,
    },
    questions: [
      {
        question:
          "Can I manage Novu notification workflows through an API or in code?",
        answer: {
          lead: "Yes.",
          body: "You can create and manage notification workflows in the Novu dashboard or through the REST API. If you prefer code-defined workflows, Novu Framework lets you define your workflow in your application and keep the definition in version control. The Framework uses a bridge endpoint to execute your custom code. Dashboard-managed workflows do not require a Framework bridge.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/workflow/create-a-workflow`,
            },
          ],
        },
      },
      {
        question: "Can I use my existing notification providers with Novu?",
        answer: {
          lead: "Yes.",
          body: "You can connect supported delivery providers using your own credentials, such as Resend, SendGrid, Amazon SES, or Twilio. Integrations are configured per environment, so you can use different credentials or providers for development and production. Your application triggers a Novu workflow, and Novu sends the message through the selected integration.",
          links: [
            { label: "Learn more", href: `${DOCS}/platform/integrations` },
          ],
        },
      },
      {
        question: "Can Novu send notifications to Slack and Microsoft Teams?",
        answer: {
          lead: "Yes.",
          body: "With Novu Notify, use a Chat step and a configured Slack or Microsoft Teams integration to send workflow notifications. With Novu Connect, link an agent to these channels to receive messages and send replies in conversations. You can also assign an agent to a workflow so replies to its chat or email messages continue as agent conversations.",
          links: [
            {
              label: "Explore notification integrations",
              href: `${DOCS}/platform/integrations`,
            },
            {
              label: "agent channels",
              href: `${DOCS}/agents/channels/overview`,
            },
          ],
          linkJoiner: "and",
        },
      },
      {
        question:
          "Can I configure multiple email or SMS providers in the same Novu environment?",
        answer: {
          lead: "Yes.",
          body: "You can configure multiple integrations for email or SMS in one environment and use integration conditions or an explicit integration override to choose which one sends a message. For example, you can route notifications through a provider associated with a particular tenant. If no condition matches, Novu uses the primary integration. Provider selection does not automatically fail over after a failed send.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/integrations/integration-conditions`,
            },
          ],
        },
      },
      {
        question:
          "Does Novu automatically retry failed notifications or switch delivery providers?",
        answer: {
          lead: "Novu generally sends to an external provider once.",
          body: "If the provider rejects the request, the failure appears in the Activity Feed and Novu emits a `messages.failed` webhook before continuing to the next workflow step. You can use those failure signals to implement recovery in your application. Novu does not automatically switch to another provider for the same channel. Provider acceptance is separate from final delivery, which depends on the provider and recipient. The Email Webhook integration, Framework bridge calls, and outbound webhooks have separate retry policies.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/developer/delivery-retries`,
            },
          ],
        },
      },
      {
        question: "Can Novu batch multiple notifications into a digest?",
        answer: {
          lead: "Yes.",
          body: "Add a Digest step to a workflow to collect events over a configurable time window and execute subsequent steps once for the collected events. You can group events by subscriber and an optional key from the event payload, such as a project ID. Novu supports regular and scheduled digests, so you can send a summary rather than a separate notification for every event.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/workflow/add-and-configure-steps/configure-action-steps/digest`,
            },
          ],
        },
      },
      {
        question:
          "Does Novu support multilingual notifications and translations?",
        answer: {
          lead: "Yes.",
          body: "Novu Cloud supports translations for workflow content and email layouts. Add your translated strings using locale-specific JSON files, manage them in the dashboard, or import and export them using the Novu CLI. When a channel step runs, Novu selects content using the subscriber's current locale, such as `fr_FR`, and uses the workflow's default locale when a translation key is missing. Community Self-Hosted does not include workflow translations.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/workflow/advanced-features/translations`,
            },
          ],
        },
      },
      {
        question:
          "Can I see why a notification failed or a workflow step was skipped?",
        answer: {
          lead: "Yes.",
          body: "The Activity Feed shows individual workflow runs and execution details for each step, including failed or skipped steps and provider responses when available. You can also inspect incoming Event API requests and correlate them with workflow runs using the transaction ID. Delivery receipt information depends on the provider and channel.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/workflow/monitor-and-debug-workflow`,
            },
          ],
        },
      },
    ],
  },
  {
    id: "multi-tenancy-and-inbox",
    title: "Multi-tenancy and Inbox",
    description: "Tenants, per-tenant preferences and Inbox authentication.",
    icon: "inbox",
    source: { label: "novu.co/inbox", href: ROUTE.inbox as string },
    questions: [
      {
        question:
          "Does Novu support multi-tenant notifications for B2B SaaS applications?",
        answer: {
          lead: "Yes.",
          body: "Novu supports multi-tenancy through Contexts on the Team and Enterprise Cloud plans. Pass a tenant context when triggering a workflow and when opening the Inbox to keep each organization's notifications separate. You can reuse subscribers and workflows across tenants while using context data to personalize content, branding, workflow conditions, and provider routing. Your application must verify tenant membership before issuing a context-scoped subscriber token.",
          links: [
            { label: "Learn more", href: `${DOCS}/platform/concepts/tenants` },
          ],
        },
      },
      {
        question:
          "Can the same user have different notification preferences in different tenants?",
        answer: {
          lead: "Yes.",
          body: "Novu stores notification preferences for each subscriber and context combination. A user can enable email for one organization and disable it for another, even when both organizations use the same workflow. When the workflow runs in a context, Novu uses the preferences associated with that context rather than preferences saved for another context or without one.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/concepts/preferences`,
            },
          ],
        },
      },
      {
        question: "Do I have to use Novu's prebuilt Inbox component?",
        answer: {
          lead: "No.",
          body: "You can use the prebuilt Inbox, compose a custom React interface with headless hooks from `@novu/react`, or use the `@novu/js` SDK to build your own interface. The headless options give you access to notification data, counts, real-time updates, and notification actions while you control the UI and interactions.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/inbox/headless-mode`,
            },
          ],
        },
      },
      {
        question: "How do I authenticate users in the Novu Inbox?",
        answer: {
          lead: "Use short-lived signed subscriber tokens.",
          body: "Your backend verifies the signed-in user through your application's authentication system, requests a subscriber token from Novu, and returns it to the SDK. The SDK refreshes the token when needed. Production environments created after tokens are enabled for the organization require them. Existing Production environments can migrate from HMAC and enable token enforcement after deploying the updated clients. If tokens are not yet available in your organization, contact support.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/sdks/authenticate-subscribers`,
            },
          ],
        },
      },
    ],
  },
  {
    id: "developer-integration",
    title: "Developer integration",
    description: "Backend languages, SDKs and API behavior.",
    icon: "code",
    source: { label: "docs.novu.co", href: `${DOCS}/platform/sdks/server` },
    questions: [
      {
        question:
          "Do I need to use JavaScript or TypeScript on my backend to integrate Novu?",
        answer: {
          lead: "No.",
          body: "Novu's REST API works with any backend that can make HTTP requests. We maintain server-side SDKs for TypeScript, Python, Go, PHP, .NET, and Java. Community-maintained SDKs are also available for Laravel, Kotlin, and Ruby.",
          links: [
            { label: "Learn more", href: `${DOCS}/platform/sdks/server` },
          ],
        },
      },
      {
        question: "Does the Novu API support idempotency?",
        answer: {
          lead: "Yes.",
          body: "For organizations with API idempotency enabled, you can include an idempotency key when making supported POST and PATCH requests. Repeating a request with the same key returns the cached response instead of repeating the operation. This helps prevent duplicate workflow executions when your system retries an API request. Contact Novu support if you need idempotency enabled for your organization.",
          links: [
            { label: "Learn more", href: `${DOCS}/api-reference/idempotency` },
          ],
        },
      },
    ],
  },
  {
    id: "agent-communication",
    title: "Agent communication",
    description: "Putting AI agents on the channels your users already use.",
    icon: "radio",
    source: { label: "novu.co/connect", href: ROUTE.connect as string },
    questions: [
      {
        question:
          "Can I connect an existing AI agent to multiple communication channels with Novu?",
        answer: {
          lead: "Yes.",
          body: "Novu Connect supports Slack, Microsoft Teams, WhatsApp, Telegram, email, and in-app Web Chat (beta). Novu handles incoming messages, identity resolution, conversation state, and reply delivery. Your agent supplies the intelligence and business logic. Available interactions vary by channel, and the number of active channels depends on your plan.",
          links: [
            {
              label: "Compare supported channels",
              href: `${DOCS}/agents/channels/overview`,
            },
            { label: "plans", href: ROUTE.pricing as string },
          ],
          linkJoiner: "and",
        },
      },
      {
        question: "Do I need to run my own AI agent to use Novu Connect?",
        answer: {
          lead: "You can connect an agent running in your own application, including agents built with Vercel AI SDK, LangChain, or custom code.",
          body: "Alternatively, you can configure a supported managed agent through Novu, such as Claude managed agents, without hosting a bridge server. You control the agent's models, instructions, and tools, while Novu manages communication across connected channels.",
          links: [{ label: "Learn more", href: `${DOCS}/agents` }],
        },
      },
    ],
  },
  {
    id: "pricing-and-security",
    title: "Pricing and security",
    description: "How usage is billed, and compliance coverage.",
    icon: "tag",
    source: { label: "novu.co/pricing", href: ROUTE.pricing as string },
    questions: [
      {
        question: "Does Novu charge for every notification sent?",
        answer: {
          lead: "Novu Cloud notification usage is measured in workflow runs.",
          body: "One run belongs to one subscriber, regardless of how many messages or channels the workflow uses. A topic trigger counts each subscriber's run separately; subscribers filtered out before run creation are excluded. Digest steps reduce the number of messages delivered, but billing is based on workflow runs rather than the number of messages in a digest. Runs across all environments count toward your organization's monthly usage. The Free plan includes 10,000 runs per month and stops new runs at that limit. Paid plans have included usage and may incur additional usage charges.",
          links: [
            { label: "Learn more", href: `${DOCS}/platform/account/billing` },
            { label: "compare plans", href: ROUTE.pricing as string },
          ],
          linkJoiner: "or",
        },
      },
      {
        question:
          "Does Novu Cloud support SOC 2, ISO 27001, and HIPAA requirements?",
        answer: {
          lead: "Novu Cloud has SOC 2 Type II and ISO 27001 compliance documentation available through the Trust Center.",
          body: "We also offer a Business Associate Agreement (BAA) on the Enterprise plan for customers who require HIPAA coverage. Review the scope and applicable plan with our team before using Novu for regulated workloads.",
          links: [
            {
              label: "Learn more",
              href: `${DOCS}/platform/additional-resources/security`,
            },
          ],
        },
      },
    ],
  },
]

/** The question everyone can ask an assistant, sent with the page's URL. */
const ASSISTANT_PROMPT =
  "Read https://novu.co/faq and help me understand whether Novu fits my product. Ask me what I am building first."

export const FAQ_STILL_HAVE_QUESTIONS = {
  title: "Still have questions?",
  description: "Ask your AI assistant, or talk to our team.",
  prompt: ASSISTANT_PROMPT,
  assistants: [
    { id: "chatgpt", label: "Ask ChatGPT" },
    { id: "gemini", label: "Ask Gemini" },
    { id: "claude", label: "Ask Claude" },
    { id: "perplexity", label: "Ask Perplexity" },
  ] satisfies ReadonlyArray<{ id: TFaqAssistant; label: string }>,
  human: { label: "Talk to a human", href: ROUTE.novuMeeting as string },
  /** Margin note beside the assistant buttons. */
  annotation: ["Yes, we read what", "chatbots say about us."],
} as const

export const FAQ_CTA = {
  title: "Get started with Novu",
  description: "10,000 workflow runs a month, free. No credit card required.",
} as const

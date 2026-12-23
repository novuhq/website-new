import type { StaticImageData } from "next/image"
import { ROUTE } from "@/constants/routes"
import agentMark from "@/images/pages/channels/web-chat/agent-mark.webp"
import heroAgent from "@/images/pages/channels/web-chat/hero-agent.webp"
import heroChatLight from "@/images/pages/channels/web-chat/hero-chat-light.svg"
import heroChatSurface from "@/images/pages/channels/web-chat/hero-chat-surface.svg"
import heroGlobe from "@/images/pages/channels/web-chat/hero-globe.svg"
import heroReset from "@/images/pages/channels/web-chat/hero-reset.svg"

/**
 * Content for the Web Chat hero product UI: the mock browser chrome, app
 * sidebar and data table that fill the hero. Tests assert these exact
 * strings and row values.
 */

/**
 * Header glow from Figma `45440:71881`, exported at 2× with its blur bounds.
 * Consumers preserve the asymmetric padding around its 36.667px core.
 */
export const AGENT_MARK_IMAGE: StaticImageData = agentMark

/** 2× hero glow from 45440:71842; panel gradient/light from 45440:67319. */
export const HERO_AGENT_IMAGE: StaticImageData = heroAgent
export const HERO_CHAT_SURFACE_IMAGE: StaticImageData = heroChatSurface
export const HERO_CHAT_LIGHT_IMAGE: StaticImageData = heroChatLight
export const HERO_GLOBE_IMAGE: StaticImageData = heroGlobe
/** Reset glyph exported from the URL hover state, Figma 45487:94076. */
export const HERO_RESET_IMAGE: StaticImageData = heroReset

/** Fine grain over the hero agent panel; the backdrop uses `hero-noise.webp`. */
export const NOISE_GRAIN_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"

/**
 * The hero shell copy: badge, heading, description, meta line and CTAs.
 * Character-for-character against the `typography` Figma node (`45738-68388` desktop, `45487-113230` mobile).
 */
export const HERO_BADGE_LABEL = "Web Chat"

export const HERO_HEADING = "Your agent, live inside your product"

export const HERO_DESCRIPTION_TEXT =
  "Web Chat uses product context, takes action, and continues conversations across channels. Live in two minutes."

export const WEB_CHAT_SEO = {
  title: "Web Chat: Your Agent, Live Inside Your Product | Novu",
  description: HERO_DESCRIPTION_TEXT,
  imagePath: "/og-images/og-image-web-chat.jpg",
  imageAlt: "Novu Web Chat: your agent, live inside your product",
} as const

export const HERO_META_INTEGRATIONS_PREFIX = "Add Web Chat with our"

export const HERO_META_INTEGRATIONS_SUFFIX = "integrations."

// The builder pages that ship today; each one gets its own landing page.
export const HERO_META_INTEGRATIONS = [
  { label: "Lovable", href: `${ROUTE.channelWebChat}/lovable` },
  { label: "v0", href: `${ROUTE.channelWebChat}/v0` },
] as const

export const HERO_CLI_COMMAND = "npx novu connect --channel web-chat"

export const HERO_COPY_PROMPT_LABEL = "Copy Prompt"

export const HERO_TOOLTIP_TEXT =
  "Paste this prompt into Claude, Cursor, or Codex — your coding agent will set up Web Chat for you."

/**
 * Decorative only: the Figma node (`45487-111197`) styles this as underlined
 * text but carries no hyperlink target in the file data, so it renders as
 * inert text rather than a link to an invented URL.
 */
export const HERO_TOOLTIP_LINK_LABEL = "How agent onboarding works"

/**
 * The prompt behind the hero's "Copy Prompt" button.
 */
export const HERO_IMPLEMENT_PROMPT = `Add Novu Web Chat to my app so end users can chat with my agent in-product.

Use @novu/react (useAgentChat + NovuProvider) following the docs at https://docs.novu.co/agents/channels/agent-chat. Build a production-quality chat UI with AI Elements (https://elements.ai-sdk.dev): render the message list from message.parts, a composer, reasoning and tool parts, and tool approvals via respondToAction. Match my app's existing styling and design system. Do not dump raw JSON.

Authenticate users with signed subscriber tokens following https://docs.novu.co/platform/sdks/authenticate-subscribers: add a server route that verifies the user with my existing auth, mints a short-lived token with @novu/api (novu.subscribers.tokens.create) using the authenticated user's id and NOVU_SECRET_KEY, and returns { token }, answering 401 when nobody is signed in. Never take the subscriber id from the request body or expose the secret key to the browser. Wrap the UI in <NovuProvider> with applicationIdentifier read from an environment variable and tokenEndpoint pointing to that route; do not pass subscriberId or subscriberHash. Follow my app's framework, routing, styling, and TypeScript conventions, place the chat in a sensible spot, and add no unnecessary wrappers.`

export const HERO_DEFAULT_DOMAIN = "yourdomain.com"
export const HERO_DEFAULT_COMPANY = "Your company"

export const HERO_SIDEBAR_DEFAULT = {
  items: [
    "Overview",
    "Data",
    "Automations",
    "Users",
    "Integrations",
    "Settings",
  ],
  expanded: { under: "Data", items: ["Sources", "Records", "Activity"] },
  activeItem: "Sources",
} as const

export const HERO_TABLE_DEFAULT = {
  title: "Data sources",
  columns: ["Source", "Last updated", "Status"],
  rows: [
    { name: "User profiles", updated: "2 min ago", status: "Synced" },
    { name: "Form submissions", updated: "12 min ago", status: "Needs review" },
    { name: "Content library", updated: "8 min ago", status: "Synced" },
    { name: "Activity events", updated: "1 hr ago", status: "Processing" },
    { name: "Messages", updated: "Yesterday", status: "Paused" },
    { name: "Uploaded files", updated: "Yesterday", status: "Synced" },
    // Seventh row, per the frame. The card is a fixed 680px, so this one
    // only ever shows through the table's bottom fade — which is exactly
    // what Figma does with it, and without it that band reads as empty
    // where the design still has rows.
    { name: "Summit Works", updated: "Yesterday", status: "Synced" },
  ],
} as const

export const HERO_TABLE_PERSONALIZED = {
  title: "Form submissions",
  columns: ["Submission", "Submitted", "Status"],
  selectedRow: "Contact form #1048",
  rows: [
    {
      name: "Contact form #1048",
      updated: "12 min ago",
      status: "Needs review",
    },
    {
      name: "Newsletter signup #1047",
      updated: "18 min ago",
      status: "Complete",
    },
    {
      name: "Support request #1046",
      updated: "32 min ago",
      status: "Complete",
    },
    { name: "Feedback form #1045", updated: "46 min ago", status: "Complete" },
    { name: "General inquiry #1044", updated: "1 hr ago", status: "Complete" },
    { name: "Callback request #1042", updated: "2 hr ago", status: "Complete" },
    { name: "Summit Works", updated: "Yesterday", status: "Complete" },
  ],
} as const

export const HERO_AGENT_EMPTY_STATE = {
  title: "Ask about your workspace",
  body: "The agent understands what's on screen, finds relevant data, and can take action in your product.",
} as const

export const HERO_COMPOSER_PLACEHOLDER = "Message the agent ..."

export const HERO_PANEL_TITLE = "Your Agent"

/** Which storyboard step each message first appears on. */
export const HERO_MESSAGES = [
  { step: 1, role: "user", text: "Why does this form submission need review?" },
  {
    step: 3,
    role: "agent",
    text: "Should I check the missing fields\nor review the full submission?",
  },
  { step: 4, role: "user", text: "Missing fields" },
  {
    step: 5,
    role: "agent",
    text: "In this form (#1048), the Email field is not filled out.",
  },
] as const

/** Shown inside the step-5 agent message. */
export const HERO_FIELD_TABLE = {
  rows: [
    { label: "Full name", value: "Jordan Lee", missing: false },
    { label: "Email address", value: "Not provided", missing: true },
    { label: "Phone number", value: "+1 415 555 0148", missing: false },
    { label: "Message", value: "I'd like to learn more", missing: false },
  ],
} as const

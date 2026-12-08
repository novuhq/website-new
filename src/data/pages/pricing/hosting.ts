import { ROUTE } from "@/constants/routes"

import type { IHostingProps } from "@/components/pages/pricing/hosting/types"

export const PRICING_HOSTING: Omit<IHostingProps, "className"> = {
  title: "Our cloud or yours.",
  subtitle: "Same Novu either way.",
  description:
    "Start on Novu Cloud in minutes. Move inside your own network when compliance asks.",
  cloud: {
    label: "Our cloud",
    option: {
      id: "cloud",
      icon: "novu",
      eyebrow: "Every plan",
      title: "Novu Cloud",
      description: "Live today. We run, patch and scale it.",
      features: [
        { label: "Nothing to deploy or maintain" },
        { label: "Data stays in the US or EU" },
        { label: "99.9% uptime SLA from Pro" },
        { label: "SOC 2 and ISO 27001 reports from Team" },
      ],
      cta: {
        kind: "link",
        label: "Start for free",
        variant: "primary",
        href: String(ROUTE.dashboardV2SignUp),
        clickText: "start_for_free",
      },
    },
  },
  own: {
    label: "Your cloud",
    compare: {
      label: "Open source vs Enterprise Self-hosted",
      href: String(ROUTE.docsProjectDifferences),
      clickText: "open_source_vs_enterprise_self_hosted",
    },
    selfHosted: {
      id: "self_hosted",
      icon: "shield",
      eyebrow: "Enterprise",
      title: "Enterprise self-hosted",
      description: "Pass security review, keep data in-house.",
      featuresLabel: "Open source, plus",
      features: [
        { label: "SSO, RBAC and audit logs" },
        { label: "Helm and Kubernetes tooling", marks: ["k8s", "helm"] },
        { label: "Dedicated support, custom SLAs" },
        { label: "Multi-region or fully air-gapped" },
        { label: "Data never leaves your network" },
      ],
      cta: {
        kind: "scheduling",
        label: "Book a meeting",
        variant: "secondary",
        clickText: "book_a_meeting",
        source: "pricing_hosting_self_hosted",
      },
    },
    openSource: {
      id: "open_source",
      icon: "github",
      eyebrow: "Free",
      title: "Open source",
      description:
        "Own the code. Run it free, with community support on Discord.",
      link: {
        label: "View on GitHub",
        href: String(ROUTE.github),
        clickText: "view_on_github",
      },
    },
  },
}

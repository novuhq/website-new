import { HOME_COMPLIANCE } from "@/data/pages/home"

import type { IEnterpriseProps } from "@/components/pages/pricing/enterprise/types"

// Certifications, regions and trust points come from the homepage's
// compliance section, so the two pages can't drift apart.
export const PRICING_ENTERPRISE = {
  eyebrow: "Enterprise",
  title: "Ready for your security review.",
  description:
    "Custom pricing from 5M runs a month, with SSO, SCIM, a HIPAA BAA, a custom SLA and self-hosting.",
  certifications: HOME_COMPLIANCE.certifications,
  regions: HOME_COMPLIANCE.regions,
  features: HOME_COMPLIANCE.features,
  callAction: {
    label: "Talk to sales",
    clickLocation: "pricing_enterprise",
    clickText: "talk_to_sales",
    source: "pricing_enterprise",
  },
} satisfies Omit<IEnterpriseProps, "className">

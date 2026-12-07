"use client"

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { TBillingPeriod } from "@/data/pages/pricing/plans"

interface IBillingPeriodContext {
  period: TBillingPeriod
  setPeriod: (period: TBillingPeriod) => void
}

const BillingPeriodContext = createContext<IBillingPeriodContext | null>(null)

/** Shares the monthly/annual choice between the plan cards and the table. */
function BillingPeriodProvider({ children }: { children: ReactNode }) {
  const [period, setPeriod] = useState<TBillingPeriod>("monthly")
  const value = useMemo(() => ({ period, setPeriod }), [period])

  return (
    <BillingPeriodContext.Provider value={value}>
      {children}
    </BillingPeriodContext.Provider>
  )
}

function useBillingPeriod() {
  const context = useContext(BillingPeriodContext)

  if (!context) {
    throw new Error(
      "useBillingPeriod must be used within BillingPeriodProvider"
    )
  }

  return context
}

export { BillingPeriodProvider, useBillingPeriod }

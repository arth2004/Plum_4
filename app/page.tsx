"use client"

import { BenefitProvider } from "@/context/BenefitContext"
import BenefitsFlow from "@/screens/BenefitsFlow"

export default function Home() {
  return (
    <BenefitProvider>
      <BenefitsFlow />
    </BenefitProvider>
  )
}

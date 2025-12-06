"use client"

import { useBenefit } from "@/context/BenefitContext"
import InputScreen from "@/screens/InputScreen"
import CategoryScreen from "@/screens/CategoryScreen"
import BenefitListScreen from "@/screens/BenefitListScreen"
import BenefitDetailScreen from "@/screens/BenefitDetailScreen"
import ActionPlanScreen from "@/screens/ActionPlanScreen"

export default function BenefitsFlow() {
  const { currentStep } = useBenefit()

  return (
    <div className="min-h-screen bg-background">
      {currentStep === "input" && <InputScreen />}
      {currentStep === "classify" && <CategoryScreen />}
      {(currentStep === "category" || currentStep === "benefits") && <BenefitListScreen />}
      {(currentStep === "detail" || currentStep === "plan") && <BenefitDetailScreen />}
      {currentStep === "plan" && <ActionPlanScreen />}
    </div>
  )
}

"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type BenefitCategory = "Dental" | "Vision" | "Mental Health" | "OPD" | null

export interface Benefit {
  id: string
  title: string
  category: BenefitCategory
  description: string
  coverage: string
  icon: string
}

export interface ActionPlan {
  steps: string[]
}

interface BenefitContextType {
  userQuery: string
  setUserQuery: (query: string) => void
  selectedCategory: BenefitCategory
  setSelectedCategory: (category: BenefitCategory) => void
  benefits: Benefit[]
  setBenefits: (benefits: Benefit[]) => void
  selectedBenefit: Benefit | null
  setSelectedBenefit: (benefit: Benefit | null) => void
  actionPlan: ActionPlan | null
  setActionPlan: (plan: ActionPlan | null) => void
  currentStep: "input" | "classify" | "category" | "benefits" | "detail" | "plan"
  setCurrentStep: (step: "input" | "classify" | "category" | "benefits" | "detail" | "plan") => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

const BenefitContext = createContext<BenefitContextType | undefined>(undefined)

export function BenefitProvider({ children }: { children: ReactNode }) {
  const [userQuery, setUserQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<BenefitCategory>(null)
  const [benefits, setBenefits] = useState<Benefit[]>([])
  const [selectedBenefit, setSelectedBenefit] = useState<Benefit | null>(null)
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null)
  const [currentStep, setCurrentStep] = useState<"input" | "classify" | "category" | "benefits" | "detail" | "plan">(
    "input",
  )
  const [isLoading, setIsLoading] = useState(false)

  return (
    <BenefitContext.Provider
      value={{
        userQuery,
        setUserQuery,
        selectedCategory,
        setSelectedCategory,
        benefits,
        setBenefits,
        selectedBenefit,
        setSelectedBenefit,
        actionPlan,
        setActionPlan,
        currentStep,
        setCurrentStep,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </BenefitContext.Provider>
  )
}

export function useBenefit() {
  const context = useContext(BenefitContext)
  if (!context) {
    throw new Error("useBenefit must be used within BenefitProvider")
  }
  return context
}

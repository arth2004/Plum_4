import benefitsData from "@/data/benefits.json"
import type { Benefit, BenefitCategory } from "@/context/BenefitContext"

export function getBenefitsByCategory(category: BenefitCategory): Benefit[] {
  if (!category) return []
  return (benefitsData as Benefit[]).filter((b: Benefit) => b.category === category)
}

export function getBenefitById(id: string): Benefit | undefined {
  return (benefitsData as Benefit[]).find((b: Benefit) => b.id === id)
}

export function getAllBenefits(): Benefit[] {
  return benefitsData as Benefit[]
}
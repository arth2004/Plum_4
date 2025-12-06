import type { BenefitCategory } from "@/context/BenefitContext"

export function normalizeCategory(input: string): BenefitCategory {
  const normalized = input.trim().toLowerCase()
  const categoryMap: Record<string, BenefitCategory> = {
    dental: "Dental",
    vision: "Vision",
    mental: "Mental Health",
    "mental health": "Mental Health",
    opd: "OPD",
  }
  return categoryMap[normalized] || null
}

export function validateActionPlan(data: unknown): string[] | null {
  if (!Array.isArray(data)) return null
  if (data.length !== 3) return null
  if (data.every((item) => typeof item === "string")) return data as string[]
  return null
}

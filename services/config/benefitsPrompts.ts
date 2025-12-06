export const BenefitsPrompts = {
  classify: (text: string) => `
You are a benefits classification AI. Your ONLY job is to classify user input into exactly ONE category.

Available categories:
- Dental
- Vision
- Mental Health
- OPD

User input: "${text}"

Respond with ONLY the category name. No explanation. No extra text.
  `,

  actionPlan: (benefitTitle: string) => `
You are a benefits enrollment assistant. Create a clear, actionable 3-step plan.

Benefit: "${benefitTitle}"

Create a JSON array with exactly 3 steps to enroll in this benefit.
Format: ["Step 1: ...", "Step 2: ...", "Step 3: ..."]

Respond ONLY with the JSON array. No markdown. No explanation.
  `,
}

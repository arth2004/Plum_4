/**
 * Client-side AI service that calls server-side API routes
 * This keeps the API key secure on the server
 */



/**
 * Calls the server-side API route for classification
 */
async function callClassifyAPI(text: string): Promise<string> {
  const response = await fetch("/api/ai/classify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `API error: ${response.status} ${response.statusText}. ${errorData.error || ""}`
    );
  }

  const data = await response.json();
  return data.category;
}

/**
 * Calls the server-side API route for action plan generation
 */
async function callActionPlanAPI(benefitTitle: string): Promise<string[]> {
  const response = await fetch("/api/ai/action-plan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ benefitTitle }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `API error: ${response.status} ${response.statusText}. ${errorData.error || ""}`
    );
  }

  const data = await response.json();
  return data.steps;
}

export const benefitsAiService = {
  /**
   * Classifies user text into a benefit category
   * @param text - User input text to classify
   * @returns Promise resolving to a valid category name
   * @throws Error if classification fails and fallback is unavailable
   */
  async classify(text: string): Promise<string> {
    if (!text || !text.trim()) {
      throw new Error("Text input is required for classification");
    }

    console.log("[AI] Classifying text:", text);

    try {
      const category = await callClassifyAPI(text);
      console.log("[AI] Classified as:", category);
      return category;
    } catch (error) {
      console.error("[AI] Classification error:", error);

      // Fallback: simple keyword matching
      const lowerText = text.toLowerCase();
      if (
        lowerText.includes("dental") ||
        lowerText.includes("teeth") ||
        lowerText.includes("tooth")
      ) {
        return "Dental";
      }
      if (
        lowerText.includes("vision") ||
        lowerText.includes("eye") ||
        lowerText.includes("glasses")
      ) {
        return "Vision";
      }
      if (
        lowerText.includes("mental") ||
        lowerText.includes("therapy") ||
        lowerText.includes("counseling")
      ) {
        return "Mental Health";
      }
      if (lowerText.includes("opd") || lowerText.includes("outpatient")) {
        return "OPD";
      }

      // Ultimate fallback
      console.warn("[AI] Using fallback category: OPD");
      return "OPD";
    }
  },

  /**
   * Generates a 3-step action plan for a benefit
   * @param benefitTitle - The title of the benefit
   * @returns Promise resolving to an array of exactly 3 action steps
   * @throws Error if generation fails
   */
  async generateActionPlan(benefitTitle: string): Promise<string[]> {
    if (!benefitTitle || !benefitTitle.trim()) {
      throw new Error("Benefit title is required for action plan generation");
    }

    console.log("[AI] Generating action plan for:", benefitTitle);

    try {
      const steps = await callActionPlanAPI(benefitTitle);
      console.log("[AI] Generated action plan:", steps);
      return steps;
    } catch (error) {
      console.error("[AI] Action plan generation error:", error);

      // Ultimate fallback: generic action plan
      const fallbackSteps = [
        `Research and select a ${benefitTitle} provider in your network`,
        `Complete the enrollment form and submit required documentation`,
        `Schedule your first appointment and activate your ${benefitTitle} coverage`,
      ];

      console.warn("[AI] Using hardcoded fallback action plan");
      return fallbackSteps;
    }
  },
}

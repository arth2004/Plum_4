import { NextRequest, NextResponse } from "next/server";
import { BenefitsPrompts } from "@/services/config/benefitsPrompts";

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

/**
 * Parses JSON array from AI response, handling markdown code blocks
 */
function parseActionPlan(response: string): string[] {
  try {
    // Remove markdown code blocks if present
    let cleaned = response.trim();
    cleaned = cleaned.replace(/^```json\s*/i, "");
    cleaned = cleaned.replace(/^```\s*/i, "");
    cleaned = cleaned.replace(/\s*```$/i, "");
    cleaned = cleaned.trim();

    
    // Parse JSON
    const parsed = JSON.parse(cleaned);

    // Ensure it's an array
    if (!Array.isArray(parsed)) {
      throw new Error("Response is not an array");
    }

    // Ensure exactly 3 steps
    if (parsed.length !== 3) {
      throw new Error(`Expected 3 steps, got ${parsed.length}`);
    }

    // Convert all to strings and validate
    return parsed.map((step, idx) => {
      const stepStr = String(step).trim();
      if (!stepStr) {
        throw new Error(`Step ${idx + 1} is empty`);
      }
      return stepStr;
    });
  } catch (error) {
    // Fallback: try to extract steps from text
    const lines = response
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.match(/^[\[\]{}",]/))
      .slice(0, 3);

    if (lines.length >= 3) {
      return lines.slice(0, 3);
    }

    // Ultimate fallback
    throw new Error("Failed to parse action plan");
  }
}

/**
 * Calls OpenAI API with the given prompt
 */
async function callOpenAI(prompt: string, useJsonMode: boolean = false): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OpenAI API key not found. Please set OPENAI_API_KEY environment variable."
    );
  }

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: useJsonMode
              ? "You are a helpful assistant that responds with valid JSON only."
              : "You are a helpful assistant that responds concisely.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: useJsonMode ? 500 : 100,
        ...(useJsonMode && {
          response_format: { type: "json_object" },
        }),
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `OpenAI API error: ${response.status} ${response.statusText}. ${
          errorData.error?.message || ""
        }`
      );
    }

    const data: OpenAIResponse = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error("No content in OpenAI response");
    }

    return content;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unknown error calling OpenAI API");
  }
}

export async function POST(request: NextRequest) {
  try {
    const { benefitTitle } = await request.json();

    if (!benefitTitle || !benefitTitle.trim()) {
      return NextResponse.json(
        { error: "Benefit title is required" },
        { status: 400 }
      );
    }

    const prompt = BenefitsPrompts.actionPlan(benefitTitle);
    console.log("[API] Action plan prompt:", prompt);

    try {
      // Request JSON format explicitly
      const jsonPrompt = `${prompt}\n\nIMPORTANT: Respond with a JSON object containing a "steps" array with exactly 3 strings. Format: {"steps": ["Step 1: ...", "Step 2: ...", "Step 3: ..."]}`;

      const response = await callOpenAI(jsonPrompt, true);
      console.log("[API] Action plan raw response:", response);

      // Parse the JSON response
      const parsed = JSON.parse(response);
      let steps: string[] = [];

      // Handle different response formats
      if (Array.isArray(parsed)) {
        steps = parsed;
      } else if (parsed.steps && Array.isArray(parsed.steps)) {
        steps = parsed.steps;
      } else if (parsed.actionPlan && Array.isArray(parsed.actionPlan)) {
        steps = parsed.actionPlan;
      } else {
        // Try to extract from text response
        steps = parseActionPlan(response);
      }

      // Validate and normalize
      const normalizedSteps = parseActionPlan(JSON.stringify(steps));
      console.log("[API] Generated action plan:", normalizedSteps);

      return NextResponse.json({ steps: normalizedSteps });
    } catch (error) {
      console.error("[API] Action plan generation error:", error);

      // Try one more time without JSON mode for better compatibility
      try {
        const textPrompt = `${BenefitsPrompts.actionPlan(
          benefitTitle
        )}\n\nRespond with ONLY a JSON array. No markdown. Example: ["Step 1: ...", "Step 2: ...", "Step 3: ..."]`;
        const response = await callOpenAI(textPrompt, false);
        const steps = parseActionPlan(response);
        console.log("[API] Generated action plan (fallback method):", steps);
        return NextResponse.json({ steps });
      } catch (fallbackError) {
        console.error("[API] Fallback generation also failed:", fallbackError);

        // Ultimate fallback: generic action plan
        const fallbackSteps = [
          `Research and select a ${benefitTitle} provider in your network`,
          `Complete the enrollment form and submit required documentation`,
          `Schedule your first appointment and activate your ${benefitTitle} coverage`,
        ];

        console.warn("[API] Using hardcoded fallback action plan");
        return NextResponse.json({ steps: fallbackSteps });
      }
    }
  } catch (error) {
    console.error("[API] Request error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


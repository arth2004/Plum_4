import { NextRequest, NextResponse } from "next/server";
import { BenefitsPrompts } from "@/services/config/benefitsPrompts";

const VALID_CATEGORIES = ["Dental", "Vision", "Mental Health", "OPD"] as const;
type ValidCategory = (typeof VALID_CATEGORIES)[number];

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

/**
 * Validates and normalizes category response from AI
 */
function normalizeCategory(response: string): ValidCategory {
  const normalized = response.trim();

  // Direct match
  if (VALID_CATEGORIES.includes(normalized as ValidCategory)) {
    return normalized as ValidCategory;
  }

  // Case-insensitive match
  const lowerResponse = normalized.toLowerCase();
  for (const category of VALID_CATEGORIES) {
    if (category.toLowerCase() === lowerResponse) {
      return category;
    }
  }

  // Partial match (e.g., "Dental Care" -> "Dental")
  for (const category of VALID_CATEGORIES) {
    if (
      lowerResponse.includes(category.toLowerCase()) ||
      category.toLowerCase().includes(lowerResponse)
    ) {
      return category;
    }
  }

  // Default fallback
  return "OPD";
}

/**
 * Calls OpenAI API with the given prompt
 */
async function callOpenAI(prompt: string): Promise<string> {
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
            content: "You are a helpful assistant that responds concisely.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 100,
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
    const { text } = await request.json();

    if (!text || !text.trim()) {
      return NextResponse.json(
        { error: "Text input is required" },
        { status: 400 }
      );
    }

    const prompt = BenefitsPrompts.classify(text);
    console.log("[API] Classify prompt:", prompt);

    try {
      const response = await callOpenAI(prompt);
      console.log("[API] Classify raw response:", response);

      const category = normalizeCategory(response);
      console.log("[API] Classified as:", category);

      return NextResponse.json({ category });
    } catch (error) {
      console.error("[API] Classification error:", error);

      // Fallback: simple keyword matching
      const lowerText = text.toLowerCase();
      if (
        lowerText.includes("dental") ||
        lowerText.includes("teeth") ||
        lowerText.includes("tooth")
      ) {
        return NextResponse.json({ category: "Dental" });
      }
      if (
        lowerText.includes("vision") ||
        lowerText.includes("eye") ||
        lowerText.includes("glasses")
      ) {
        return NextResponse.json({ category: "Vision" });
      }
      if (
        lowerText.includes("mental") ||
        lowerText.includes("therapy") ||
        lowerText.includes("counseling")
      ) {
        return NextResponse.json({ category: "Mental Health" });
      }
      if (lowerText.includes("opd") || lowerText.includes("outpatient")) {
        return NextResponse.json({ category: "OPD" });
      }

      // Ultimate fallback
      console.warn("[API] Using fallback category: OPD");
      return NextResponse.json({ category: "OPD" });
    }
  } catch (error) {
    console.error("[API] Request error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


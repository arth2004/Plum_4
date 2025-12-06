"use client";

import { useEffect } from "react";
import { useBenefit } from "@/context/BenefitContext";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { benefitsAiService } from "@/services/ai/aiService";

export default function CategoryScreen() {
  const {
    userQuery,
    setSelectedCategory,
    setCurrentStep,
    isLoading,
    setIsLoading,
  } = useBenefit();

  useEffect(() => {
    let isMounted = true;

    const classifyText = async () => {
      if (!userQuery.trim()) {
        setIsLoading(false);
        setCurrentStep("input");
        return;
      }

      try {
        setIsLoading(true);
        const category = await benefitsAiService.classify(userQuery);

        if (isMounted) {
          setSelectedCategory(
            category as "Dental" | "Vision" | "Mental Health" | "OPD" | null
          );
          setIsLoading(false);
          setCurrentStep("category");
        }
      } catch (error) {
        console.error("Classification error:", error);
        // Fallback: use OPD category
        if (isMounted) {
          setSelectedCategory("OPD");
          setIsLoading(false);
          setCurrentStep("category");
        }
      }
    };

    classifyText();

    return () => {
      isMounted = false;
    };
  }, [userQuery, setSelectedCategory, setCurrentStep, setIsLoading]);

  if (!isLoading) return null;

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-b from-muted/10 via-background to-muted/30">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <Card className="w-full max-w-md p-8 md:p-12 border border-border/50 shadow-2xl fade-in bg-card/98 backdrop-blur-xl">
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-4">
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center scale-in shadow-lg">
              <Loader2 className="w-8 h-8 text-primary-foreground animate-spin" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">
              Analyzing Your Needs
            </h2>
            <p className="text-base text-muted-foreground">
              Our AI is classifying your request...
            </p>
          </div>

          <div className="bg-muted/60 border border-border/50 rounded-lg p-4 transition-all duration-300">
            <p className="text-sm text-muted-foreground">"{userQuery}"</p>
          </div>

          <div className="flex justify-center gap-2 py-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-primary/70"
                style={{
                  animation: `pulse 1.4s cubic-bezier(0.4, 0, 0.6, 1) ${
                    i * 0.2
                  }s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { useBenefit } from "@/context/BenefitContext";
import BenefitCardSkeleton from "@/components/BenefitCardSkeleton";
import BenefitCard from "@/components/BenefitCard";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getBenefitsByCategory } from "@/services/data/benefitsRepo";

export default function BenefitListScreen() {
  const {
    selectedCategory,
    benefits,
    setBenefits,
    setSelectedBenefit,
    setCurrentStep,
    isLoading,
    setIsLoading,
  } = useBenefit();

  useEffect(() => {
    if (!selectedCategory) {
      setCurrentStep("input");
      return;
    }

    setIsLoading(true);
    // Simulate a brief loading state for better UX
    const timer = setTimeout(() => {
      const categoryBenefits = getBenefitsByCategory(selectedCategory);
      setBenefits(categoryBenefits);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [selectedCategory, setBenefits, setIsLoading, setCurrentStep]);

  return (
    <div className="min-h-screen px-4 py-12 bg-gradient-to-b from-muted/10 via-background to-muted/30">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="max-w-4xl mx-auto">
        <div className="mb-12 slide-down">
          <Button
            onClick={() => setCurrentStep("input")}
            variant="ghost"
            className="mb-8 text-muted-foreground hover:text-foreground hover:bg-muted/50 h-10 px-3 transition-all duration-300 press-scale rounded-lg"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h2 className="text-5xl font-bold tracking-tight text-foreground mb-3">
            {selectedCategory} Benefits
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose from our carefully curated {selectedCategory?.toLowerCase()}{" "}
            plans
          </p>
        </div>

        <div className="space-y-4">
          {isLoading ? (
            <>
              <BenefitCardSkeleton />
              <BenefitCardSkeleton />
              <BenefitCardSkeleton />
            </>
          ) : benefits.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No benefits found for {selectedCategory} category.
              </p>
              <Button
                onClick={() => setCurrentStep("input")}
                variant="outline"
                className="mt-4"
              >
                Try a different search
              </Button>
            </div>
          ) : (
            benefits.map((benefit, idx) => (
              <div
                key={benefit.id}
                style={{
                  animation: `slideUp 0.5s cubic-bezier(0.23, 1, 0.320, 1) ${
                    idx * 0.08
                  }s backwards`,
                }}
              >
                <BenefitCard
                  benefit={benefit}
                  onClick={() => {
                    setSelectedBenefit(benefit);
                    setCurrentStep("detail");
                  }}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

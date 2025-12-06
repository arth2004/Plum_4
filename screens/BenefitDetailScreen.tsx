"use client";

import { useBenefit } from "@/context/BenefitContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ActionPlanSkeleton from "@/components/ActionPlanSkeleton";
import { ArrowLeft, Zap, Shield, CheckCircle2, RefreshCw } from "lucide-react";
import { benefitsAiService } from "@/services/ai/aiService";

export default function BenefitDetailScreen() {
  const {
    selectedBenefit,
    actionPlan,
    setActionPlan,
    setCurrentStep,
    isLoading,
    setIsLoading,
  } = useBenefit();

  const handleGeneratePlan = async () => {
    if (!selectedBenefit) return;

    setIsLoading(true);

    try {
      const steps = await benefitsAiService.generateActionPlan(
        selectedBenefit.title
      );
      setActionPlan({ steps });
      setCurrentStep("plan");
    } catch (error) {
      console.error("Action plan generation error:", error);
      // Fallback action plan
      setActionPlan({
        steps: [
          `Research and select a ${selectedBenefit.title} provider in your network`,
          "Complete the enrollment form and submit required documentation",
          `Schedule your first appointment and activate your ${selectedBenefit.title} coverage`,
        ],
      });
      setCurrentStep("plan");
    } finally {
      setIsLoading(false);
    }
  };

  if (!selectedBenefit) return null;

  return (
    <div className="min-h-screen px-4 py-12 bg-linear-to-b from-muted/10 via-background to-muted/30">
      <div className="fixed inset-0 -z-10 bg-linear-to-br from-primary/5 via-background to-accent/5" />

      <div className="max-w-3xl mx-auto">
        <Button
          onClick={() => setCurrentStep("benefits")}
          variant="ghost"
          className="mb-8 text-muted-foreground hover:text-foreground hover:bg-muted/50 h-10 px-3 transition-all duration-300 press-scale rounded-lg"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to benefits
        </Button>

        <Card className="border border-border/50 shadow-2xl fade-in bg-card/98 backdrop-blur-xl overflow-hidden hover-lift interactive-feedback">
          <div className="p-8 md:p-12">
            <div className="flex items-start justify-between mb-10">
              <div className="space-y-3 flex-1">
                <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/15 border border-primary/30 hover:bg-primary/25 hover:border-primary/40 transition-all duration-300">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {selectedBenefit.category}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                  {selectedBenefit.title}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {selectedBenefit.description}
                </p>
              </div>
              <div className="text-5xl ml-6 flex-shrink-0 hover:scale-110 transition-transform duration-300 cursor-pointer">
                {selectedBenefit.icon}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-10 pb-10 border-b border-border/30">
              <div className="bg-primary/8 rounded-lg p-6 border border-primary/20 hover:bg-primary/12 hover:border-primary/40 transition-all duration-300 cursor-pointer hover:shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                    Coverage
                  </p>
                </div>
                <p className="text-3xl font-bold text-primary">
                  {selectedBenefit.coverage}
                </p>
              </div>
              <div className="bg-accent/8 rounded-lg p-6 border border-accent/20 hover:bg-accent/12 hover:border-accent/40 transition-all duration-300 cursor-pointer hover:shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-5 h-5 text-accent" />
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                    Status
                  </p>
                </div>
                <p className="text-3xl font-bold text-accent">Available Now</p>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                What's Included
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Annual checkups",
                  "Preventive care",
                  "Emergency services",
                  "Treatment coverage",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {!actionPlan ? (
              <Button
                onClick={handleGeneratePlan}
                disabled={isLoading}
                size="lg"
                className="w-full h-13 text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:from-primary/95 hover:to-secondary/95 text-primary-foreground rounded-lg transition-all duration-300 disabled:opacity-50 shadow-md press-scale glow-on-focus"
              >
                {isLoading
                  ? "Generating Action Plan..."
                  : "Generate Action Plan"}
              </Button>
            ) : (
              <div className="space-y-4">
                {isLoading ? (
                  <ActionPlanSkeleton />
                ) : (
                  <>
                    <div className="space-y-3">
                      {actionPlan.steps.map((step, idx) => (
                        <div
                          key={idx}
                          style={{
                            animation: `slideUp 0.5s cubic-bezier(0.23, 1, 0.320, 1) ${
                              idx * 0.1
                            }s backwards`,
                          }}
                          className="flex gap-4 p-5 bg-muted/40 border border-border/40 rounded-lg hover:bg-muted/60 hover:border-primary/40 transition-all duration-300 hover:shadow-md group cursor-pointer"
                        >
                          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground font-bold text-sm flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                            {idx + 1}
                          </div>
                          <p className="text-foreground leading-relaxed pt-0.5 group-hover:text-foreground transition-colors">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                    <Button
                      onClick={handleGeneratePlan}
                      disabled={isLoading}
                      variant="outline"
                      className="w-full mt-4 border-border/60 hover:bg-muted/40 transition-all duration-300 press-scale"
                    >
                      <RefreshCw
                        className={`w-4 h-4 mr-2 ${
                          isLoading ? "animate-spin" : ""
                        }`}
                      />
                      {isLoading ? "Regenerating..." : "Regenerate Action Plan"}
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

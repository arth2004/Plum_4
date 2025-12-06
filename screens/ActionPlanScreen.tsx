"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useBenefit } from "@/context/BenefitContext"
import { CheckCircle2, ArrowRight } from "lucide-react"

export default function ActionPlanScreen() {
  const { selectedBenefit, actionPlan, setCurrentStep } = useBenefit()

  if (!selectedBenefit || !actionPlan) return null

  return (
    <div className="min-h-screen px-4 py-12 bg-linear-to-b from-muted/10 via-background to-muted/30">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="max-w-2xl mx-auto">
        <Card className="border border-border/50 shadow-2xl fade-in bg-card/98 backdrop-blur-xl p-8 md:p-12 text-center hover-lift interactive-feedback">
          <div className="mb-12 space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary via-secondary to-accent scale-in shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-bold tracking-tight text-foreground">You're All Set!</h1>
              <p className="text-xl text-muted-foreground">
                Your personalized action plan for{" "}
                <span className="font-semibold text-foreground">{selectedBenefit.title}</span> is ready
              </p>
            </div>

            <div className="my-10 p-6 bg-primary/8 border border-primary/20 rounded-lg hover:bg-primary/12 hover:border-primary/40 transition-all duration-300">
              <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-2">Next Steps</p>
              <p className="text-lg text-foreground font-semibold">
                Follow the 3-step action plan to complete your enrollment
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={() => setCurrentStep("input")}
              variant="outline"
              className="flex-1 h-12 rounded-lg border-border/60 hover:bg-muted/40 transition-all duration-300 press-scale glow-on-focus"
            >
              Explore More Benefits
            </Button>
            <Button
              size="lg"
              className="flex-1 h-12 bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:from-primary/95 hover:to-secondary/95 text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 shadow-md transition-all press-scale glow-on-focus"
            >
              Proceed to Enrollment
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

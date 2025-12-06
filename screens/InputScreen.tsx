"use client";

import type React from "react";
import { useState } from "react";
import { useBenefit } from "@/context/BenefitContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ArrowRight, Sparkles } from "lucide-react";

export default function InputScreen() {
  const { setUserQuery, setCurrentStep, setIsLoading } = useBenefit();
  const [input, setInput] = useState("");

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setUserQuery(input.trim());
    setIsLoading(true);
    setCurrentStep("classify");
    // The CategoryScreen will handle the AI classification
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-12 bg-gradient-to-b from-muted/10 via-background to-muted/30">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <Card className="w-full max-w-2xl p-8 md:p-16 border border-border/50 shadow-2xl fade-in bg-card/98 backdrop-blur-xl hover-lift interactive-feedback">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent mb-8 scale-in shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
            <Sparkles className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-4 text-balance leading-tight">
            Discover Your Perfect Benefits
          </h1>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Use AI to find health coverage tailored to your needs. Get
            personalized recommendations instantly.
          </p>
        </div>

        <div className="space-y-4 mb-10">
          <div className="relative group">
            <Input
              placeholder="I need dental coverage for my family..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="h-14 text-base px-5 bg-input border border-border/60 rounded-lg focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary/80 transition-all placeholder:text-muted-foreground/70 shadow-sm focus-within-highlight group-focus-within:shadow-md"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!input.trim()}
            size="lg"
            className="w-full h-13 text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:from-primary/95 hover:to-secondary/95 text-primary-foreground rounded-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 shadow-md press-scale glow-on-focus"
          >
            Discover Benefits
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border/40"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-3 bg-card text-muted-foreground text-xs font-semibold uppercase tracking-wider">
              Popular Searches
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            "Dental Coverage",
            "Vision Insurance",
            "Mental Health Support",
            "OPD Coverage",
          ].map((tag, idx) => (
            <button
              key={tag}
              onClick={() => setInput(tag)}
              style={{
                animation: `slideUp 0.5s cubic-bezier(0.23, 1, 0.320, 1) ${
                  idx * 0.05
                }s backwards`,
              }}
              className="px-4 py-3 bg-muted/60 hover:bg-muted/100 text-muted-foreground hover:text-foreground text-sm font-medium rounded-lg transition-all duration-300 border border-border/40 hover:border-primary/60 hover:shadow-md hover:ring-1 hover:ring-primary/30 press-scale cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

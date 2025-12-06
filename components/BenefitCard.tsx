"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import type { Benefit } from "@/context/BenefitContext"

interface BenefitCardProps {
  benefit: Benefit
  onClick: () => void
}

export default function BenefitCard({ benefit, onClick }: BenefitCardProps) {
  return (
    <Card className="p-6 md:p-7 cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-primary/40 border border-border/50 bg-card/80 hover:bg-card/100 backdrop-blur-sm group hover-lift press-scale">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{benefit.category}</p>
          <h3 className="text-xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
            {benefit.title}
          </h3>
        </div>
        <div className="text-4xl ml-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300 cursor-pointer">
          {benefit.icon}
        </div>
      </div>

      <p className="text-muted-foreground mb-5 leading-relaxed text-sm group-hover:text-foreground/80 transition-colors duration-300">
        {benefit.description}
      </p>

      <div className="flex items-center justify-between pt-5 border-t border-border/30 group-hover:border-primary/20 transition-colors duration-300">
        <p className="text-sm font-semibold text-primary group-hover:text-primary/90 transition-colors">
          {benefit.coverage}
        </p>
        <Button
          onClick={onClick}
          className="rounded-md text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 h-9 px-4 flex items-center gap-1.5 group/btn shadow-sm hover:shadow-md glow-on-focus"
        >
          View Details
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform duration-200" />
        </Button>
      </div>
    </Card>
  )
}

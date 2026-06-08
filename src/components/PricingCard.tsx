import React from "react"
import { Check, Zap } from "lucide-react"
import { GradientButton } from "./GradientButton"

interface PricingCardProps {
  title: string
  price: string
  period?: string
  description: string
  features: string[]
  isPopular?: boolean
  ctaText?: string
  onCtaClick?: () => void
}

export function PricingCard({
  title,
  price,
  period = "/mo",
  description,
  features,
  isPopular = false,
  ctaText = "Get Started",
  onCtaClick,
}: PricingCardProps) {
  return (
    <div
      className={`relative rounded-3xl border p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 overflow-hidden ${
        isPopular
          ? "border-cyber-purple bg-gradient-to-b from-[#111118] to-[#140b25] shadow-[0_0_40px_rgba(139,92,246,0.15)]"
          : "border-white/5 bg-[#111118]/80 hover:border-white/10"
      }`}
    >
      {/* Popular Badge */}
      {isPopular && (
        <span className="absolute top-4 right-4 bg-gradient-to-r from-cyber-purple to-cyber-pink text-white text-[10px] font-black tracking-wider uppercase px-3.5 py-1 rounded-full flex items-center gap-1">
          <Zap className="w-3 h-3 fill-current" /> Most Popular
        </span>
      )}

      <div>
        <h3 className="text-white font-extrabold text-lg tracking-tight mb-2">{title}</h3>
        <p className="text-white/40 text-xs leading-relaxed mb-6">{description}</p>

        {/* Pricing tag */}
        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-4xl font-black text-white tracking-tight">{price}</span>
          {price !== "Free" && price !== "Custom" && (
            <span className="text-white/40 text-sm font-semibold">{period}</span>
          )}
        </div>

        <hr className="border-white/5 mb-6" />

        {/* Feature listings */}
        <ul className="flex flex-col gap-3.5 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-white/70">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                isPopular ? "bg-cyber-purple/10 text-cyber-purple" : "bg-white/5 text-white/50"
              }`}>
                <Check className="w-3 h-3" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <GradientButton
        onClick={onCtaClick}
        variant={isPopular ? "primary" : "outline"}
        className="w-full"
      >
        {ctaText}
      </GradientButton>
    </div>
  )
}

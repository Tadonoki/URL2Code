import React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: "purple" | "pink" | "cyan" | "default"
  hoverGlow?: boolean
}

export function GlassCard({
  children,
  className,
  variant = "default",
  hoverGlow = true,
  ...props
}: GlassCardProps) {
  const variantClasses = {
    default: "glass-panel hover:border-white/10",
    purple: "glass-panel-purple hover:border-cyber-purple/30",
    pink: "glass-panel-pink hover:border-cyber-pink/30",
    cyan: "glass-panel-cyan hover:border-cyber-cyan/30",
  }

  const glowClasses = {
    default: "hover:shadow-[0_0_30px_rgba(255,255,255,0.03)]",
    purple: "hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]",
    pink: "hover:shadow-[0_0_30px_rgba(236,72,153,0.1)]",
    cyan: "hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]",
  }

  return (
    <div
      className={cn(
        "rounded-3xl p-6 transition-all duration-500 ease-out",
        variantClasses[variant],
        hoverGlow && glowClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

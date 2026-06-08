import React from "react"
import { cn } from "@/lib/utils"

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "premium" | "outline"
  size?: "sm" | "md" | "lg"
}

export function GradientButton({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: GradientButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 active:scale-95 cursor-pointer select-none overflow-hidden group"
  
  const sizeStyles = {
    sm: "px-4 py-2 text-sm rounded-xl",
    md: "px-6 py-3 text-base rounded-2xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
  }

  const variantStyles = {
    primary: "bg-gradient-to-r from-cyber-purple to-cyber-pink text-white hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]",
    secondary: "bg-gradient-to-r from-cyber-purple to-cyber-cyan text-white hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]",
    premium: "bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-cyan text-white hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]",
    outline: "bg-transparent border border-white/10 text-white hover:bg-white/5 hover:border-white/20",
  }

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {/* Glow highlight back layer */}
      {variant !== "outline" && (
        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}

import React from "react"

interface FeatureCardProps {
  title: string
  description: string
  icon: React.ComponentType<any>
  glowColor?: "purple" | "pink" | "cyan"
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  glowColor = "purple",
}: FeatureCardProps) {
  const glowBorderClasses = {
    purple: "hover:border-cyber-purple/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]",
    pink: "hover:border-cyber-pink/30 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)]",
    cyan: "hover:border-cyber-cyan/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]",
  }

  const iconWrapperClasses = {
    purple: "text-cyber-purple bg-cyber-purple/10 border-cyber-purple/20",
    pink: "text-cyber-pink bg-cyber-pink/10 border-cyber-pink/20",
    cyan: "text-cyber-cyan bg-cyber-cyan/10 border-cyber-cyan/20",
  }

  return (
    <div className={`group rounded-3xl border border-white/5 bg-[#111118]/80 p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 ${glowBorderClasses[glowColor]}`}>
      <div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 transition-transform group-hover:scale-110 duration-300 ${iconWrapperClasses[glowColor]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-white font-extrabold text-xl tracking-tight mb-3 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}

import React from "react"

interface StatsCardProps {
  title: string
  value: string
  change: string
  isPositive?: boolean
  icon: React.ComponentType<any>
  color?: "purple" | "pink" | "cyan"
}

export function StatsCard({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  color = "purple",
}: StatsCardProps) {
  const borderColors = {
    purple: "hover:border-cyber-purple/30 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.08)]",
    pink: "hover:border-cyber-pink/30 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.08)]",
    cyan: "hover:border-cyber-cyan/30 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.08)]",
  }

  const iconColors = {
    purple: "text-cyber-purple bg-cyber-purple/10 border-cyber-purple/20",
    pink: "text-cyber-pink bg-cyber-pink/10 border-cyber-pink/20",
    cyan: "text-cyber-cyan bg-cyber-cyan/10 border-cyber-cyan/20",
  }

  return (
    <div className={`group rounded-2xl border border-white/5 bg-[#111118]/80 p-6 flex flex-col justify-between transition-all duration-300 ${borderColors[color]}`}>
      <div className="flex items-center justify-between">
        <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">{title}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${iconColors[color]}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <span className="text-2xl font-black text-white">{value}</span>
        </div>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
          isPositive ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
        }`}>
          {change}
        </span>
      </div>
    </div>
  )
}

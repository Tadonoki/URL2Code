import React from "react"
import { ShieldCheck, Percent, Zap, Palette, Layers } from "lucide-react"

interface SimilarityScoreProps {
  score?: number
  layoutScore?: number
  colorScore?: number
  componentScore?: number
}

export function SimilarityScore({
  score = 92,
  layoutScore = 95,
  colorScore = 88,
  componentScore = 93,
}: SimilarityScoreProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
      {/* Big Match Card */}
      <div className="md:col-span-1 rounded-2xl border border-white/5 bg-gradient-to-br from-[#111118]/80 to-[#1b102b]/40 p-5 flex flex-col items-center justify-center text-center relative overflow-hidden">
        {/* Glow behind */}
        <div className="absolute w-24 h-24 rounded-full bg-cyber-purple/10 blur-xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative flex flex-col items-center">
          <span className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-2">Overall Match</span>
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* SVG circle meter */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="url(#purplePinkGradient)"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * score) / 100}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="purplePinkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-white">{score}</span>
              <span className="text-[10px] text-white/50 -mt-1">%</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-cyber-cyan text-xs font-semibold mt-3 bg-cyber-cyan/10 px-2 py-0.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" /> High Similarity
          </div>
        </div>
      </div>

      {/* Breakdowns columns */}
      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Layout similarity */}
        <div className="rounded-2xl border border-white/5 bg-[#111118]/80 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 rounded-xl bg-cyber-purple/10 flex items-center justify-center border border-cyber-purple/20">
              <Layers className="w-4 h-4 text-cyber-purple" />
            </div>
            <span className="text-sm font-black text-white">{layoutScore}%</span>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Layout Architecture</h4>
            <p className="text-white/40 text-xs mt-1">Grid grids, column partitions and block distributions matched.</p>
            {/* Loading/Score progress bar */}
            <div className="w-full bg-white/5 rounded-full h-1 mt-3.5">
              <div className="bg-cyber-purple h-1 rounded-full" style={{ width: `${layoutScore}%` }} />
            </div>
          </div>
        </div>

        {/* Color Match */}
        <div className="rounded-2xl border border-white/5 bg-[#111118]/80 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 rounded-xl bg-cyber-pink/10 flex items-center justify-center border border-cyber-pink/20">
              <Palette className="w-4 h-4 text-cyber-pink" />
            </div>
            <span className="text-sm font-black text-white">{colorScore}%</span>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Color System</h4>
            <p className="text-white/40 text-xs mt-1">Hexadecimal background tones and component palettes aligned.</p>
            {/* Progress bar */}
            <div className="w-full bg-white/5 rounded-full h-1 mt-3.5">
              <div className="bg-cyber-pink h-1 rounded-full" style={{ width: `${colorScore}%` }} />
            </div>
          </div>
        </div>

        {/* Component Align */}
        <div className="rounded-2xl border border-white/5 bg-[#111118]/80 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 rounded-xl bg-cyber-cyan/10 flex items-center justify-center border border-cyber-cyan/20">
              <Zap className="w-4 h-4 text-cyber-cyan" />
            </div>
            <span className="text-sm font-black text-white">{componentScore}%</span>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Component Extraction</h4>
            <p className="text-white/40 text-xs mt-1">Extracted buttons, header navigations, and card blocks identified.</p>
            {/* Progress bar */}
            <div className="w-full bg-white/5 rounded-full h-1 mt-3.5">
              <div className="bg-cyber-cyan h-1 rounded-full" style={{ width: `${componentScore}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

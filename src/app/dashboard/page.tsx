"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  Layers,
  Zap,
  Gauge,
  Percent,
  Plus,
  Play,
  ArrowRight,
  ShieldAlert,
} from "lucide-react"
import { authClient } from "@/lib/auth-client"
import { Sidebar } from "@/components/Sidebar"
import { StatsCard } from "@/components/StatsCard"
import { HistoryTable, HistoryItem } from "@/components/HistoryTable"
import { GlassCard } from "@/components/GlassCard"
import { GradientButton } from "@/components/GradientButton"

export default function DashboardPage() {
  const [urlInput, setUrlInput] = useState("")

  const [history, setHistory] = useState<HistoryItem[]>([])
  const [stats, setStats] = useState([
    { title: "Total Generations", value: "0", change: "stable", icon: Layers, color: "purple" as const },
    { title: "URLs Processed", value: "0", change: "stable", icon: Zap, color: "pink" as const },
    { title: "Average Similarity", value: "0%", change: "stable", icon: Percent, color: "cyan" as const },
    { title: "Success Rate", value: "0%", change: "stable", icon: Gauge, color: "purple" as const },
  ])

  const session = authClient.useSession()

  useEffect(() => {
    // Redirect if checked and user is not authenticated
    if (session.isPending === false && !session.data) {
      window.location.href = "/login"
      return
    }

    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects")
        if (res.ok) {
          const list = await res.json()
          
          // Map database projects to History items
          const mapped: HistoryItem[] = list.map((item: any) => ({
            id: item.id,
            title: item.title,
            url: item.url,
            similarity: item.similarityScore,
            status: item.status,
            date: new Date(item.createdAt).toISOString().split("T")[0],
          }))
          setHistory(mapped)

          // Compute stats
          const total = mapped.length
          const successItems = mapped.filter((x) => x.status === "success")
          const successRate = total > 0 ? ((successItems.length / total) * 100).toFixed(1) : "0"
          
          let sumSimilarity = 0
          successItems.forEach((x) => sumSimilarity += x.similarity)
          const avgSimilarity = successItems.length > 0 ? (sumSimilarity / successItems.length).toFixed(1) : "0"

          setStats([
            { title: "Total Generations", value: String(total), change: "realtime", icon: Layers, color: "purple" as const },
            { title: "URLs Processed", value: String(total), change: "realtime", icon: Zap, color: "pink" as const },
            { title: "Average Similarity", value: `${avgSimilarity}%`, change: "match score", icon: Percent, color: "cyan" as const },
            { title: "Success Rate", value: `${successRate}%`, change: "stable", icon: Gauge, color: "purple" as const },
          ])
        }
      } catch (e) {}
    }

    if (session.data) {
      fetchProjects()
    }
  }, [session.isPending, session.data])

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!urlInput) return
    window.location.href = `/generate?url=${encodeURIComponent(urlInput)}`
  }

  return (
    <div className="flex flex-col lg:flex-row bg-[#050505] text-white min-h-screen">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Dashboard Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto flex flex-col gap-8 w-full min-w-0">
        
        {/* Dashboard Header Banner */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">Dashboard Overview</h1>
            <p className="text-white/40 text-xs mt-1 font-semibold">
              Manage website analysis, inspect HTML, CSS, and JS styles, and track statistics.
            </p>
          </div>
          <Link href="/generate">
            <GradientButton variant="premium" size="sm">
              <Plus className="w-4 h-4" /> Analyze New URL
            </GradientButton>
          </Link>
        </div>

        {/* Statistic Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <StatsCard
              key={idx}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
              color={stat.color}
            />
          ))}
        </div>

        {/* Quick URL Input Card */}
        <GlassCard variant="purple" className="border-cyber-purple/10">
          <form onSubmit={handleQuickSubmit} className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 flex flex-col gap-1 w-full">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Quick Generate URL</label>
              <input
                type="url"
                required
                placeholder="https://example.com"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full bg-[#050505] border border-white/5 focus:border-cyber-purple/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none transition-colors"
              />
            </div>
            <div className="w-full md:w-auto self-end">
              <GradientButton type="submit" variant="primary" className="w-full md:w-auto py-3">
                Analyze <Play className="w-3.5 h-3.5 fill-current" />
              </GradientButton>
            </div>
          </form>
        </GlassCard>

        {/* Recent Generations Table List */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-extrabold text-white tracking-tight">Recent Generations</h2>
          <HistoryTable items={history} />
        </div>

      </main>
    </div>
  )
}

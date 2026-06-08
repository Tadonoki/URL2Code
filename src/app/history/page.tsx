"use client"

import React, { useState, useEffect } from "react"
import { HistoryTable, HistoryItem } from "@/components/HistoryTable"
import { Sidebar } from "@/components/Sidebar"
import { Layers } from "lucide-react"
import { authClient } from "@/lib/auth-client"

export default function HistoryPage() {
  const [statusFilter, setStatusFilter] = useState<"all" | "success" | "failed">("all")
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([])

  const session = authClient.useSession()

  useEffect(() => {
    // Redirect if checked and user is not authenticated
    if (session.isPending === false && !session.data) {
      window.location.href = "/login"
      return
    }

    const fetchHistory = async () => {
      try {
        const res = await fetch("/api/projects")
        if (res.ok) {
          const list = await res.json()
          const mapped: HistoryItem[] = list.map((item: any) => ({
            id: item.id,
            title: item.title,
            url: item.url,
            similarity: item.similarityScore,
            status: item.status,
            date: new Date(item.createdAt).toISOString().split("T")[0],
          }))
          setHistoryItems(mapped)
        }
      } catch (e) {}
    }

    if (session.data) {
      fetchHistory()
    }
  }, [session.isPending, session.data])

  const filteredItems = historyItems.filter((item) => {
    if (statusFilter === "all") return true
    return item.status === statusFilter
  })

  return (
    <div className="flex flex-col lg:flex-row bg-[#050505] text-white min-h-screen">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Section */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto flex flex-col gap-8 w-full min-w-0">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
              <Layers className="w-7 h-7 text-cyber-purple" /> History Log
            </h1>
            <p className="text-white/40 text-xs mt-1 font-semibold">
              Browse previous layouts, check accuracy scores, and retrieve generated React modules.
            </p>
          </div>

          {/* Quick status filters */}
          <div className="flex items-center gap-2 bg-[#111118]/80 border border-white/5 p-1 rounded-xl">
            {(["all", "success", "failed"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                  statusFilter === status
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* History Table Container */}
        <div className="flex flex-col gap-4">
          <HistoryTable items={filteredItems} />
        </div>

      </main>
    </div>
  )
}

"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Search, ExternalLink, Calendar, Eye, ArrowUpRight } from "lucide-react"

export interface HistoryItem {
  id: string
  title: string
  url: string
  similarity: number
  status: "success" | "processing" | "failed"
  date: string
}

interface HistoryTableProps {
  items: HistoryItem[]
}

export function HistoryTable({ items }: HistoryTableProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.url.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex flex-col w-full gap-4">
      {/* Search Input Filter */}
      <div className="relative max-w-sm w-full">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          placeholder="Filter generations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#111118]/80 border border-white/5 focus:border-cyber-purple/50 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
        />
      </div>

      {/* Table grid wrapper */}
      <div className="border border-white/5 bg-[#111118]/40 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-[#111118]/80 text-white/40 text-xs font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Project / URL</th>
                <th className="px-6 py-4">Similarity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm text-white/80">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-white/30">
                    No matching records found.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-white text-sm flex items-center gap-1.5">
                          {item.title}
                        </span>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-cyber-cyan/70 hover:underline flex items-center gap-1 mt-0.5"
                        >
                          {item.url} <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 bg-white/5 rounded-full h-1.5 overflow-hidden">
                          <div
                            className={`h-1.5 rounded-full ${
                              item.similarity >= 90
                                ? "bg-green-400"
                                : item.similarity >= 80
                                ? "bg-cyber-cyan"
                                : "bg-yellow-500"
                            }`}
                            style={{ width: `${item.similarity}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-bold text-white">{item.similarity}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          item.status === "success"
                            ? "bg-green-500/10 text-green-400 border-green-500/20"
                            : item.status === "processing"
                            ? "bg-cyber-purple/10 text-cyber-purple border-cyber-purple/20 animate-pulse"
                            : "bg-red-500/10 text-red-400 border-red-500/20"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-white/50">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 opacity-60" /> {item.date}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/project/${item.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/5 bg-white/5 hover:border-cyber-purple/50 text-white/80 hover:text-white transition-all text-xs font-medium cursor-pointer"
                      >
                        View Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

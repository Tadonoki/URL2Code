"use client"

import React, { useState } from "react"
import { Copy, Check, Download, Terminal, ChevronRight } from "lucide-react"

interface CodePreviewProps {
  code: {
    html: string
    css: string
    js?: string
  }
  fileName?: string
}

export function CodePreview({ code, fileName = "index.html" }: CodePreviewProps) {
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html")
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code[activeTab] || "")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const text = code[activeTab] || ""
    const mimeMap = {
      html: "text/html",
      css: "text/css",
      js: "text/javascript",
    }
    const extensionMap = {
      html: "html",
      css: "css",
      js: "js",
    }
    const blob = new Blob([text], { type: mimeMap[activeTab] })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = activeTab === "html" ? fileName : activeTab === "css" ? "style.css" : "script.js"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="rounded-2xl border border-white/5 bg-[#0b0b0f] overflow-hidden flex flex-col h-full shadow-2xl">
      {/* Editor Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#07070a] border-b border-white/5">
        <div className="flex items-center gap-2">
          {/* Windows-style dots */}
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
          </div>
          <div className="flex items-center gap-1 text-white/40 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>workspace</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/80">
              {activeTab === "html" ? fileName : activeTab === "css" ? "style.css" : "script.js"}
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg border border-white/5 hover:border-white/10 bg-white/5 text-white/60 hover:text-white transition-colors cursor-pointer"
            title="Copy Code"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={handleDownload}
            className="p-1.5 rounded-lg border border-white/5 hover:border-white/10 bg-white/5 text-white/60 hover:text-white transition-colors cursor-pointer"
            title="Download Code"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor Tabs Selection */}
      <div className="flex border-b border-white/5 bg-[#09090d]">
        {(["html", "css", "js"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-mono border-r border-white/5 transition-colors cursor-pointer ${
              activeTab === tab
                ? "bg-[#0b0b0f] text-cyber-cyan border-b-2 border-b-cyber-cyan font-bold"
                : "text-white/40 hover:text-white/70 bg-transparent"
            }`}
          >
            {tab === "html" ? "index.html" : tab === "css" ? "style.css" : "script.js"}
          </button>
        ))}
      </div>

      {/* Editor Code Area */}
      <div className="p-4 flex-1 overflow-auto font-mono text-xs text-white/80 leading-relaxed bg-[#0b0b0f] max-h-[500px]">
        <pre className="whitespace-pre">
          <code>
            {(code[activeTab] || "")?.split("\n").map((line, idx) => (
              <div key={idx} className="flex hover:bg-white/5 rounded px-1 group">
                <span className="w-8 select-none text-white/25 pr-2 border-r border-white/5 mr-3 text-right">
                  {idx + 1}
                </span>
                <span className="text-white/95">
                  {line.startsWith("<") || line.startsWith("<!") || line.startsWith("</") ? (
                    <span className="text-blue-300">{line}</span>
                  ) : line.includes("{") || line.includes("}") || line.includes(":") ? (
                    <span className="text-cyan-400">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}

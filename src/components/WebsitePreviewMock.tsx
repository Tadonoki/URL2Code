"use client"

import React, { useState } from "react"
import { Monitor, Smartphone, Tablet, RefreshCw, ExternalLink } from "lucide-react"

interface WebsitePreviewMockProps {
  originalUrl?: string
  generatedTitle?: string
  originalImage?: string
  html?: string
  css?: string
  js?: string
}

export function WebsitePreviewMock({
  originalUrl = "https://querix.vercel.app",
  generatedTitle = "Querix AI SaaS Layout",
  originalImage,
  html = "",
  css = "",
  js = "",
}: WebsitePreviewMockProps) {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop")
  const [mode, setMode] = useState<"original" | "generated">("generated")

  const deviceWidths = {
    desktop: "w-full",
    tablet: "max-w-md",
    mobile: "max-w-xs",
  }

  // Combine HTML and CSS/JS inside srcDoc
  const defaultHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${generatedTitle}</title>
      <style>
        body {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          background: #050505;
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
        }
        h1 { color: #8B5CF6; }
      </style>
    </head>
    <body>
      <h1>${generatedTitle}</h1>
      <p>No preview layout loaded yet.</p>
    </body>
    </html>
  `;

  let iframeSource = html ? html : defaultHtml;
  // Inject CSS inside head if we have it
  if (css && html) {
    iframeSource = html.replace("</head>", `<style>${css}</style></head>`);
  }
  // Inject JS inside body if we have it
  if (js && html) {
    iframeSource = iframeSource.replace("</body>", `<script>${js}</script></body>`);
  }

  return (
    <div className="w-full flex flex-col border border-white/5 bg-[#0b0b0f] rounded-2xl overflow-hidden shadow-2xl">
      {/* Top Browser Bar Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-[#07070a] border-b border-white/5 gap-3">
        {/* Device select buttons */}
        <div className="flex items-center gap-1">
          {(["desktop", "tablet", "mobile"] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                device === d ? "bg-white/10 text-cyber-cyan" : "text-white/40 hover:text-white"
              }`}
            >
              {d === "desktop" && <Monitor className="w-4 h-4" />}
              {d === "tablet" && <Tablet className="w-4 h-4" />}
              {d === "mobile" && <Smartphone className="w-4 h-4" />}
            </button>
          ))}
        </div>

        {/* Browser URL Input display */}
        <div className="flex-1 max-w-md w-full bg-[#050505] border border-white/5 rounded-xl px-3 py-1.5 flex items-center justify-between text-xs text-white/50 font-mono">
          <span className="truncate">{originalUrl}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-50 hover:opacity-100 cursor-pointer" />
        </div>

        {/* View mode toggle (Original vs Generated Preview) */}
        <div className="flex items-center border border-white/5 bg-[#050505] rounded-xl p-0.5">
          <button
            onClick={() => setMode("original")}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              mode === "original"
                ? "bg-white/5 text-cyber-pink"
                : "text-white/40 hover:text-white"
            }`}
          >
            Original
          </button>
          <button
            onClick={() => setMode("generated")}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              mode === "generated"
                ? "bg-gradient-to-r from-cyber-purple/20 to-cyber-cyan/20 border border-cyber-cyan/30 text-white"
                : "text-white/40 hover:text-white border border-transparent"
            }`}
          >
            Generated
          </button>
        </div>
      </div>

      {/* Main Preview Container */}
      <div className="p-4 bg-deep-black flex items-center justify-center min-h-[600px] md:min-h-[750px] transition-all duration-300">
        <div className={`transition-all duration-300 border border-white/5 rounded-xl bg-white overflow-hidden ${deviceWidths[device]} aspect-video relative shadow-inner h-[550px] md:h-[700px]`}>
          {mode === "original" ? (
            /* Original Screenshot Simulation */
            originalImage ? (
              <div className="w-full h-full relative overflow-y-auto bg-zinc-950">
                <img
                  src={originalImage}
                  alt="Original Website Visual Capture"
                  className="w-full object-contain object-top"
                />
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 p-6 relative">
                {/* Blur backdrop mesh */}
                <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(236,72,153,0.06)_0%,transparent_70%]" />
                <div className="relative text-center flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-cyber-pink/10 border border-cyber-pink/30 flex items-center justify-center text-cyber-pink animate-pulse">
                    <Monitor className="w-8 h-8" />
                  </div>
                  <div className="text-white font-bold tracking-tight">Original Website Screenshot</div>
                  <div className="text-white/40 text-xs max-w-sm">
                    Full-page mockup screenshot extracted via Playwright automation engine from {originalUrl}.
                  </div>
                  <div className="bg-[#111118] border border-white/5 rounded-xl px-4 py-2 text-xs font-mono text-white/60 mt-4">
                    screenshot_1280x720.png
                  </div>
                </div>
              </div>
            )
          ) : (
            /* HTML / CSS Iframe Preview */
            <iframe
              srcDoc={iframeSource}
              title="Generated HTML Preview"
              className="w-full h-full border-none bg-white"
              sandbox="allow-scripts"
            />
          )}
        </div>
      </div>
    </div>
  )
}

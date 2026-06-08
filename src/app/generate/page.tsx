"use client"

import React, { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import {
  Play,
  RotateCw,
  Copy,
  Check,
  Download,
  AlertTriangle,
  Monitor,
  Layout,
  ExternalLink,
} from "lucide-react"
import { Sidebar } from "@/components/Sidebar"
import { GlassCard } from "@/components/GlassCard"
import { GradientButton } from "@/components/GradientButton"
import { WebsitePreviewMock } from "@/components/WebsitePreviewMock"
import { CodePreview } from "@/components/CodePreview"
import { SimilarityScore } from "@/components/SimilarityScore"

import { authClient } from "@/lib/auth-client"
import { triggerFileDownload, triggerZipDownload } from "@/lib/download-helper"

function GenerateContent() {
  const searchParams = useSearchParams()
  const initialUrl = searchParams.get("url") || ""

  const [url, setUrl] = useState(initialUrl)
  const [isRetrying, setIsRetrying] = useState(false)
  const [abortController, setAbortController] = useState<AbortController | null>(null)

  const [loading, setLoading] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [currentStep, setCurrentStep] = useState(0)
  const [similarity, setSimilarity] = useState(90)
  const [screenshot, setScreenshot] = useState("")
  const [title, setTitle] = useState("")
  const [code, setCode] = useState({ html: "", css: "", js: "" })
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const steps = [
    "Capturing website preview...",
    "Inspecting layout and styles...",
    "AI sedang sibuk, mencoba ulang otomatis...",
    "Generating HTML and CSS...",
  ]

  const session = authClient.useSession()

  useEffect(() => {
    // Session authorization redirect check
    if (session.isPending === false && !session.data) {
      window.location.href = "/login"
    }
  }, [session.isPending, session.data])

  useEffect(() => {
    if (initialUrl) {
      handleGenerate()
    }
  }, [initialUrl])

  // Cleanup abort controller on unmount
  useEffect(() => {
    return () => {
      if (abortController) {
        abortController.abort()
      }
    }
  }, [abortController])

  const handleCancel = () => {
    if (abortController) {
      abortController.abort()
    }
    setLoading(false)
    setIsRetrying(false)
    setErrorMsg("Generation cancelled by user.")
  }

  const handleGenerate = async () => {
    if (!url) return
    setLoading(true)
    setShowResult(false)
    setErrorMsg("")
    setCurrentStep(0)
    setIsRetrying(false)

    const controller = new AbortController()
    setAbortController(controller)

    // Simulate progress loader transitions
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        // Skip index 2 (AI sedang sibuk) in normal progression
        if (prev === 0) return 1
        if (prev === 1) return 3
        return prev
      })
    }, 3000)

    let success = false
    let isBusy = false

    while (!success) {
      if (controller.signal.aborted) {
        clearInterval(stepInterval)
        return
      }

      try {
        if (isBusy) {
          setIsRetrying(true)
          setCurrentStep(2)
        }

        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
          signal: controller.signal
        })

        if (res.ok) {
          clearInterval(stepInterval)
          const data = await res.json()
          setSimilarity(data.similarityScore)
          setScreenshot(data.screenshotUrl)
          setTitle(data.title)
          setCode({
            html: data.html,
            css: data.css,
            js: data.js,
          })
          setShowResult(true)
          success = true
          setLoading(false)
          setIsRetrying(false)
          break
        } else {
          const errorData = await res.json()
          const isBusyError = res.status === 503 || 
                              (errorData.error && (
                                errorData.error.toLowerCase().includes("503") || 
                                errorData.error.toLowerCase().includes("busy") || 
                                errorData.error.toLowerCase().includes("overloaded") || 
                                errorData.error.toLowerCase().includes("resource exhausted") || 
                                errorData.error.toLowerCase().includes("rate limit") ||
                                errorData.error.toLowerCase().includes("capacity") ||
                                errorData.error.toLowerCase().includes("sibuk")
                              ))

          if (isBusyError) {
            isBusy = true
            setIsRetrying(true)
            setCurrentStep(2)
            await new Promise((resolve) => setTimeout(resolve, 3000))
          } else {
            // Other errors: fail immediately with red error message
            clearInterval(stepInterval)
            setErrorMsg(errorData.error || "Failed to generate layout code.")
            setLoading(false)
            setIsRetrying(false)
            return
          }
        }
      } catch (e: any) {
        if (e.name === 'AbortError') {
          clearInterval(stepInterval)
          return
        }
        // Network errors or unexpected issues: retry automatically
        isBusy = true
        setIsRetrying(true)
        setCurrentStep(2)
        await new Promise((resolve) => setTimeout(resolve, 3000))
      }
    }
  }

  const handleDownloadHtml = () => {
    if (!code?.html || !code.html.trim()) {
      showToast("No generated code available.")
      return
    }
    triggerFileDownload(code.html, "index.html", "text/html")
  }

  const handleDownloadCss = () => {
    triggerFileDownload(code.css || "/* No CSS generated */", "style.css", "text/css")
  }

  const handleDownloadJs = () => {
    const jsContent = code.js && code.js.trim() ? code.js : "// No JavaScript generated"
    triggerFileDownload(jsContent, "script.js", "text/javascript")
  }

  const handleDownloadZip = async () => {
    if (!code?.html || !code.html.trim()) {
      showToast("No generated code available.")
      return
    }
    setLoading(true)
    try {
      await triggerZipDownload(code.html, code.css, code.js)
    } catch (err) {
      showToast("Failed to generate ZIP download.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
        {/* Input URL Card */}
        <GlassCard variant="purple" className="border-cyber-purple/10">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 flex flex-col gap-1 w-full">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Target Website URL</label>
              <input
                type="url"
                required
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-[#050505] border border-white/5 focus:border-cyber-purple/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none transition-colors"
                disabled={loading}
              />
            </div>
            <div className="w-full md:w-auto self-end">
              <GradientButton
                onClick={handleGenerate}
                disabled={loading || !url}
                variant="primary"
                className="w-full md:w-auto py-3 shrink-0"
              >
                {loading ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    Generate Code <Play className="w-3.5 h-3.5 fill-current" />
                  </>
                )}
              </GradientButton>
            </div>
          </div>
        </GlassCard>

        {/* Loading Indicator Mock State */}
        {loading && (
          <GlassCard className="flex flex-col items-center justify-center p-12 gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-purple/5 rounded-full blur-2xl animate-pulse" />
            <div className="relative w-16 h-16 rounded-full border border-cyber-purple/30 bg-cyber-purple/5 flex items-center justify-center">
              <RotateCw className="w-6 h-6 text-cyber-purple animate-spin" />
            </div>
            <div className="text-center flex flex-col gap-2">
              <h3 className="text-white font-extrabold text-lg tracking-tight">AI Extraction Pipeline Running</h3>
              <p className="text-white/40 text-xs font-mono max-w-sm mx-auto">
                {isRetrying ? "AI sedang sibuk, mencoba ulang otomatis..." : steps[currentStep]}
              </p>
            </div>
            {/* Steps Progress Visuals */}
            <div className="flex items-center gap-1.5 mt-2">
              {steps.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-8 h-1 rounded-full transition-all duration-500 ${
                    idx <= currentStep ? "bg-cyber-purple shadow-[0_0_8px_#8B5CF6]" : "bg-white/5"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleCancel}
              className="mt-2 text-xs text-white/40 hover:text-cyber-pink hover:underline font-mono transition-colors"
            >
              Cancel Process
            </button>
          </GlassCard>
        )}

        {/* Error Notification Alert */}
        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-2.5 rounded-xl font-semibold">
            {errorMsg}
          </div>
        )}

        {/* Generated Result Output Dashboard */}
        {showResult && (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
            
            {/* Similarity metrics report */}
            <div className="flex flex-col gap-3">
              <h2 className="text-xl font-extrabold text-white tracking-tight">Similarity Analysis</h2>
              <SimilarityScore score={similarity} />
            </div>

            {/* Split Screen Previews & Monaco Code Viewers */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-extrabold text-white tracking-tight">Interactive Preview</h2>
                <WebsitePreviewMock
                  originalUrl={url}
                  generatedTitle={title}
                  originalImage={screenshot}
                  html={code.html}
                  css={code.css}
                  js={code.js}
                />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-xl font-extrabold text-white tracking-tight">Source Code</h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      onClick={handleDownloadHtml}
                      className="px-2.5 py-1 rounded-lg border border-white/5 hover:border-white/10 bg-white/5 text-[10px] font-bold text-white/70 hover:text-white transition-all cursor-pointer"
                    >
                      Download HTML
                    </button>
                    <button
                      onClick={handleDownloadCss}
                      className="px-2.5 py-1 rounded-lg border border-white/5 hover:border-white/10 bg-white/5 text-[10px] font-bold text-white/70 hover:text-white transition-all cursor-pointer"
                    >
                      Download CSS
                    </button>
                    <button
                      onClick={handleDownloadJs}
                      className="px-2.5 py-1 rounded-lg border border-white/5 hover:border-white/10 bg-white/5 text-[10px] font-bold text-white/70 hover:text-white transition-all cursor-pointer"
                    >
                      Download JS
                    </button>
                    <button
                      onClick={handleDownloadZip}
                      className="px-2.5 py-1 rounded-lg bg-cyber-purple/20 hover:bg-cyber-purple/30 border border-cyber-purple/30 text-[10px] font-bold text-cyber-cyan hover:text-white transition-all cursor-pointer"
                    >
                      Download ZIP
                    </button>
                  </div>
                </div>
                <CodePreview code={code} fileName="index.html" />
              </div>
            </div>

          </div>
        )}

      {/* Cyberpunk Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0f0f15]/90 border border-cyber-pink/50 text-white font-semibold text-xs px-5 py-3.5 rounded-2xl shadow-[0_0_20px_rgba(236,72,153,0.2)] animate-in fade-in slide-in-from-bottom-5 duration-300 backdrop-blur-xl">
          {toast}
        </div>
      )}
    </>
  )
}

export default function GeneratePage() {
  return (
    <div className="flex flex-col lg:flex-row bg-[#050505] text-white min-h-screen">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Section */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto flex flex-col gap-8 w-full min-w-0">
        
        {/* Header */}
        <div className="border-b border-white/5 pb-6">
          <h1 className="text-3xl font-black tracking-tight text-white">Generate Code</h1>
          <p className="text-white/40 text-xs mt-1 font-semibold">
            Input a URL to convert visual representations into code.
          </p>
        </div>

        <Suspense fallback={
          <div className="flex items-center justify-center p-12">
            <RotateCw className="w-6 h-6 text-cyber-purple animate-spin" />
          </div>
        }>
          <GenerateContent />
        </Suspense>

      </main>
    </div>
  )
}

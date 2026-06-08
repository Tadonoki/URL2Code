"use client"

import React, { use } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Copy,
  Check,
  Download,
  ExternalLink,
  Calendar,
  Sparkles,
  Layers,
  FileCode,
} from "lucide-react"
import { Sidebar } from "@/components/Sidebar"
import { GlassCard } from "@/components/GlassCard"
import { GradientButton } from "@/components/GradientButton"
import { WebsitePreviewMock } from "@/components/WebsitePreviewMock"
import { CodePreview } from "@/components/CodePreview"
import { SimilarityScore } from "@/components/SimilarityScore"

import { useState, useEffect } from "react"
import { authClient } from "@/lib/auth-client"
import { triggerFileDownload, triggerZipDownload } from "@/lib/download-helper"

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = use(params)
  const [loading, setLoading] = useState(true)
  const [project, setProject] = useState<any>(null)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const session = authClient.useSession()

  useEffect(() => {
    // Authenticate session redirect check
    if (session.isPending === false && !session.data) {
      window.location.href = "/login"
      return
    }

    const fetchProjectDetails = async () => {
      try {
        const res = await fetch(`/api/projects/${id}`)
        if (res.ok) {
          const data = await res.json()
          setProject({
            id: data.id,
            title: data.title,
            url: data.url,
            similarity: data.similarityScore,
            screenshotUrl: data.screenshotUrl,
            date: new Date(data.date).toLocaleDateString(),
            code: {
              html: data.code?.htmlCode || data.code?.generatedCode || "<!-- No HTML generated -->",
              css: data.code?.cssCode || "/* No CSS generated */",
              js: data.code?.jsCode || "",
            }
          })
        }
      } catch (e) {} finally {
        setLoading(false)
      }
    }

    if (session.data) {
      fetchProjectDetails()
    }
  }, [session.isPending, session.data, id])

  const handleDownloadHtml = () => {
    if (!project?.code?.html || !project.code.html.trim() || project.code.html.includes("No HTML generated")) {
      showToast("No generated code available.")
      return
    }
    triggerFileDownload(project.code.html, "index.html", "text/html")
  }

  const handleDownloadCss = () => {
    if (!project) return
    triggerFileDownload(project.code.css, "style.css", "text/css")
  }

  const handleDownloadJs = () => {
    if (!project) return
    const jsContent = project.code.js && project.code.js.trim() ? project.code.js : "// No JavaScript generated"
    triggerFileDownload(jsContent, "script.js", "text/javascript")
  }

  const handleDownloadZip = async () => {
    if (!project) return
    setLoading(true)
    try {
      const res = await fetch(`/api/projects/${id}`)
      if (!res.ok) {
        showToast("Failed to fetch latest project data.")
        return
      }
      const data = await res.json()
      const html = data.code?.htmlCode || data.code?.generatedCode || ""
      const css = data.code?.cssCode || ""
      const js = data.code?.jsCode || ""

      if (!html.trim() || html.includes("No HTML generated")) {
        showToast("No generated code available.")
        return
      }

      await triggerZipDownload(html, css, js)
    } catch (err) {
      showToast("Failed to generate ZIP download.")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col lg:flex-row bg-[#050505] text-white min-h-screen">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-cyber-cyan border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white/60 text-sm font-mono animate-pulse">Loading visual assets & layout data...</p>
          </div>
        </main>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="flex flex-col lg:flex-row bg-[#050505] text-white min-h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col items-center justify-center p-8 gap-4">
          <p className="text-cyber-pink font-semibold">Project not found or unauthorized.</p>
          <Link href="/dashboard" className="text-xs text-white/60 hover:text-white underline">
            Back to Dashboard
          </Link>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row bg-[#050505] text-white min-h-screen">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Section */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto flex flex-col gap-8 w-full min-w-0">
        
        {/* Breadcrumb Header Nav */}
        <div className="flex flex-col gap-4 border-b border-white/5 pb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white/45 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col">
              <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
                {project.title}
              </h1>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-cyber-cyan/70 hover:underline flex items-center gap-1 mt-1 font-semibold"
              >
                {project.url} <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/40 font-mono flex items-center gap-1 mr-2">
                <Calendar className="w-3.5 h-3.5" /> Converted: {project.date}
              </span>
              <GradientButton onClick={handleDownloadHtml} variant="outline" size="sm">
                Download HTML
              </GradientButton>
              <GradientButton onClick={handleDownloadCss} variant="outline" size="sm">
                Download CSS
              </GradientButton>
              <GradientButton onClick={handleDownloadJs} variant="outline" size="sm">
                Download JS
              </GradientButton>
              <GradientButton onClick={handleDownloadZip} variant="primary" size="sm">
                Download ZIP
              </GradientButton>
            </div>
          </div>
        </div>

        {/* Similarity index reports */}
        <div className="flex flex-col gap-3">
          <h2 className="text-xl font-extrabold text-white tracking-tight">Similarity Index</h2>
          <SimilarityScore score={project.similarity} />
        </div>

        {/* Visual splits screen and Monaco editor */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold text-white tracking-tight">Visual Preview Screen</h2>
            <WebsitePreviewMock
              originalUrl={project.url}
              generatedTitle={project.title}
              originalImage={project.screenshotUrl}
              html={project.code.html}
              css={project.code.css}
              js={project.code.js}
            />
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-extrabold text-white tracking-tight">Generated Source Code</h2>
            <CodePreview code={project.code} fileName="index.html" />
          </div>
        </div>

      </main>

      {/* Cyberpunk Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0f0f15]/90 border border-cyber-pink/50 text-white font-semibold text-xs px-5 py-3.5 rounded-2xl shadow-[0_0_20px_rgba(236,72,153,0.2)] animate-in fade-in slide-in-from-bottom-5 duration-300 backdrop-blur-xl">
          {toast}
        </div>
      )}
    </div>
  )
}


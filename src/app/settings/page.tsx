"use client"

import React, { useState } from "react"
import { Sidebar } from "@/components/Sidebar"
import { GlassCard } from "@/components/GlassCard"
import { GradientButton } from "@/components/GradientButton"
import { Settings, User, Key, Eye, EyeOff, Save } from "lucide-react"

import { useEffect } from "react"
import { authClient } from "@/lib/auth-client"

export default function SettingsPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [apiKey, setApiKey] = useState("gsk_gemini_2.5_flash_fdf894hjk2e9871s")
  const [showKey, setShowKey] = useState(false)
  const [saved, setSaved] = useState(false)

  const session = authClient.useSession()

  useEffect(() => {
    if (session.isPending === false && !session.data) {
      window.location.href = "/login"
    } else if (session.data?.user) {
      setName(session.data.user.name || "")
      setEmail(session.data.user.email || "")
    }
  }, [session.isPending, session.data])

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="flex flex-col lg:flex-row bg-[#050505] text-white min-h-screen">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Section */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto flex flex-col gap-8 w-full min-w-0">
        
        {/* Header */}
        <div className="border-b border-white/5 pb-6">
          <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
            <Settings className="w-7 h-7 text-cyber-cyan" /> Settings
          </h1>
          <p className="text-white/40 text-xs mt-1 font-semibold">
            Configure profile credentials, default theme modes, and private API preferences.
          </p>
        </div>

        {/* Form settings configuration */}
        <form onSubmit={handleSave} className="flex flex-col gap-6 max-w-2xl">
          {saved && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs px-4 py-2.5 rounded-xl font-semibold">
              Preferences updated successfully!
            </div>
          )}

          {/* Profile Section */}
          <GlassCard variant="default" className="flex flex-col gap-4">
            <h3 className="text-white font-extrabold text-lg flex items-center gap-2">
              <User className="w-5 h-5 text-cyber-purple" /> Profile Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-[#050505] border border-white/5 focus:border-cyber-purple/50 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#050505] border border-white/5 focus:border-cyber-purple/50 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                />
              </div>
            </div>
          </GlassCard>

          {/* API Key Preference Mock */}
          <GlassCard variant="purple" className="flex flex-col gap-4">
            <h3 className="text-white font-extrabold text-lg flex items-center gap-2">
              <Key className="w-5 h-5 text-cyber-pink" /> API Key Integration
            </h3>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Gemini API Key (Optional)</label>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full bg-[#050505] border border-white/5 focus:border-cyber-purple/50 rounded-xl pl-4 pr-10 py-2.5 text-sm font-mono text-white focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/40 hover:text-white cursor-pointer"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <span className="text-[10px] text-white/30 leading-relaxed mt-1">
                Providing your custom API keys bypasses the default generation queues. Keys are stored locally inside safe secure browser storages.
              </span>
            </div>
          </GlassCard>

          {/* Theme Preference */}
          <GlassCard variant="cyan" className="flex flex-col gap-4">
            <h3 className="text-white font-extrabold text-lg">Theme System</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/70 font-semibold">Design Mode</span>
              <span className="text-xs font-bold text-cyber-cyan border border-cyber-cyan/20 bg-cyber-cyan/5 px-2.5 py-0.5 rounded-full">
                Dark Mode First
              </span>
            </div>
            <p className="text-white/30 text-[10px] leading-relaxed">
              Cyberpunk design variants are loaded by default to optimize contrast and decrease developer eye fatigue.
            </p>
          </GlassCard>

          {/* Save Button */}
          <div>
            <GradientButton type="submit" variant="primary" className="py-2.5">
              <Save className="w-4 h-4" /> Save Preferences
            </GradientButton>
          </div>
        </form>

      </main>
    </div>
  )
}

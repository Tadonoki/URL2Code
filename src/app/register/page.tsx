"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Code2, ArrowRight, ShieldCheck, Mail, Lock, User } from "lucide-react"
import { GlassCard } from "@/components/GlassCard"
import { GradientButton } from "@/components/GradientButton"

import { authClient } from "@/lib/auth-client"

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!name || !email || !password) {
      setError("Please fill in all inputs.")
      return
    }

    setLoading(true)
    try {
      const { data, error: authError } = await authClient.signUp.email({
        email,
        password,
        name,
      });

      if (authError) {
        setError(authError.message || "Failed to create account. Email may already be registered.");
      } else {
        window.location.href = "/login?registered=true"
      }
    } catch (err: any) {
      setError("An unexpected error occurred during account creation.");
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-deep-black text-white flex items-center justify-center p-6 select-none overflow-hidden">
      {/* Decorative Grid Mesh Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f0f15_1px,transparent_1px),linear-gradient(to_bottom,#0f0f15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Spot lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-pink/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-md w-full relative z-10 flex flex-col gap-8">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center gap-2">
          <Link href="/" className="flex items-center gap-2 group mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyber-purple via-cyber-pink to-cyber-cyan p-[2px] flex items-center justify-center transition-transform group-hover:rotate-6">
              <div className="w-full h-full bg-deep-black rounded-[10px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-cyber-cyan" />
              </div>
            </div>
          </Link>
          <h1 className="text-3xl font-black tracking-tight text-white leading-tight">
            Create Your Account
          </h1>
          <p className="text-white/40 text-xs font-semibold max-w-xs leading-relaxed">
            Unlimited free generations during beta.
          </p>
        </div>

        {/* Register glass card */}
        <GlassCard variant="pink" hoverGlow={true} className="border-cyber-pink/10">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-2.5 rounded-xl font-semibold">
                {error}
              </div>
            )}

            {/* Name Input */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Lex Luthor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#050505] border border-white/5 focus:border-cyber-pink/50 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  placeholder="developer@url2code.ai"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#050505] border border-white/5 focus:border-cyber-pink/50 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#050505] border border-white/5 focus:border-cyber-pink/50 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Action submit button */}
            <GradientButton variant="secondary" type="submit" disabled={loading} className="w-full mt-2">
              {loading ? "Creating Account..." : <>Create Account <ArrowRight className="w-4 h-4" /></>}
            </GradientButton>
          </form>
        </GlassCard>

        {/* Foot Links */}
        <div className="text-center text-xs text-white/40">
          Already have an account?{" "}
          <Link href="/login" className="text-cyber-cyan hover:underline font-bold transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}

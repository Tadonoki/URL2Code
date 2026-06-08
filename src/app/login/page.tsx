"use client"
 
import React, { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { Code2, ArrowRight, Mail, Lock } from "lucide-react"
import { GlassCard } from "@/components/GlassCard"
import { GradientButton } from "@/components/GradientButton"
 
import { authClient } from "@/lib/auth-client"
 
function LoginContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const registered = searchParams.get("registered") === "true"
 
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [successMsg, setSuccessMsg] = useState(
    registered ? "Account created successfully. Please login to continue." : ""
  )
 
  const [loading, setLoading] = useState(false)
 
  useEffect(() => {
    if (error) {
      setSuccessMsg("")
    }
  }, [error])
 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccessMsg("")
    if (!email || !password) {
      setError("Please fill in all input fields.")
      return
    }
 
    setLoading(true)
    try {
      const res = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/dashboard"
      });
 
      if (res?.error) {
        setError(res.error.message || "Failed to sign in. Please verify your credentials.");
      } else {
        // Verification step: check if session is created
        const sessionRes = await fetch("/api/auth/get-session");
        const sessionData = await sessionRes.json().catch(() => null);
        if (!sessionData) {
          console.warn("Login success but session is null");
        }
        localStorage.setItem("isLoggedIn", "true")
        router.replace("/dashboard")
        router.refresh()
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during sign in.");
    } finally {
      setLoading(false)
    }
  }
 
  return (
    <div className="relative min-h-screen bg-deep-black text-white flex items-center justify-center p-6 select-none overflow-hidden">
      {/* Decorative Grid Mesh Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f0f15_1px,transparent_1px),linear-gradient(to_bottom,#0f0f15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
 
      {/* Spots lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none" />
 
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
            Welcome Back to <span className="text-gradient-purple-pink">URL2Code</span>
          </h1>
          <p className="text-white/40 text-xs font-semibold max-w-xs leading-relaxed">
            Sign in to start extracting and generating clean framework layouts.
          </p>
        </div>
 
        {/* Login glass card */}
        <GlassCard variant="purple" hoverGlow={true} className="border-cyber-purple/10">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {successMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-4 py-2.5 rounded-xl font-semibold">
                {successMsg}
              </div>
            )}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-2.5 rounded-xl font-semibold">
                {error}
              </div>
            )}
 
            {/* Email input */}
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
                  className="w-full bg-[#050505] border border-white/5 focus:border-cyber-purple/50 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none transition-colors"
                />
              </div>
            </div>
 
            {/* Password input */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Password</label>
                {/* <span className="text-[10px] text-cyber-cyan hover:underline cursor-pointer">Forgot?</span> */}
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#050505] border border-white/5 focus:border-cyber-purple/50 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none transition-colors"
                />
              </div>
            </div>
 
            {/* CTA action Button */}
            <GradientButton variant="primary" type="submit" disabled={loading} className="w-full mt-2">
              {loading ? "Signing In..." : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </GradientButton>
          </form>
        </GlassCard>
 
        {/* Foot links toggle */}
        <div className="text-center text-xs text-white/40">
          New here?{" "}
          <Link href="/register" className="text-cyber-pink hover:underline font-bold transition-colors">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  )
}
 
export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="relative min-h-screen bg-deep-black text-white flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-t-transparent border-cyber-cyan rounded-full animate-spin" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  )
}

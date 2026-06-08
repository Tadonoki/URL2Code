"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Code2, Menu, X, ArrowRight, User } from "lucide-react"
import { GradientButton } from "./GradientButton"

import { authClient } from "@/lib/auth-client"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const session = authClient.useSession()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (session.data) {
      setIsLoggedIn(true)
    } else {
      setIsLoggedIn(false)
    }
  }, [session.data])

  const handleLogout = async () => {
    await authClient.signOut()
    setIsLoggedIn(false)
    window.location.href = "/"
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-deep-black/70 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyber-purple via-cyber-pink to-cyber-cyan p-[2px] flex items-center justify-center transition-transform group-hover:rotate-6">
            <div className="w-full h-full bg-deep-black rounded-[10px] flex items-center justify-center">
              <Code2 className="w-5 h-5 text-cyber-cyan" />
            </div>
          </div>
          <span className="font-extrabold text-xl tracking-tight text-white">
            URL<span className="text-gradient-purple-pink">2Code</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <Link href="/#how-it-works" className="hover:text-white transition-colors">How It Works</Link>
          <Link href="/#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/#faq" className="hover:text-white transition-colors">FAQ</Link>
          {isLoggedIn && (
            <Link href="/dashboard" className="hover:text-cyber-cyan text-cyber-cyan/95 transition-colors font-semibold">Dashboard</Link>
          )}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link href="/settings" className="w-10 h-10 rounded-full border border-white/10 hover:border-cyber-purple/50 flex items-center justify-center text-white/80 hover:text-white transition-colors">
                <User className="w-5 h-5" />
              </Link>
              <button onClick={handleLogout} className="text-sm text-white/60 hover:text-white cursor-pointer">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
                Sign In
              </Link>
              <Link href="/register">
                <GradientButton variant="primary" size="sm">
                  Get Started <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 bg-dark-bg/95 border border-white/10 p-6 flex flex-col gap-6 backdrop-blur-lg rounded-2xl z-50 animate-in fade-in slide-in-from-top-5 duration-200">
          <Link href="/#how-it-works" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-white font-medium">How It Works</Link>
          <Link href="/#features" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-white font-medium">Features</Link>
          <Link href="/#pricing" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-white font-medium">Pricing</Link>
          <Link href="/#faq" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-white font-medium">FAQ</Link>
          {isLoggedIn && (
            <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-cyber-cyan font-semibold">Dashboard</Link>
          )}
          <hr className="border-white/10" />
          <div className="flex flex-col gap-4">
            {isLoggedIn ? (
              <>
                <Link href="/settings" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-white font-medium">Settings</Link>
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="text-left text-white/60 hover:text-white font-medium cursor-pointer">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-white font-medium">
                  Sign In
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                  <GradientButton variant="primary" size="md" className="w-full">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

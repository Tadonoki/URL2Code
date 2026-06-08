"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Code2, LayoutDashboard, History, Zap, Settings, LogOut, ArrowLeft } from "lucide-react"

import { authClient } from "@/lib/auth-client"

export function Sidebar() {
  const pathname = usePathname()

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Generate Code", href: "/generate", icon: Zap },
    { name: "History", href: "/history", icon: History },
    { name: "Settings", href: "/settings", icon: Settings },
  ]

  const handleLogout = async () => {
    await authClient.signOut()
    window.location.href = "/"
  }

  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <>
      {/* Mobile Top Header Nav */}
      <header className="lg:hidden w-full sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyber-purple via-cyber-pink to-cyber-cyan p-[2px] flex items-center justify-center transition-transform group-hover:rotate-6">
            <div className="w-full h-full bg-deep-black rounded-[6px] flex items-center justify-center">
              <Code2 className="w-4 h-4 text-cyber-cyan" />
            </div>
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white">
            URL<span className="text-gradient-purple-pink">2Code</span>
          </span>
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded-lg border border-white/5 text-white/80 hover:text-white cursor-pointer"
        >
          {isOpen ? <LogOut className="w-5 h-5" /> : <Code2 className="w-5 h-5 rotate-90" />}
        </button>
      </header>

      {/* Mobile Slide-down Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-deep-black/95 backdrop-blur-xl p-6 pt-24 flex flex-col gap-6 animate-in fade-in slide-in-from-top-5 duration-200">
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-cyber-purple/15 to-cyber-pink/5 text-white border border-cyber-purple/20"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 text-cyber-cyan" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
          <hr className="border-white/5" />
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-white/50"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Main
            </Link>
            <button
              onClick={() => { handleLogout(); setIsOpen(false); }}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-cyber-pink/80 hover:text-cyber-pink hover:bg-cyber-pink/5 transition-colors w-full text-left cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      )}

      {/* Desktop Sidebar (hidden on mobile/tablet) */}
      <aside className="hidden lg:flex w-64 border-r border-white/5 bg-deep-black/60 backdrop-blur-lg flex-col justify-between h-screen sticky top-0 shrink-0">
        <div className="flex flex-col">
          {/* Sidebar Header Brand */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyber-purple via-cyber-pink to-cyber-cyan p-[2px] flex items-center justify-center transition-transform group-hover:rotate-6">
                <div className="w-full h-full bg-deep-black rounded-[6px] flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-cyber-cyan" />
                </div>
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                URL<span className="text-gradient-purple-pink">2Code</span>
              </span>
            </Link>
          </div>

          {/* Sidebar Navigation */}
          <nav className="p-4 flex flex-col gap-1.5 mt-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 group ${
                    isActive
                      ? "bg-gradient-to-r from-cyber-purple/15 to-cyber-pink/5 text-white border border-cyber-purple/20"
                      : "text-white/60 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-cyber-cyan" : "text-white/40 group-hover:text-white/80"}`} />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5 flex flex-col gap-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-white/30" />
            Back to Main
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-cyber-pink/80 hover:text-cyber-pink hover:bg-cyber-pink/5 transition-colors w-full text-left cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}

"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Cpu,
  RefreshCw,
  Code2,
  CheckCircle,
  FileCode,
  Gauge,
  Sparkles,
} from "lucide-react"
import { Navbar } from "@/components/Navbar"
import { GradientButton } from "@/components/GradientButton"
import { GlassCard } from "@/components/GlassCard"
import { FeatureCard } from "@/components/FeatureCard"
import { WebsitePreviewMock } from "@/components/WebsitePreviewMock"
import { CodePreview } from "@/components/CodePreview"
import { SimilarityScore } from "@/components/SimilarityScore"
import { PricingCard } from "@/components/PricingCard"
import { FAQAccordion } from "@/components/FAQAccordion"

export default function LandingPage() {
  const [heroTab, setHeroTab] = useState<"preview" | "code">("preview")
  
  const sampleCode = {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Hero Section</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <section class="hero-section">
    <h1>Paste a URL. Get the Code.</h1>
    <p>HTML, CSS, and JS generated on demand from visual snapshots.</p>
  </section>
  <script src="script.js"></script>
</body>
</html>`,
    css: `.hero-section {
  position: relative;
  background-color: #050505;
  color: #ffffff;
  padding: 6rem 0;
  text-align: center;
}
.hero-section h1 {
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 1.5rem;
}`,
    js: `// Simple interactive features for your website
document.querySelector(".cta-btn")?.addEventListener("click", () => {
  console.log("Welcome to URL2Code!");
});`,
  }

  const features = [
    {
      title: "Playwright Extraction",
      description: "High fidelity automated viewport screenshot capture running on headless browsers instantly.",
      icon: Cpu,
      glowColor: "cyan" as const,
    },
    {
      title: "Gemini Vision Layout API",
      description: "Neural analysis translates CSS parameters, colors, paddings, and alignment structures.",
      icon: Sparkles,
      glowColor: "purple" as const,
    },
    {
      title: "HTML5 & CSS3 Export",
      description: "Clean semantic HTML5 markup and organized vanilla CSS layout stylesheet.",
      icon: FileCode,
      glowColor: "pink" as const,
    },
  ]

  const pricingPlans = [
    {
      title: "Beta Access",
      price: "Free",
      period: "during beta",
      description: "Complete access to all visual extraction pipeline features.",
      features: [
        "Unlimited visual page captures",
        "High-speed DOM structure analyses",
        "Clean semantic HTML & vanilla CSS outputs",
        "Complete interactive iframe preview simulator",
        "No credit card or premium unlock required",
      ],
      isPopular: true,
      ctaText: "Get Free Access",
    }
  ]

  const faqItems = [
    {
      question: "How does the URL conversion process actually work?",
      answer:
        "When you paste a URL, URL2Code starts a headless Playwright instance to capture a pixel-perfect snapshot of the page. This image, along with parsed meta metrics, is analyzed by Gemini Vision AI to identify structural layouts, color palettes, and component shapes, converting them directly into code.",
    },
    {
      question: "Is the generated HTML and CSS code clean and customizable?",
      answer:
        "Yes, the platform focuses on generating clean, semantic HTML5 structures coupled with structured vanilla CSS styles, allowing you to easily read, modify, and host the layout.",
    },
    {
      question: "Can I download and run this on my local machine?",
      answer:
        "Absolutely. Every project generated has options to download index.html, style.css, script.js individually or download a complete standalone project ZIP file.",
    },
    {
      question: "Are complex dynamic animations or database engines copied?",
      answer:
        "No. URL2Code is designed as a visual visual-to-code translator. It captures layouts, styles, and structural text mockups, leaving database setups or custom backend functions to be custom integrated later.",
    },
  ]

  return (
    <div className="relative min-h-screen bg-deep-black text-white selection:bg-cyber-purple/30 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Decorative Grid Mesh Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f0f15_1px,transparent_1px),linear-gradient(to_bottom,#0f0f15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero mesh gradient spotlights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-cyber-pink/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10 flex flex-col gap-28 overflow-x-hidden">
        
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 py-10 w-full">
          {/* Kolom Kiri: Headline, CTA, and Stats */}
          <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start w-full">
            {/* Tagline Badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border border-cyber-purple/30 bg-cyber-purple/10 text-cyber-cyan animate-neon-pulse">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen Visual AI Code Copier
            </span>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[0.95] text-white">
              Paste a URL.<br />
              Get the <span className="bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-cyan bg-clip-text text-transparent">Code.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl font-medium">
              Transform any website into clean HTML, CSS, and JavaScript using AI-powered visual inspection.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full">
              <Link href="/login" className="w-full sm:w-auto">
                <GradientButton variant="premium" className="w-full sm:w-auto">
                  Generate Code <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </Link>
              {/* <a href="#demo" className="w-full sm:w-auto">
                <GradientButton variant="outline" className="w-full sm:w-auto">
                  Watch Demo
                </GradientButton>
              </a> */}
            </div>

            {/* Quick Metrics mini tags */}
            <div className="flex items-center gap-6 mt-6 border-t border-white/5 pt-6 w-full justify-center lg:justify-start">
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg">92%</span>
                <span className="text-white/40 text-xs">Similarity Score</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg">&lt; 60s</span>
                <span className="text-white/40 text-xs">Gen Duration</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg">100%</span>
                <span className="text-white/40 text-xs">Clean CSS</span>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Single Clean tabbed mockup view container */}
          <div className="w-full lg:max-w-[560px] max-w-full overflow-hidden mx-auto relative group animate-in fade-in-50 duration-700" id="demo">
            {/* Glow lights behind card */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyber-purple to-cyber-cyan rounded-3xl opacity-25 blur-xl group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
            
            {/* Main GlassCard Container */}
            <div className="relative rounded-3xl border border-white/10 bg-[#111118]/80 backdrop-blur-xl overflow-hidden shadow-2xl p-0 flex flex-col w-full">
              
              {/* Mock Browser Top Control Bar */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#07070a]/90 border-b border-white/5">
                {/* Traffic lights dots */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>

                {/* Mock URL Input */}
                <div className="hidden sm:block flex-1 max-w-[180px] mx-4 bg-[#050505] border border-white/5 rounded-lg px-2.5 py-1 text-[10px] text-white/40 font-mono text-center truncate select-none">
                  https://querix.vercel.app
                </div>

                {/* Switch view Toggles */}
                <div className="flex items-center border border-white/5 bg-[#050505] rounded-xl p-0.5 shrink-0 select-none">
                  <button
                    onClick={() => setHeroTab("preview")}
                    className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                      heroTab === "preview"
                        ? "bg-white/10 text-cyber-cyan"
                        : "text-white/45 hover:text-white"
                    }`}
                  >
                    Preview
                  </button>
                  <button
                    onClick={() => setHeroTab("code")}
                    className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                      heroTab === "code"
                        ? "bg-white/10 text-cyber-purple"
                        : "text-white/45 hover:text-white"
                    }`}
                  >
                    Code
                  </button>
                </div>
              </div>

              {/* Dynamic Content Frame */}
              <div className="p-6 bg-deep-black min-h-[340px] flex items-center justify-center relative overflow-hidden">
                {heroTab === "preview" ? (
                  /* Preview website mockup */
                  <div className="w-full h-full min-h-[292px] flex flex-col bg-zinc-950/80 rounded-xl p-6 relative border border-white/5 select-none animate-in fade-in duration-300">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyber-purple/10 rounded-full blur-xl" />
                    {/* Mock page header */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-4">
                      <span className="font-bold text-xs text-white flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" /> Querix AI
                      </span>
                      <div className="flex gap-3 text-[9px] text-white/40">
                        <span>Home</span>
                        <span>Docs</span>
                      </div>
                    </div>
                    {/* Mock page content body */}
                    <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-4">
                      <h2 className="text-base md:text-lg font-black text-white leading-tight">
                        Website layouts to HTML, CSS & JS
                      </h2>
                      <p className="text-[9px] text-white/40 max-w-[240px] leading-relaxed">
                        Experience website structures translated directly into clean HTML, CSS, and JS styles in seconds.
                      </p>
                      <div className="flex gap-2.5 mt-1">
                        <span className="px-3.5 py-1 text-[9px] font-bold bg-white text-black rounded-md">Deploy Now</span>
                        <span className="px-3.5 py-1 text-[9px] font-bold border border-white/10 text-white rounded-md">Learn</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Code snippet view */
                  <div className="w-full h-full min-h-[292px] bg-zinc-950/90 rounded-xl p-4 border border-white/5 font-mono text-[10px] text-white/80 overflow-y-auto leading-relaxed text-left animate-in fade-in duration-300">
                    <pre className="whitespace-pre-wrap select-text">
                      <code>
                        &lt;!<span className="text-purple-400">DOCTYPE</span> html&gt;<br />
                        &lt;<span className="text-blue-300">html</span> lang=<span className="text-green-300">&quot;en&quot;</span>&gt;<br />
                        &lt;<span className="text-blue-300">head</span>&gt;<br />
                        &nbsp;&nbsp;&lt;<span className="text-blue-300">link</span> rel=<span className="text-green-300">&quot;stylesheet&quot;</span> href=<span className="text-green-300">&quot;style.css&quot;</span>&gt;<br />
                        &lt;/<span className="text-blue-300">head</span>&gt;<br />
                        &lt;<span className="text-blue-300">body</span>&gt;<br />
                        &nbsp;&nbsp;&lt;<span className="text-blue-300">h1</span>&gt;Website layouts to HTML&lt;/<span className="text-blue-300">h1</span>&gt;<br />
                        &nbsp;&nbsp;&lt;<span className="text-blue-300">script</span> src=<span className="text-green-300">&quot;script.js&quot;</span>&gt;&lt;/<span className="text-blue-300">script</span>&gt;<br />
                        &lt;/<span className="text-blue-300">body</span>&gt;<br />
                        &lt;/<span className="text-blue-300">html</span>&gt;
                      </code>
                    </pre>
                  </div>
                )}

                {/* Similarity tag indicator */}
                <div className="absolute bottom-4 right-4 bg-gradient-to-r from-cyber-purple to-cyber-pink text-white font-black tracking-wider text-[9px] uppercase px-3.5 py-1 rounded-full shadow-lg border border-cyber-purple/20 select-none">
                  92% Similarity Match
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="flex flex-col gap-12 py-10 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold text-cyber-cyan tracking-wider uppercase">Architecture Workflow</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Conversion in Three Simple Steps
            </h2>
            <p className="text-white/50 text-sm md:text-base leading-relaxed">
              No complex installers. Our visual engines process landing pages dynamically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard variant="purple" className="relative group">
              <div className="absolute top-6 right-6 font-mono text-3xl font-black text-white/5">01</div>
              <h3 className="text-white font-extrabold text-lg tracking-tight mb-2">1. Paste Web URL</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Input any target design URL you wish to learn from or rebuild. Our analyzer validates routing and secures visual checks.
              </p>
            </GlassCard>

            <GlassCard variant="pink" className="relative group">
              <div className="absolute top-6 right-6 font-mono text-3xl font-black text-white/5">02</div>
              <h3 className="text-white font-extrabold text-lg tracking-tight mb-2">2. Visual AI Extract</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Playwright takes a high-res screenshot. Gemini Vision maps structural components, styling variables, and color schemes.
              </p>
            </GlassCard>

            <GlassCard variant="cyan" className="relative group">
              <div className="absolute top-6 right-6 font-mono text-3xl font-black text-white/5">03</div>
              <h3 className="text-white font-extrabold text-lg tracking-tight mb-2">3. Export Standalone Code</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Copy code sections instantly or export index.html, style.css, and script.js files as a ZIP archive.
              </p>
            </GlassCard>
          </div>
        </section>

        {/* AI FEATURES SECTION */}
        <section id="features" className="flex flex-col gap-12 py-10 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold text-cyber-pink tracking-wider uppercase">AI Features</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Smarter Extraction Tools
            </h2>
            <p className="text-white/50 text-sm md:text-base leading-relaxed">
              Engineered with modern vision analysis to extract layouts without inline elements clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feat, idx) => (
              <FeatureCard
                key={idx}
                title={feat.title}
                description={feat.description}
                icon={feat.icon}
                glowColor={feat.glowColor}
              />
            ))}
          </div>
        </section>

        {/* SIMILARITY SHOWCASE */}
        <section className="py-10">
          <GlassCard className="relative overflow-hidden p-8 flex flex-col gap-8">
            {/* Background neon lights */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-cyber-pink/5 rounded-full blur-3xl" />
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 border-b border-white/5 pb-6">
              <div className="flex-1 flex flex-col gap-2">
                <span className="text-xs font-bold text-cyber-cyan tracking-wider uppercase">Accuracy Report</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white">Visual Similarity Index</h3>
                <p className="text-white/40 text-sm max-w-md">
                  Our AI model evaluates layout similarity by comparing columns, colors, typography, and spacing parameters.
                </p>
              </div>
            </div>

            <SimilarityScore />
          </GlassCard>
        </section>

        {/* DASHBOARD SHOWCASE */}
        <section className="flex flex-col lg:flex-row items-center gap-12 py-10">
          <div className="flex-1 flex flex-col gap-4">
            <span className="text-xs font-bold text-cyber-purple tracking-wider uppercase">Project Manager</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Manage Your Design Clipboard
            </h2>
            <p className="text-white/55 text-sm leading-relaxed max-w-lg">
              Every design analysis is archived in your dashboard. Access generated layouts, stylesheets, and scripts at any time.
            </p>
            <div className="mt-4">
              <Link href="/login">
                <GradientButton variant="secondary" size="md">
                  View Demo Dashboard
                </GradientButton>
              </Link>
            </div>
          </div>

          {/* Interactive Mock Dashboard Panel */}
          <div className="flex-1 w-full bg-[#111118]/80 border border-white/5 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-purple/5 rounded-full blur-2xl" />
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-cyber-cyan" />
                <span className="text-xs font-mono text-white/50">Recent History Logs</span>
              </div>
            </div>
            {/* Simple mock logs */}
            <div className="flex flex-col gap-3.5">
              {[
                { title: "Querix Main Hero", url: "querix.vercel.app", score: 94 },
                { title: "Vercel Pricing layout", url: "vercel.com/pricing", score: 91 },
                { title: "SaaS Template Dashboard", url: "saas.io/app", score: 88 },
              ].map((log, idx) => (
                <div key={idx} className="flex items-center justify-between border border-white/5 bg-[#0b0b0f] p-3 rounded-xl">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">{log.title}</span>
                    <span className="text-[10px] text-white/30 truncate max-w-[150px]">{log.url}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-black text-white/80 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                      {log.score}%
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="flex flex-col gap-12 py-10 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold text-cyber-cyan tracking-wider uppercase">Simple Pricing</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white animate-fade-in">
              Free during beta
            </h2>
            <p className="text-white/50 text-sm md:text-base leading-relaxed">
              Get access to unlimited website-to-code conversions. No subscriptions or credit cards required.
            </p>
          </div>

          <div className="grid grid-cols-1 max-w-md mx-auto w-full gap-8">
            {pricingPlans.map((plan, idx) => (
              <PricingCard
                key={idx}
                title={plan.title}
                price={plan.price}
                period={plan.period}
                description={plan.description}
                features={plan.features}
                isPopular={plan.isPopular}
                ctaText={plan.ctaText}
                onCtaClick={() => window.location.href = "/register"}
              />
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="flex flex-col gap-12 py-10 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold text-cyber-pink tracking-wider uppercase">Support</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-white/50 text-sm md:text-base leading-relaxed">
              Find answers to the most common questions about URL2Code backend architecture and AI conversion layers.
            </p>
          </div>

          <div className="max-w-3xl mx-auto w-full">
            <FAQAccordion items={faqItems} />
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="py-10">
          <div className="relative rounded-3xl border border-cyber-purple/20 bg-gradient-to-br from-[#111118]/90 via-[#0b0b0f] to-[#150a26]/90 p-12 text-center flex flex-col items-center gap-6 overflow-hidden">
            {/* Background glowing rings */}
            <div className="absolute -bottom-40 w-[600px] h-[600px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />
            
            <span className="text-xs font-bold text-cyber-cyan tracking-widest uppercase border border-cyber-cyan/20 bg-cyber-cyan/5 px-3.5 py-1 rounded-full relative z-10">
              Start Generating Today
            </span>
            <h2 className="text-3xl md:text-6xl font-black tracking-tight text-white leading-none relative z-10 max-w-2xl">
              Turn Visual Designs into Staging Code Now
            </h2>
            <p className="text-white/50 text-sm md:text-base max-w-lg relative z-10">
              Create an account in seconds and paste your first target URL immediately. No credit cards needed.
            </p>
            <div className="mt-4 relative z-10">
              <Link href="/register">
                <GradientButton variant="premium" size="lg">
                  Get Started for Free <ArrowRight className="w-5 h-5" />
                </GradientButton>
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-deep-black/60 py-12 relative z-10 text-white/50 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white tracking-tight text-sm">URL2Code</span>
            <span className="text-white/20">|</span>
            <span>© 2026. All rights reserved.</span>
          </div>

          <div className="flex gap-6">
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <span className="text-white/20">|</span>
            <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

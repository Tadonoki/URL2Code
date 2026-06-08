"use client"

import React, { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-cyber-purple/30 bg-[#111118]"
                : "border-white/5 bg-[#111118]/60 hover:border-white/10"
            }`}
          >
            <button
              onClick={() => toggleIndex(idx)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="text-white font-bold text-base md:text-lg tracking-tight">
                {item.question}
              </span>
              <span className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-60 opacity-100 border-t border-white/5" : "max-h-0 opacity-0"
              }`}
            >
              <p className="px-6 py-5 text-sm text-white/50 leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

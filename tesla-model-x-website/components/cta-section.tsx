"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative overflow-hidden bg-black py-32 px-6">
      <div className="absolute inset-0 opacity-40">
        <img
          src="/tesla-model-x-at-sunset--dramatic-lighting--luxury.jpg"
          alt="Tesla Model X"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 mx-auto max-w-4xl text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      >
        <h2 className="mb-8 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl text-balance leading-tight">
          Experience the Future Today
        </h2>
        <p className="mb-16 text-xl leading-relaxed text-white/80 md:text-2xl max-w-3xl mx-auto">
          Join thousands of families who have made the switch to sustainable luxury. The Tesla Model X isn't just a
          vehicle—it's a statement about where you're going and how you'll get there.
        </p>

        <div className="flex flex-col gap-5 sm:flex-row sm:justify-center mb-16">
          <Button
            size="lg"
            className="bg-accent text-black hover:bg-accent/90 px-12 py-8 text-xl font-bold group shadow-2xl shadow-accent/30 hover:shadow-accent/50 transition-all hover:scale-105"
            asChild
          >
            <a href="https://www.tesla.com/modelx/design#overview" target="_blank" rel="noopener noreferrer">
              Order Your Model X
              <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white bg-white/10 text-white hover:bg-white hover:text-black px-12 py-8 text-xl font-bold backdrop-blur-sm transition-all hover:scale-105"
            asChild
          >
            <a href="https://www.tesla.com/drive?selectedModel=modelx" target="_blank" rel="noopener noreferrer">
              Schedule Test Drive
            </a>
          </Button>
        </div>

        <div className="flex flex-col items-center gap-6 text-sm text-white/60 sm:flex-row sm:justify-center sm:gap-10 border-t border-white/10 pt-12">
          <div className="flex items-center gap-3 group hover:text-white/90 transition-colors">
            <div className="h-2 w-2 rounded-full bg-accent group-hover:scale-125 transition-transform" />
            <span className="text-base">Free home charging installation</span>
          </div>
          <div className="flex items-center gap-3 group hover:text-white/90 transition-colors">
            <div className="h-2 w-2 rounded-full bg-accent group-hover:scale-125 transition-transform" />
            <span className="text-base">30-day money-back guarantee</span>
          </div>
          <div className="flex items-center gap-3 group hover:text-white/90 transition-colors">
            <div className="h-2 w-2 rounded-full bg-accent group-hover:scale-125 transition-transform" />
            <span className="text-base">8-year battery warranty</span>
          </div>
        </div>
      </div>
    </section>
  )
}

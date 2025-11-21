"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/tesla-model-x-luxury-electric-suv-side-profile-vie.jpg"
          alt="Tesla Model X"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
      </div>

      <div
        className={`relative z-10 flex h-full flex-col items-center justify-center px-6 text-center transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <h1 className="mb-4 text-6xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl text-balance">
          Tesla Model X
        </h1>
        <p className="mb-8 text-2xl font-light tracking-wide text-white/90 md:text-3xl lg:text-4xl">Plaid</p>

        <div className="mb-16 flex flex-col items-center gap-8 sm:flex-row sm:gap-12 md:gap-16">
          <div className="group flex flex-col items-center transition-transform hover:scale-105">
            <span className="text-5xl font-bold text-white mb-2 tracking-tight">
              1,020<span className="text-accent">hp</span>
            </span>
            <span className="text-sm uppercase tracking-wider text-white/70">Peak Power</span>
          </div>
          <div className="hidden h-16 w-px bg-white/20 sm:block" />
          <div className="group flex flex-col items-center transition-transform hover:scale-105">
            <span className="text-5xl font-bold text-white mb-2 tracking-tight">
              2.5<span className="text-accent">s</span>
            </span>
            <span className="text-sm uppercase tracking-wider text-white/70">0-60 mph</span>
          </div>
          <div className="hidden h-16 w-px bg-white/20 sm:block" />
          <div className="group flex flex-col items-center transition-transform hover:scale-105">
            <span className="text-5xl font-bold text-white mb-2 tracking-tight">
              333<span className="text-accent">mi</span>
            </span>
            <span className="text-sm uppercase tracking-wider text-white/70">Range (EPA est.)</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
          <Button
            size="lg"
            className="bg-accent text-black hover:bg-accent/90 px-10 py-7 text-lg font-semibold shadow-2xl shadow-accent/20 transition-all hover:shadow-accent/40 hover:scale-105"
            asChild
          >
            <a href="https://www.tesla.com/modelx/design#overview" target="_blank" rel="noopener noreferrer">
              Order Now
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-black px-10 py-7 text-lg font-semibold bg-transparent backdrop-blur-sm transition-all hover:scale-105"
            asChild
          >
            <a href="https://www.tesla.com/drive?selectedModel=modelx" target="_blank" rel="noopener noreferrer">
              Demo Drive
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-10 w-10 text-white/50" />
      </div>
    </section>
  )
}

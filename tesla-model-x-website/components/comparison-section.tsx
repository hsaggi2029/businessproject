"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const comparisons = [
  {
    feature: "Electric Powertrain",
    modelX: true,
    competitor: false,
    description: "Zero emissions with instant torque delivery",
  },
  {
    feature: "Performance (0-60 mph)",
    modelX: "2.5s",
    competitor: "6.5s",
    description: "Supercar-level acceleration in an SUV",
  },
  {
    feature: "Autopilot & FSD Capable",
    modelX: true,
    competitor: false,
    description: "Industry-leading autonomous driving technology",
  },
  {
    feature: "Over-the-Air Updates",
    modelX: true,
    competitor: false,
    description: "Continuously improving software and features",
  },
  {
    feature: "Fuel Costs (Annual)",
    modelX: "$600",
    competitor: "$2,400",
    description: "Save thousands yearly on energy costs",
  },
  {
    feature: "Maintenance Costs",
    modelX: "Minimal",
    competitor: "High",
    description: "No oil changes, fewer moving parts",
  },
  {
    feature: "Towing Capacity",
    modelX: "5,000 lbs",
    competitor: "4,500 lbs",
    description: "Superior utility with electric power",
  },
  {
    feature: "Premium Interior",
    modelX: true,
    competitor: true,
    description: "Luxurious materials throughout",
  },
]

export function ComparisonSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-muted py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <div
          className={`mb-24 text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <div className="inline-block">
            <h2 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl text-balance">
              Why Choose Model X?
            </h2>
            <div className="h-1.5 w-32 bg-accent mx-auto rounded-full" />
          </div>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground md:text-2xl mt-8 leading-relaxed">
            Comparing the Tesla Model X to traditional luxury SUVs reveals a clear winner in performance, technology,
            and long-term value.
          </p>
        </div>

        <Card
          className={`overflow-hidden shadow-2xl border-0 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <CardHeader className="bg-gradient-to-r from-accent to-accent/80 text-black p-6">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <CardTitle className="text-sm font-semibold opacity-80 uppercase tracking-wider">Feature</CardTitle>
              </div>
              <div>
                <CardTitle className="text-xl font-bold">Tesla Model X</CardTitle>
              </div>
              <div>
                <CardTitle className="text-xl font-semibold opacity-90">Other Luxury SUV</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {comparisons.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-3 gap-6 items-center p-6 md:p-8 border-b last:border-b-0 transition-colors hover:bg-muted/50 ${
                  index % 2 === 0 ? "bg-card" : "bg-muted/20"
                }`}
              >
                <div>
                  <p className="font-bold text-base md:text-lg mb-1">{item.feature}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed hidden sm:block">{item.description}</p>
                </div>
                <div className="flex justify-center">
                  {typeof item.modelX === "boolean" ? (
                    item.modelX ? (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 border-2 border-green-500">
                        <Check className="h-7 w-7 text-green-600 dark:text-green-400" />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20 border-2 border-red-500">
                        <X className="h-7 w-7 text-red-600 dark:text-red-400" />
                      </div>
                    )
                  ) : (
                    <span className="font-bold text-accent text-lg md:text-xl">{item.modelX}</span>
                  )}
                </div>
                <div className="flex justify-center">
                  {typeof item.competitor === "boolean" ? (
                    item.competitor ? (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 border-2 border-green-500">
                        <Check className="h-7 w-7 text-green-600 dark:text-green-400" />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20 border-2 border-red-500">
                        <X className="h-7 w-7 text-red-600 dark:text-red-400" />
                      </div>
                    )
                  ) : (
                    <span className="font-semibold text-muted-foreground text-base md:text-lg">{item.competitor}</span>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div
          className={`mt-16 grid gap-6 md:grid-cols-3 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <Card className="border-2 border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5 hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/20">
            <CardContent className="p-8 text-center">
              <div className="mb-3 text-5xl font-bold text-accent">$20K+</div>
              <p className="text-base text-muted-foreground leading-relaxed">
                Average savings over 5 years on fuel and maintenance
              </p>
            </CardContent>
          </Card>
          <Card className="border-2 border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5 hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/20">
            <CardContent className="p-8 text-center">
              <div className="mb-3 text-5xl font-bold text-accent">5-Star</div>
              <p className="text-base text-muted-foreground leading-relaxed">
                Safety rating in every category from NHTSA
              </p>
            </CardContent>
          </Card>
          <Card className="border-2 border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5 hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/20">
            <CardContent className="p-8 text-center">
              <div className="mb-3 text-5xl font-bold text-accent">93%</div>
              <p className="text-base text-muted-foreground leading-relaxed">
                Owner satisfaction and would recommend to friends
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

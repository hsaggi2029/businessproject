"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Zap, Shield, Gauge, Users, Brain, Leaf, Wifi, Award } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: Zap,
    title: "Tri-Motor All-Wheel Drive",
    benefit:
      "Experience unmatched acceleration with 1,020 horsepower, reaching 0-60 mph in just 2.5 seconds - faster than most supercars.",
    image: "/tesla-model-x-tri-motor-powertrain-diagram--electr.jpg",
  },
  {
    icon: Shield,
    title: "Best-in-Class Safety",
    benefit:
      "Protected by the lowest rollover risk and 5-star safety rating in every category, keeping your family secure on every journey.",
    image: "/tesla-model-x-safety-features--crash-test--family-.jpg",
  },
  {
    icon: Gauge,
    title: "Extended Range Battery",
    benefit:
      "Drive up to 333 miles on a single charge, eliminating range anxiety for long road trips and daily commutes.",
    image: "/tesla-model-x-battery-pack--long-range-electric-ve.jpg",
  },
  {
    icon: Users,
    title: "Spacious 7-Seat Interior",
    benefit:
      "Transport your entire family in comfort with three rows of seating and ample cargo space for all your adventures.",
    image: "/tesla-model-x-interior-seven-seats--spacious-cabin.jpg",
  },
  {
    icon: Brain,
    title: "Full Self-Driving Capability",
    benefit:
      "Navigate city streets, highways, and parking lots with advanced autonomous driving that continuously improves through over-the-air updates.",
    image: "/tesla-autopilot-self-driving-visualization--autono.jpg",
  },
  {
    icon: Leaf,
    title: "Zero Emissions",
    benefit: "Reduce your carbon footprint to zero while saving thousands annually on gas and maintenance costs.",
    image: "/tesla-model-x-eco-friendly--zero-emissions--green-.jpg",
  },
  {
    icon: Wifi,
    title: "Premium Connectivity",
    benefit:
      "Stay connected with live traffic visualization, satellite-view maps, music streaming, and web browsing on the 17-inch touchscreen.",
    image: "/tesla-model-x-touchscreen-interface--premium-conne.jpg",
  },
  {
    icon: Award,
    title: "Falcon Wing Doors",
    benefit:
      "Make a statement with signature upward-opening rear doors that provide easier access in tight parking spaces and add unmistakable style.",
    image: "/tesla-model-x-falcon-wing-doors-open--unique-door-.jpg",
  },
]

export function FeaturesSection() {
  const [visibleFeatures, setVisibleFeatures] = useState<Set<number>>(new Set())
  const featureRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = featureRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleFeatures((prev) => new Set(prev).add(index))
            }
          })
        },
        { threshold: 0.2 },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section className="bg-background py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-24 text-center">
          <div className="inline-block">
            <h2 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl text-balance">
              Engineering Excellence
            </h2>
            <div className="h-1.5 w-32 bg-accent mx-auto rounded-full" />
          </div>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground md:text-2xl mt-8 leading-relaxed">
            Every detail of the Model X is designed to exceed expectations, combining cutting-edge technology with
            uncompromising luxury.
          </p>
        </div>

        <div className="grid gap-24 md:gap-32">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isEven = index % 2 === 0
            const isVisible = visibleFeatures.has(index)

            return (
              <div
                key={index}
                ref={(el) => {
                  featureRefs.current[index] = el
                }}
                className={`grid gap-12 items-center md:grid-cols-2 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                } ${isEven ? "" : "md:grid-flow-dense"}`}
              >
                <div className={isEven ? "" : "md:col-start-2"}>
                  <Card className="border-0 shadow-none bg-transparent">
                    <CardContent className="p-0">
                      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent/70 shadow-lg shadow-accent/30">
                        <Icon className="h-8 w-8 text-black" />
                      </div>
                      <h3 className="mb-4 text-3xl font-bold md:text-4xl tracking-tight">{feature.title}</h3>
                      <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{feature.benefit}</p>
                    </CardContent>
                  </Card>
                </div>

                <div className={isEven ? "md:col-start-2" : "md:col-start-1 md:row-start-1"}>
                  <div className="group overflow-hidden rounded-2xl shadow-2xl">
                    <img
                      src={feature.image || "/placeholder.svg"}
                      alt={feature.title}
                      className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

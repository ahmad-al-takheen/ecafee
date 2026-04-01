"use client"

import { Coffee, Monitor, GraduationCap } from "lucide-react"
import { ScrollAnimate } from "@/components/scroll-animate"

const features = [
  {
    icon: Coffee,
    title: "Premium Quality Beans",
    description:
      "Sourced from the finest single-origin farms worldwide, roasted to perfection in-house every morning.",
  },
  {
    icon: Monitor,
    title: "Vibrant Tech Community",
    description:
      "Connect with fellow developers, share ideas, and collaborate on projects in our inspiring space.",
  },
  {
    icon: GraduationCap,
    title: "Coding Workshops",
    description:
      "Weekly workshops covering the latest frameworks, languages, and best practices led by industry experts.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollAnimate>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Coffee for Coders
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              More than just a café — we are a community hub where tech enthusiasts come together to code, create, and caffeinate.
            </p>
          </div>
        </ScrollAnimate>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {features.map((feature, idx) => (
            <ScrollAnimate key={feature.title} delay={idx * 150}>
              <div className="group relative rounded-xl border border-border bg-card p-8 text-center transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollAnimate>
          ))}
        </div>

        <ScrollAnimate delay={300}>
          <div className="mt-16 overflow-hidden rounded-2xl">
            <img
              src="/images/about-cafe.jpg"
              alt="Inside Caffe Syntax - developers working in our cozy tech cafe space"
              className="w-full h-80 object-cover md:h-96 lg:h-[28rem]"
            />
          </div>
        </ScrollAnimate>
      </div>
    </section>
  )
}

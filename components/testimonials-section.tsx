"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimate } from "@/components/scroll-animate"

interface Testimonial {
  name: string
  profession: string
  rating: number
  review: string
  date: string
  initials: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Alex Chen",
    profession: "Full-Stack Developer",
    rating: 5,
    review:
      "The perfect blend of great coffee and productive vibes. I've shipped more features here than at any coworking space. The WiFi is blazing fast and the espresso is even faster.",
    date: "Jan 2026",
    initials: "AC",
  },
  {
    name: "Priya Sharma",
    profession: "UX Designer",
    rating: 5,
    review:
      "Absolutely love the ambiance. It's like someone designed a coffee shop specifically for creative tech people. The workshops are incredible — I've learned so much.",
    date: "Dec 2025",
    initials: "PS",
  },
  {
    name: "Marcus Johnson",
    profession: "DevOps Engineer",
    rating: 4,
    review:
      "Great community and even better coffee. The weekly Hack & Sip events are my favorite — I've met my co-founder here. Cold Brew Cache is my go-to.",
    date: "Nov 2025",
    initials: "MJ",
  },
  {
    name: "Elena Volkov",
    profession: "Data Scientist",
    rating: 5,
    review:
      "I run all my data pipelines while sipping on their Matcha Method. The quiet focus zones are perfect for deep work, and the team is incredibly welcoming.",
    date: "Oct 2025",
    initials: "EV",
  },
  {
    name: "James Wright",
    profession: "iOS Developer",
    rating: 5,
    review:
      "Best café for developers, hands down. Power outlets everywhere, standing desks available, and the Tiramisu Token is a slice of heaven. 10/10 would compile again.",
    date: "Sep 2025",
    initials: "JW",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), [])
  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length),
    []
  )

  useEffect(() => {
    const interval = setInterval(next, 6000)
    return () => clearInterval(interval)
  }, [next])

  const t = TESTIMONIALS[current]

  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollAnimate>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              What Our Regulars Say
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Hear from the developers who call us their second office
            </p>
          </div>
        </ScrollAnimate>

        <ScrollAnimate delay={150}>
          <div className="mt-12 relative">
            <div className="rounded-2xl border border-border bg-card p-8 sm:p-12 text-center">
              {/* Avatar */}
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                {t.initials}
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < t.rating ? "fill-accent text-accent" : "text-muted"
                    }`}
                  />
                ))}
              </div>

              {/* Review */}
              <blockquote className="text-lg text-card-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
                {`"${t.review}"`}
              </blockquote>

              {/* Name */}
              <div className="mt-6">
                <p className="font-semibold text-card-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">
                  {t.profession} &middot; {t.date}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <Button variant="outline" size="icon" onClick={prev} aria-label="Previous testimonial">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === current ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <Button variant="outline" size="icon" onClick={next} aria-label="Next testimonial">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  )
}

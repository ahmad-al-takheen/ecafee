"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimate } from "@/components/scroll-animate"

interface CalendarEvent {
  title: string
  date: string
  time: string
  description: string
  type: "workshop" | "social" | "competition" | "showcase"
}

const EVENTS: CalendarEvent[] = [
  {
    title: "Weekly Hack & Sip",
    date: "Every Thursday",
    time: "6:00 PM - 10:00 PM",
    description:
      "Grab a coffee, open your laptop, and hack on side projects with fellow devs. Free espresso for all attendees.",
    type: "social",
  },
  {
    title: "React 19 Deep Dive Workshop",
    date: "Feb 15, 2026",
    time: "2:00 PM - 5:00 PM",
    description:
      "Hands-on workshop covering Server Components, Actions, and the latest React 19 patterns.",
    type: "workshop",
  },
  {
    title: "Latte Art x Code Art Competition",
    date: "Mar 1, 2026",
    time: "11:00 AM - 3:00 PM",
    description:
      "Design the most creative seasonal drink and matching UI theme. Prizes for both categories!",
    type: "competition",
  },
  {
    title: "Student Project Showcase",
    date: "Mar 15, 2026",
    time: "4:00 PM - 7:00 PM",
    description:
      "University students present their capstone and side projects. Mentors and recruiters welcome.",
    type: "showcase",
  },
  {
    title: "TypeScript Masterclass",
    date: "Apr 5, 2026",
    time: "1:00 PM - 4:00 PM",
    description:
      "Advanced TypeScript patterns, generics, and type-safe design. Bring your toughest TS questions!",
    type: "workshop",
  },
  {
    title: "Open Source Friday",
    date: "First Friday Monthly",
    time: "3:00 PM - 8:00 PM",
    description:
      "Contribute to open source together. We'll pick a project and merge PRs as a group.",
    type: "social",
  },
]

const TYPE_COLORS: Record<CalendarEvent["type"], string> = {
  workshop: "bg-primary/10 text-primary border-primary/20",
  social: "bg-accent/10 text-accent-foreground border-accent/20",
  competition: "bg-destructive/10 text-destructive border-destructive/20",
  showcase: "bg-muted text-muted-foreground border-muted-foreground/20",
}

const TYPE_LABELS: Record<CalendarEvent["type"], string> = {
  workshop: "Workshop",
  social: "Social",
  competition: "Competition",
  showcase: "Showcase",
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

export function EventsSection() {
  const now = new Date()
  const [month, setMonth] = useState(now.getMonth())
  const [year, setYear] = useState(now.getFullYear())

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay()
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const blanks = Array.from({ length: firstDay }, (_, i) => i)

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11)
      setYear(year - 1)
    } else {
      setMonth(month - 1)
    }
  }

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0)
      setYear(year + 1)
    } else {
      setMonth(month + 1)
    }
  }

  const today = now.getDate()
  const isCurrentMonth = month === now.getMonth() && year === now.getFullYear()

  return (
    <section id="events" className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollAnimate>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Events Calendar
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join our community events — from coding workshops to social meetups
            </p>
          </div>
        </ScrollAnimate>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Calendar */}
          <ScrollAnimate delay={100}>
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-6">
                <Button variant="ghost" size="icon" onClick={prevMonth} aria-label="Previous month">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <h3 className="font-semibold text-card-foreground">
                  {MONTHS[month]} {year}
                </h3>
                <Button variant="ghost" size="icon" onClick={nextMonth} aria-label="Next month">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="py-2">{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {blanks.map((b) => (
                  <div key={`blank-${b}`} />
                ))}
                {days.map((day) => (
                  <div
                    key={day}
                    className={`flex h-10 items-center justify-center rounded-lg text-sm transition-colors ${
                      isCurrentMonth && day === today
                        ? "bg-primary text-primary-foreground font-bold"
                        : "text-card-foreground hover:bg-muted"
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimate>

          {/* Event list */}
          <ScrollAnimate delay={200}>
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                Upcoming Events
              </h3>
              {EVENTS.map((event) => (
                <div
                  key={event.title}
                  className="rounded-lg border border-border bg-card p-5 transition-all hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${TYPE_COLORS[event.type]}`}
                        >
                          {TYPE_LABELS[event.type]}
                        </span>
                      </div>
                      <h4 className="font-semibold text-card-foreground">{event.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="h-3 w-3" /> {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {event.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="mt-4 gap-2 bg-transparent">
                    <Users className="h-3 w-3" /> Register
                  </Button>
                </div>
              ))}
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  )
}

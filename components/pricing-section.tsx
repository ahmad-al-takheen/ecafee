"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimate } from "@/components/scroll-animate"

interface Plan {
  name: string
  price: number
  period: string
  description: string
  features: string[]
  popular: boolean
}

const PLANS: Plan[] = [
  {
    name: "Byte Plan",
    price: 29,
    period: "/month",
    description: "Perfect for casual coders who pop in a few times a week.",
    features: [
      "6 drinks per month",
      "Free WiFi access",
      "10% off desserts",
      "Access to community events",
      "Basic workspace access",
    ],
    popular: false,
  },
  {
    name: "Mega Plan",
    price: 49,
    period: "/month",
    description: "Best value for regulars who make us their daily spot.",
    features: [
      "12 drinks per month",
      "Priority seating",
      "20% off all food items",
      "Free workshop access",
      "Reserved meeting room (2hr/week)",
      "Exclusive member events",
    ],
    popular: true,
  },
  {
    name: "Giga Plan",
    price: 79,
    period: "/month",
    description: "For power users who practically live here. We get it.",
    features: [
      "20 drinks per month",
      "2 guest passes per month",
      "30% off everything",
      "All workshops included",
      "Dedicated desk space",
      "24/7 access (after-hours key)",
      "Priority event registration",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollAnimate>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Membership Plans
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Subscribe and save on your daily brew — plus unlock exclusive perks
            </p>
          </div>
        </ScrollAnimate>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan, idx) => (
            <ScrollAnimate key={plan.name} delay={idx * 150}>
              <div
                className={`relative flex flex-col rounded-2xl border p-8 transition-all hover:shadow-lg ${
                  plan.popular
                    ? "border-primary bg-primary/5 shadow-md scale-[1.02]"
                    : "border-border bg-card"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                    Best Value
                  </div>
                )}

                <div className="text-center">
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-extrabold text-foreground">${plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="mt-8 flex-1 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="mt-8 w-full"
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                >
                  Subscribe Now
                </Button>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  )
}

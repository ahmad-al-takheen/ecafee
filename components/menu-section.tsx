"use client"

import { useState } from "react"
import { ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { ScrollAnimate } from "@/components/scroll-animate"

const CATEGORIES = ["All", "Hot", "Cold", "Desserts"] as const

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: "Hot" | "Cold" | "Desserts"
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "espresso-protocol",
    name: "Espresso Protocol",
    description: "A bold double shot of pure espresso — the foundation of every great stack.",
    price: 3.50,
    image: "/images/menu/espresso-protocol.jpg",
    category: "Hot",
  },
  {
    id: "latte-loop",
    name: "Latte Loop",
    description: "Silky steamed milk with a double espresso, endlessly smooth.",
    price: 4.50,
    image: "/images/menu/latte-loop.jpg",
    category: "Hot",
  },
  {
    id: "mocha-module",
    name: "Mocha Module",
    description: "Rich chocolate blended with espresso and steamed milk, topped with whipped cream.",
    price: 5.00,
    image: "/images/menu/mocha-module.jpg",
    category: "Hot",
  },
  {
    id: "cappuccino-class",
    name: "Cappuccino Class",
    description: "Classic cappuccino with perfectly frothed milk and a dusting of cinnamon.",
    price: 4.00,
    image: "/images/menu/cappuccino-class.jpg",
    category: "Hot",
  },
  {
    id: "cold-brew-cache",
    name: "Cold Brew Cache",
    description: "Slow-steeped for 18 hours, served over ice for maximum caffeine delivery.",
    price: 4.50,
    image: "/images/menu/cold-brew-cache.jpg",
    category: "Cold",
  },
  {
    id: "frappe-function",
    name: "Frappe Function",
    description: "Blended iced coffee with cream and caramel — the ultimate callback.",
    price: 5.50,
    image: "/images/menu/frappe-function.jpg",
    category: "Cold",
  },
  {
    id: "matcha-method",
    name: "Matcha Method",
    description: "Premium ceremonial-grade matcha whisked with oat milk over ice.",
    price: 5.00,
    image: "/images/menu/matcha-method.jpg",
    category: "Cold",
  },
  {
    id: "tiramisu-token",
    name: "Tiramisu Token",
    description: "Layers of mascarpone cream and espresso-soaked ladyfingers.",
    price: 6.50,
    image: "/images/menu/tiramisu-token.jpg",
    category: "Desserts",
  },
  {
    id: "brownie-binary",
    name: "Brownie Binary",
    description: "Dense fudge brownie — either you love it or you really love it. No in-between.",
    price: 4.50,
    image: "/images/menu/brownie-binary.jpg",
    category: "Desserts",
  },
  {
    id: "cheesecake-compiler",
    name: "Cheesecake Compiler",
    description: "Classic New York cheesecake with a berry compote that compiles perfectly.",
    price: 7.00,
    image: "/images/menu/cheesecake-compiler.jpg",
    category: "Desserts",
  },
]

export function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof CATEGORIES)[number]>("All")
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const { addItem, setIsOpen } = useCart()

  const filtered =
    activeFilter === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeFilter)

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    })
    setIsOpen(true)
  }

  return (
    <section id="menu" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollAnimate>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Our Menu
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Tech-inspired drinks and treats, crafted with care
            </p>
          </div>
        </ScrollAnimate>

        {/* Filter tabs */}
        <ScrollAnimate delay={100}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={activeFilter === cat ? "default" : "outline"}
                onClick={() => setActiveFilter(cat)}
                className="text-sm"
              >
                {cat === "All" ? "All Drinks" : cat}
              </Button>
            ))}
          </div>
        </ScrollAnimate>

        {/* Product grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item, idx) => (
            <ScrollAnimate key={item.id} delay={idx * 80}>
              <div className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
                    aria-label={`${favorites.has(item.id) ? "Remove from" : "Add to"} favorites`}
                  >
                    <Heart
                      className={`h-4 w-4 transition-colors ${
                        favorites.has(item.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-card-foreground">{item.name}</h3>
                    <span className="shrink-0 font-bold text-primary">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  <Button
                    className="mt-4 w-full gap-2"
                    onClick={() => handleAddToCart(item)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  )
}

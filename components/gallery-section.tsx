"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimate } from "@/components/scroll-animate"

interface GalleryImage {
  src: string
  alt: string
  category: "Cafe" | "Drinks" | "Events" | "Team"
}

const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/images/gallery/cafe-1.jpg", alt: "Modern cafe interior with warm lighting", category: "Cafe" },
  { src: "/images/gallery/cafe-2.jpg", alt: "Barista crafting latte art", category: "Cafe" },
  { src: "/images/gallery/cafe-3.jpg", alt: "Coffee beans being roasted", category: "Cafe" },
  { src: "/images/gallery/cafe-4.jpg", alt: "Cozy reading corner with books", category: "Cafe" },
  { src: "/images/gallery/drinks-1.jpg", alt: "Specialty coffee drinks lineup", category: "Drinks" },
  { src: "/images/gallery/drinks-2.jpg", alt: "Iced coffee drinks in mason jars", category: "Drinks" },
  { src: "/images/gallery/drinks-3.jpg", alt: "Pour-over coffee brewing", category: "Drinks" },
  { src: "/images/gallery/drinks-4.jpg", alt: "Flat lay of various coffee cups", category: "Drinks" },
  { src: "/images/gallery/events-1.jpg", alt: "Developers at a hackathon", category: "Events" },
  { src: "/images/gallery/events-2.jpg", alt: "Coding workshop in progress", category: "Events" },
  { src: "/images/gallery/events-3.jpg", alt: "Community celebration event", category: "Events" },
  { src: "/images/gallery/events-4.jpg", alt: "Tech networking meetup", category: "Events" },
  { src: "/images/gallery/team-1.jpg", alt: "Friendly barista portrait", category: "Team" },
  { src: "/images/gallery/team-2.jpg", alt: "Cafe team group photo", category: "Team" },
  { src: "/images/gallery/team-3.jpg", alt: "Chef preparing artisan desserts", category: "Team" },
  { src: "/images/about-cafe.jpg", alt: "Developers working in the cafe", category: "Cafe" },
]

const CATEGORIES = ["All", "Cafe", "Drinks", "Events", "Team"] as const

export function GallerySection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All")
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered =
    filter === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === filter)

  const openLightbox = (index: number) => setLightbox(index)
  const closeLightbox = () => setLightbox(null)

  const prevImage = () => {
    if (lightbox === null) return
    setLightbox((lightbox - 1 + filtered.length) % filtered.length)
  }

  const nextImage = () => {
    if (lightbox === null) return
    setLightbox((lightbox + 1) % filtered.length)
  }

  return (
    <>
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollAnimate>
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                Gallery
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A glimpse into life at our café
              </p>
            </div>
          </ScrollAnimate>

          {/* Filter */}
          <ScrollAnimate delay={100}>
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat}
                  variant={filter === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </ScrollAnimate>

          {/* Grid */}
          <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((img, idx) => (
              <ScrollAnimate key={img.src} delay={idx * 50}>
                <button
                  onClick={() => openLightbox(idx)}
                  className="group relative overflow-hidden rounded-xl aspect-square w-full"
                  aria-label={`View ${img.alt}`}
                >
                  <img
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-center justify-center">
                    <span className="text-background opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                      View
                    </span>
                  </div>
                </button>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 backdrop-blur-sm p-4"
          onClick={closeLightbox}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-background hover:text-background/80 hover:bg-transparent z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-background hover:text-background/80 hover:bg-transparent z-10"
            onClick={(e) => { e.stopPropagation(); prevImage() }}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <img
            src={filtered[lightbox].src || "/placeholder.svg"}
            alt={filtered[lightbox].alt}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-background hover:text-background/80 hover:bg-transparent z-10"
            onClick={(e) => { e.stopPropagation(); nextImage() }}
            aria-label="Next image"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          <p className="absolute bottom-6 text-center text-background text-sm">
            {filtered[lightbox].alt}
          </p>
        </div>
      )}
    </>
  )
}

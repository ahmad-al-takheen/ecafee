"use client"

import { useState } from "react"
import { Play, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimate } from "@/components/scroll-animate"

export function VideoSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <section className="py-24 bg-muted/50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollAnimate>
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
                Experience Our Space
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Take a virtual tour of the café where code and coffee come together
              </p>
            </div>
          </ScrollAnimate>

          <ScrollAnimate delay={150}>
            <div className="mt-12 relative group cursor-pointer" onClick={() => setIsOpen(true)}>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/video-thumbnail.jpg"
                  alt="Video tour of Caffe Syntax"
                  className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 rounded-2xl transition-colors group-hover:bg-foreground/30">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110 shadow-2xl">
                  <Play className="h-8 w-8 ml-1" />
                </div>
              </div>
            </div>
          </ScrollAnimate>

          <ScrollAnimate delay={250}>
            <p className="mt-6 text-center text-muted-foreground">
              A day in the life at our tech café — from morning espressos to late-night debugging sessions.
            </p>
          </ScrollAnimate>
        </div>
      </section>

      {/* Video Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/80 backdrop-blur-sm p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-background hover:text-background/80 hover:bg-transparent"
              onClick={() => setIsOpen(false)}
              aria-label="Close video"
            >
              <X className="h-6 w-6" />
            </Button>
            <div className="aspect-video rounded-xl overflow-hidden bg-card">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Caffe Syntax Tour"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

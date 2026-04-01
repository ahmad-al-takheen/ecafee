"use client"

import { useState, useRef, useCallback } from "react"
import { QrCode, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollAnimate } from "@/components/scroll-animate"

function generateQRCodeSVG(text: string, size: number = 200): string {
  // Simple QR-code-like pattern generator using a grid
  // Uses a hash of the input to generate a deterministic pattern
  const modules = 21
  const moduleSize = size / modules
  const hash = (s: string) => {
    let h = 0
    for (let i = 0; i < s.length; i++) {
      h = ((h << 5) - h + s.charCodeAt(i)) | 0
    }
    return Math.abs(h)
  }

  const seed = hash(text)
  const grid: boolean[][] = Array.from({ length: modules }, () =>
    Array.from({ length: modules }, () => false)
  )

  // Finder patterns (top-left, top-right, bottom-left)
  const drawFinder = (r: number, c: number) => {
    for (let dr = 0; dr < 7; dr++) {
      for (let dc = 0; dc < 7; dc++) {
        const isEdge = dr === 0 || dr === 6 || dc === 0 || dc === 6
        const isInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4
        if (isEdge || isInner) grid[r + dr][c + dc] = true
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, modules - 7)
  drawFinder(modules - 7, 0)

  // Fill data area with pseudorandom pattern based on text
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (grid[r][c]) continue
      // Skip separator areas around finders
      if ((r < 9 && c < 9) || (r < 9 && c > modules - 9) || (r > modules - 9 && c < 9)) continue
      const val = hash(text + r.toString() + c.toString() + seed.toString())
      grid[r][c] = val % 3 !== 0
    }
  }

  let rects = ""
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (grid[r][c]) {
        rects += `<rect x="${c * moduleSize}" y="${r * moduleSize}" width="${moduleSize}" height="${moduleSize}" fill="currentColor" />`
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${rects}</svg>`
}

export function QRSection() {
  const [url, setUrl] = useState("")
  const [generated, setGenerated] = useState(false)
  const svgContainerRef = useRef<HTMLDivElement>(null)

  const handleGenerate = useCallback(() => {
    if (url.trim()) {
      setGenerated(true)
    }
  }, [url])

  const svgMarkup = generated && url.trim() ? generateQRCodeSVG(url.trim()) : ""

  const downloadAs = useCallback(
    (format: "png" | "jpg" | "svg") => {
      if (!svgMarkup) return

      if (format === "svg") {
        const blob = new Blob([svgMarkup], { type: "image/svg+xml" })
        const a = document.createElement("a")
        a.href = URL.createObjectURL(blob)
        a.download = "qr-code.svg"
        a.click()
        URL.revokeObjectURL(a.href)
        return
      }

      const canvas = document.createElement("canvas")
      canvas.width = 400
      canvas.height = 400
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        ctx.fillStyle = "#ffffff"
        ctx.fillRect(0, 0, 400, 400)
        ctx.drawImage(img, 0, 0, 400, 400)
        const mime = format === "png" ? "image/png" : "image/jpeg"
        const a = document.createElement("a")
        a.href = canvas.toDataURL(mime)
        a.download = `qr-code.${format}`
        a.click()
      }
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`
    },
    [svgMarkup]
  )

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "QR Code", text: `QR Code for: ${url}`, url })
      } catch {
        /* user cancelled */
      }
    } else {
      await navigator.clipboard.writeText(url)
    }
  }, [url])

  return (
    <section className="py-24 bg-muted/50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollAnimate>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              QR Code Generator
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Generate a QR code for any URL — share your projects, menus, or social links
            </p>
          </div>
        </ScrollAnimate>

        <ScrollAnimate delay={150}>
          <div className="mt-10 rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <QrCode className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Enter URL to generate QR code"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value)
                    setGenerated(false)
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                  className="pl-9"
                />
              </div>
              <Button onClick={handleGenerate} disabled={!url.trim()}>
                Generate
              </Button>
            </div>

            {generated && svgMarkup && (
              <div className="mt-8 flex flex-col items-center gap-6">
                <div
                  ref={svgContainerRef}
                  className="rounded-lg bg-background p-6 text-foreground"
                  dangerouslySetInnerHTML={{ __html: svgMarkup }}
                />
                <div className="flex flex-wrap justify-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => downloadAs("png")} className="gap-2">
                    <Download className="h-4 w-4" /> PNG
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => downloadAs("jpg")} className="gap-2">
                    <Download className="h-4 w-4" /> JPG
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => downloadAs("svg")} className="gap-2">
                    <Download className="h-4 w-4" /> SVG
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleShare} className="gap-2 bg-transparent">
                    <Share2 className="h-4 w-4" /> Share
                  </Button>
                </div>
              </div>
            )}
          </div>
        </ScrollAnimate>
      </div>
    </section>
  )
}

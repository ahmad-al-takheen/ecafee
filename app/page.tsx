"use client"

import { CartProvider } from "@/components/cart-provider"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { MenuSection } from "@/components/menu-section"
import { CartDrawer } from "@/components/cart-drawer"
import { QRSection } from "@/components/qr-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { EventsSection } from "@/components/events-section"
import { PricingSection } from "@/components/pricing-section"
import { VideoSection } from "@/components/video-section"
import { GallerySection } from "@/components/gallery-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/back-to-top"

export default function Page() {
  return (
    <CartProvider>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <QRSection />
        <TestimonialsSection />
        <EventsSection />
        <PricingSection />
        <VideoSection />
        <GallerySection />
        <ContactSection />
      </main>
      <SiteFooter />
      <CartDrawer />
      <BackToTop />
    </CartProvider>
  )
}

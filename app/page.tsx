"use client"

import { useEffect, useRef } from "react"
import Navbar from "@/components/navbar"
import VideoHero from "@/components/video-hero"
import Models from "@/components/models"
import FindYourBMW from "@/components/find-your-bmw"
import FullscreenFrame from "@/components/fullscreen-frame"
import AudioSection from "@/components/audio-section"
import Footer from "@/components/footer"

export default function Home() {
  const lenisRef = useRef<any>(null)

  useEffect(() => {
    const initLenis = async () => {
      const Lenis = (await import("lenis")).default

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: "vertical",
        gestureDirection: "vertical",
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      })

      lenisRef.current = lenis

      const raf = (time: number) => {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }

      requestAnimationFrame(raf)
    }

    initLenis()

    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy()
      }
    }
  }, [])

  return (
    <main className="bg-black overflow-x-hidden">
      <Navbar />
      <VideoHero />
      <Models />
      <FindYourBMW />
      <FullscreenFrame />
      <AudioSection />
      <Footer />
    </main>
  )
}

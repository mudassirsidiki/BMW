"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const scrollProgress = Math.max(0, 1 - rect.top / window.innerHeight)

      if (textRef.current) {
        textRef.current.style.opacity = Math.max(0, 1 - scrollProgress * 1.2).toString()
        textRef.current.style.transform = `translateY(${scrollProgress * 40}px)`
      }

      if (imageRef.current) {
        imageRef.current.style.transform = `scale(${1 + scrollProgress * 0.1})`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-black to-black" />

      <div
        ref={imageRef}
        className="absolute inset-0 flex items-center justify-center transition-transform duration-100"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src="/images/bmw-hero-car.jpg"
            alt="BMW Hero Car"
            width={800}
            height={600}
            className="object-contain drop-shadow-2xl"
            priority
          />
          {/* Neon glow effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-black/50" />
        </div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 z-10">
        <div ref={textRef} className="text-center space-y-8 max-w-5xl">
          <div className="space-y-4">
            <h1 className="text-7xl md:text-8xl font-black text-white text-balance leading-tight tracking-tighter">
              Welcome to the
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 animate-pulse">
                BMW Experience
              </span>
            </h1>
          </div>
          <p className="text-lg md:text-xl text-gray-300 text-balance font-light tracking-wide">
            The Ultimate Driving Machine Awaits You
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <button className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105">
              Explore Models
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-black transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-gray-400 uppercase tracking-widest">Scroll</p>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

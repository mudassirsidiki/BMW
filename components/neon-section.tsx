"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function NeonSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !titleRef.current || !imageRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const scrollProgress = Math.max(0, 1 - rect.top / window.innerHeight)

      titleRef.current.style.opacity = Math.min(1, scrollProgress + 0.2).toString()
      titleRef.current.style.transform = `scale(${0.95 + scrollProgress * 0.05}) translateY(${Math.max(0, (1 - scrollProgress) * 40)}px)`

      imageRef.current.style.transform = `scale(${1 + scrollProgress * 0.1}) rotate(${scrollProgress * 5}deg)`
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative py-40 px-4 bg-gradient-to-b from-black via-purple-950/10 to-black overflow-hidden border-t border-gray-800/50"
    >
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto text-center space-y-16">
        <div ref={titleRef} className="space-y-6">
          <p className="text-blue-400 font-bold text-sm tracking-widest">BMW PRESENTS</p>
          <h2 className="text-7xl md:text-8xl font-black text-white leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-pulse">
              Hypnopolis
            </span>
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto font-light leading-relaxed">
            A thrilling audio experience exploring the intersection of technology, design, and human connection. Immerse
            yourself in the future of automotive culture.
          </p>
        </div>

        <div
          ref={imageRef}
          className="relative w-full max-w-2xl mx-auto h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-purple-500/40 transition-transform duration-100"
        >
          <div className="w-full h-full bg-black flex items-center justify-center relative">
            <Image
              src="/images/bmw-hypnopolis.jpg"
              alt="Hypnopolis Neon Art"
              width={600}
              height={400}
              className="object-contain drop-shadow-2xl"
            />
            {/* Intense neon glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/30 via-pink-500/20 to-blue-500/20 mix-blend-screen" />
          </div>
        </div>

        <button className="px-10 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
          Explore Experience
        </button>
      </div>
    </section>
  )
}

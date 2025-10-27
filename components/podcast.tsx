"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function Podcast() {
  const containerRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !bgRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const scrollProgress = Math.max(0, 1 - rect.top / window.innerHeight)

      bgRef.current.style.transform = `translateY(${scrollProgress * 80}px) scale(${1 + scrollProgress * 0.1})`
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={containerRef} className="relative py-32 px-4 bg-black overflow-hidden border-t border-gray-800/50">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-blue-400 font-bold text-sm mb-3 tracking-widest">AUDIO SERIES</p>
              <h2 className="text-6xl md:text-7xl font-black text-white leading-tight">
                The BMW
                <br />
                <span className="neon-glow text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">
                  Podcast
                </span>
              </h2>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Changing Lanes - Stories from the road, insights from legendary drivers, and the future of automotive
              excellence. Join us for conversations that matter.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition-all duration-300 hover:scale-105">
                Listen Now
              </button>
              <button className="px-8 py-3 border-2 border-blue-500 text-blue-400 font-bold rounded-lg hover:bg-blue-500/10 transition-all">
                Subscribe
              </button>
            </div>
          </div>

          <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-gray-800 group">
            <div className="w-full h-full bg-black flex items-center justify-center relative">
              <Image
                src="/images/bmw-podcast-cover.jpg"
                alt="BMW Podcast Cover"
                width={500}
                height={500}
                className="object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-2xl"
              />
              {/* Neon glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}

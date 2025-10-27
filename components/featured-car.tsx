"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function FeaturedCar() {
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current || !contentRef.current) return

      const rect = imageRef.current.getBoundingClientRect()
      const scrollProgress = Math.max(0, 1 - rect.top / window.innerHeight)

      imageRef.current.style.transform = `scale(${1 + scrollProgress * 0.15}) rotateY(${scrollProgress * 3}deg) rotateX(${scrollProgress * 2}deg)`

      contentRef.current.style.opacity = Math.min(1, scrollProgress + 0.2).toString()
      contentRef.current.style.transform = `translateY(${Math.max(0, (1 - scrollProgress) * 30)}px)`
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="py-32 px-4 bg-black border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            ref={imageRef}
            className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-gray-800"
            style={{ perspective: "1200px" }}
          >
            <div className="w-full h-full bg-black flex items-center justify-center relative">
              <Image
                src="/images/bmw-m8-competition.jpg"
                alt="BMW M8 Competition"
                width={600}
                height={500}
                className="object-contain drop-shadow-2xl"
              />
              {/* Neon glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 via-transparent to-transparent" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-8">
            <div>
              <p className="text-blue-400 font-bold text-sm mb-3 tracking-widest">FEATURED VEHICLE</p>
              <h2 className="text-6xl md:text-7xl font-black text-white leading-tight">
                BMW M8
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
                  Competition
                </span>
              </h2>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Experience the pinnacle of BMW performance. The M8 Competition Coupe combines breathtaking power with
              refined luxury, delivering an unforgettable driving experience on every road.
            </p>

            <div className="grid grid-cols-2 gap-6 py-8">
              <div className="border-l-2 border-blue-400 pl-4">
                <p className="text-gray-500 text-sm font-light">0-60 MPH</p>
                <p className="text-3xl font-black text-white">3.2s</p>
              </div>
              <div className="border-l-2 border-blue-400 pl-4">
                <p className="text-gray-500 text-sm font-light">Top Speed</p>
                <p className="text-3xl font-black text-white">190 mph</p>
              </div>
              <div className="border-l-2 border-blue-400 pl-4">
                <p className="text-gray-500 text-sm font-light">Engine</p>
                <p className="text-3xl font-black text-white">4.4L Twin</p>
              </div>
              <div className="border-l-2 border-blue-400 pl-4">
                <p className="text-gray-500 text-sm font-light">Power</p>
                <p className="text-3xl font-black text-white">625 HP</p>
              </div>
            </div>

            <button className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105">
              Configure Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

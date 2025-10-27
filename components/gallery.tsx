"use client"

import { useEffect, useRef } from "react"

const galleryImages = [
  { title: "Desert Landscape", query: "BMW car desert landscape luxury" },
  { title: "Night City", query: "BMW car night city lights neon" },
  { title: "Mountain Road", query: "BMW car mountain road scenic" },
  { title: "Sunset Golden Hour", query: "BMW car sunset golden hour" },
  { title: "Rain Wet Road", query: "BMW car rain wet road" },
  { title: "Snow Winter", query: "BMW car snow winter landscape" },
]

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return

      const images = containerRef.current.querySelectorAll(".gallery-image")
      images.forEach((img) => {
        const rect = img.getBoundingClientRect()
        const scrollProgress = Math.max(0, 1 - rect.top / window.innerHeight)

        if (img instanceof HTMLElement) {
          img.style.opacity = Math.min(1, scrollProgress + 0.2).toString()
          img.style.transform = `scale(${0.9 + scrollProgress * 0.1}) translateY(${Math.max(0, (1 - scrollProgress) * 30)}px)`
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={containerRef} className="py-32 px-4 bg-black border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-4 tracking-tight">
            BMW in Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Country</span>
          </h2>
          <p className="text-gray-400 text-lg font-light">Experience BMW across the globe</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="gallery-image relative h-72 rounded-xl overflow-hidden group cursor-pointer bg-gradient-to-br from-gray-900 to-black border border-gray-800"
            >
              <div
                className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                style={{
                  backgroundImage: `url(/placeholder.svg?height=400&width=400&query=${image.query})`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-bold text-lg">{image.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

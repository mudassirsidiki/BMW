"use client"

import { useState, useRef, useEffect } from "react"

export default function BMWSeries() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const series = [
    {
      title: "BMW i Vision",
      category: "Electric Innovation",
      thumbnail: "/images/ALL_BMW_MODELS/PIC_1.jpg",
      type: "Documentary Series"
    },
    {
      title: "The Art of Engineering",
      category: "Manufacturing",
      thumbnail: "/images/ALL_BMW_MODELS/PIC_2.jpg",
      type: "Behind the Scenes"
    },
    {
      title: "Race to Innovation",
      category: "Performance",
      thumbnail: "/images/ALL_BMW_MODELS/PIC_3.jpg",
      type: "Series"
    },
    {
      title: "BMW Design Philosophy",
      category: "Design",
      thumbnail: "/images/ALL_BMW_MODELS/PIC_4.png",
      type: "Masterclass"
    }
  ]

  const originals = [
    {
      title: "The Future of Mobility",
      category: "Original Series",
      thumbnail: "/images/FINR_UR_BMW/PIC_1_F.png",
      type: "BMW Original"
    },
    {
      title: "Sustainable Luxury",
      category: "Original Series",
      thumbnail: "/images/FINR_UR_BMW/PIC_2_F.png",
      type: "BMW Original"
    },
    {
      title: "The Ultimate Machine",
      category: "Original Series",
      thumbnail: "/images/FINR_UR_BMW/PIC_3_F.png",
      type: "BMW Original"
    },
    {
      title: "Electric Dreams",
      category: "Original Series",
      thumbnail: "/images/FINR_UR_BMW/PIC_4_F.png",
      type: "BMW Original"
    }
  ]

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-gradient-to-b from-black via-blue-950/10 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 px-8 md:px-12 lg:px-16 py-16 space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white">
            BMW <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Stories</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl font-light max-w-2xl">
            Explore exclusive content, documentaries, and series that showcase the world of BMW
          </p>
        </div>

        {/* BMW Originals Row */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-white">BMW Originals</h3>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {originals.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 md:w-80 group cursor-pointer"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-gray-800">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      hoveredCard === index ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <p className="text-xs text-blue-400 font-bold tracking-widest mb-1">{item.category}</p>
                    <p className="text-white font-bold text-lg">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Documentaries Row */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-white">Documentaries</h3>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {series.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 md:w-80 group cursor-pointer"
                onMouseEnter={() => setHoveredCard(index + 10)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-gray-800">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      hoveredCard === index + 10 ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <p className="text-xs text-purple-400 font-bold tracking-widest mb-1">{item.category}</p>
                    <p className="text-white font-bold text-lg">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Now Row */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-white">Trending Now</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...originals, ...series].slice(0, 8).map((item, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredCard(index + 20)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-gray-800">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      hoveredCard === index + 20 ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}


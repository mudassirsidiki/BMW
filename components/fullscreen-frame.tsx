"use client"

import Image from "next/image"

export default function FullscreenFrame() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src="/images/PODCAST/FRAME.jpg"
          alt="BMW Podcast"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient overlay for better visual effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
        
        {/* Text Overlay - Top Left */}
        <div className="absolute top-0 left-0 p-6 md:p-8 xl:p-10 2xl:p-12 z-10">
          <div className="text-[12vw] md:text-[11vw] xl:text-[10vw] 2xl:text-[9vw] leading-none uppercase whitespace-nowrap" style={{ fontFamily: 'var(--font-anton)' }}>
            <span className="inline-block text-white mr-3">
              THE
            </span>
            <span className="inline-block text-white mr-3">
              BMW
            </span>
            <span className="inline-block text-white">
              PODCAST
            </span>
          </div>
          <p className="text-gray-300 text-sm md:text-base xl:text-lg 2xl:text-xl font-light mt-6 md:mt-8 max-w-3xl leading-relaxed ml-4 md:ml-6">
            Changing Lanes is the official podcast from BMW. In these audio series, we take you with us on new journeys through the BMW universe. Find out more about sustainability, innovation, technology, mobility and the latest trends. You can find and subscribe to Changing Lanes on all major podcast platforms, so tune in!
          </p>
        </div>
        
        {/* Text Overlay - Right Side Vertical */}
        <div className="absolute top-0 right-0 p-6 md:p-8 xl:p-10 2xl:p-12 z-10 flex items-center h-full">
          <div className="text-[12vw] md:text-[11vw] xl:text-[10vw] 2xl:text-[9vw] leading-none uppercase outline-text-white" style={{ fontFamily: 'var(--font-anton)', writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            CHANGING LANES
          </div>
        </div>
      </div>
    </section>
  )
}


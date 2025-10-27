"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function VideoHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const slidesRef = useRef<HTMLDivElement>(null)
  const locomotiveRef = useRef<any>(null)

  useEffect(() => {
    // Add vertical rectangle expand animation
    const addInitialAnimation = () => {
      // Wait for DOM to be ready
      setTimeout(() => {
        const firstVideo = document.querySelector('.first-video')
        const videoText = document.querySelector('.first-video .text-center')
        
        if (firstVideo) {
          console.log('Vertical rectangle expand animation starting...') // Debug log
          
          // Set initial state - clip-path effect (like the example)
          gsap.set(firstVideo, {
            clipPath: "inset(0% 50% 0% 50%)",  // Start with center line
            opacity: 0,
            transform: "translate(0px, 0px)"   // Clean transform
          })
          
          // Set text initial state
          if (videoText) {
            gsap.set(videoText, {
              opacity: 0,
              scale: 0.8
            })
          }
          
          // First: Fade in with clip-path reveal (like the example)
          gsap.to(firstVideo, {
            opacity: 1,
            duration: 0.8,
            ease: "power1.out",
            delay: 0.1
          })
          
          // Second: Clip-path expand from center (like the example)
          gsap.to(firstVideo, {
            clipPath: "inset(0% 0% 0% 0%)",  // Expand to full frame
            duration: 2.0,
            ease: "power1.out",
            delay: 0.5
          })
          
          // Third: Text fade in (buttery smooth)
          if (videoText) {
            gsap.to(videoText, {
              opacity: 1,
              scale: 1,
              duration: 1.5,
              ease: "power1.out",
              delay: 1.8
            })
          }
        } else {
          console.log('First video not found') // Debug log
        }
      }, 100)
    }

    // Run animation immediately
    addInitialAnimation()

    const initLocomotiveScroll = async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default
      
      locomotiveRef.current = new LocomotiveScroll({
        el: containerRef.current,
        smooth: false, // Disabled smooth scroll to prevent shake
        multiplier: 1,
        class: "is-revealed",
        scrollbarContainer: false,
        lerp: 0.1,
        smartphone: {
          smooth: false
        },
        tablet: {
          smooth: false
        }
      })

      // Update ScrollTrigger when Locomotive Scroll updates
      locomotiveRef.current.on("scroll", ScrollTrigger.update)

      // Set up GSAP ScrollTrigger
      ScrollTrigger.scrollerProxy(containerRef.current, {
        scrollTop(value) {
          return arguments.length 
            ? locomotiveRef.current.scrollTo(value, { duration: 0, disableLerp: true })
            : locomotiveRef.current.scroll.instance.scroll.y
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight
          }
        },
        pinType: containerRef.current?.style.transform ? "transform" : "fixed"
      })

      // Create horizontal scroll animation
      const slides = slidesRef.current?.children
      if (slides) {
        gsap.to(slidesRef.current, {
          xPercent: -300, // Move 3 slides to the left (4th slide becomes visible)
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            scroller: containerRef.current,
            pin: true,
            scrub: 0, // No lag for instant response
            start: "top top",
            end: "+=300%", // 3 times the viewport height to show 4th slide completely
            invalidateOnRefresh: true,
            anticipatePin: 1, // Better pin handling
            pinSpacing: false // No spacing issues
          }
        })
      }

      // Refresh ScrollTrigger after Locomotive Scroll is ready
      locomotiveRef.current.on("ready", () => {
        ScrollTrigger.refresh()
      })
    }

    initLocomotiveScroll()

    return () => {
      if (locomotiveRef.current) {
        locomotiveRef.current.destroy()
      }
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const videos = [
    { src: "VIDEO_3.mp4", title: "BMW Concept Skytop", subtitle: "The fusion of tradition and modernity" },
    { src: "VIDEO_2.mp4", title: "BMW Digital Journey", subtitle: "E-ink Technology Innovation" },
    { src: "VIDEO_4.mp4", title: "Art meets innovation", subtitle: "The BMW i5 Flow NOSTOKANA" },
    { src: "VIDEO_5.mp4", title: "The future of luxury", subtitle: "Digital art meets mobility" }
  ]

  return (
    <section className="first home" data-scroll-section>
      <div className="D-home w-full">
        <div ref={containerRef} className="cont h-[400vh] relative" data-scroll-container>
          {/* Sticky container for horizontal scrolling */}
          <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
            {/* Horizontal sliding frames container */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Horizontal sliding frames */}
              <div 
                ref={slidesRef}
                className="flex h-full items-center"
                style={{ width: `${videos.length * 100}%` }}
              >
                {videos.map((video, index) => (
                  <div key={index} className="relative flex-shrink-0 w-full h-full flex items-center justify-center">
                    {/* Each video gets its own separate frame */}
                    <div className={`video-frame w-[90%] h-[85vh] border border-gray-700/30 rounded-[2rem] overflow-hidden relative ${index === 0 ? 'first-video' : ''}`}>
                      <video 
                        className="video w-full h-full object-cover" 
                        muted 
                        autoPlay 
                        loop 
                        playsInline
                      >
                        <source src={`/videos/${video.src}`} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      
                      {/* Centered content overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center w-full px-8">
                          <div className="text-white overflow-hidden leading-4 tracking-wide mb-6">
                            <h1 className="text-2xl 2xl:text-4xl xl:text-4xl md:text-4xl font-bold">
                              {video.title}
                            </h1>
                          </div>
                          <div className="text-white overflow-hidden leading-4 tracking-wider">
                            <h1 className="text-3xl 2xl:text-6xl xl:text-6xl md:text-6xl font-black">
                              {video.subtitle}
                            </h1>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

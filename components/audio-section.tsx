"use client"

import { useState, useEffect, useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-coverflow"
import "swiper/css/navigation"
import "swiper/css/pagination"

export default function AudioSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [currentPodcastIndex, setCurrentPodcastIndex] = useState(3) // Start at center slide (7 slides, center is index 3)
  const audioRef = useRef<HTMLAudioElement>(null)
  const progressRef = useRef<HTMLInputElement>(null)
  const swiperRef = useRef<any>(null)

  const podcasts = [
    {
      cover: "/images/PODCAST/PD_1.jpg",
      audio: "https://www.bmw.com/content/dam/bmw/marketBMWCOM/bmw_com/categories/digital-journey/fat-Alexandra-Renner/fat-ar.mp3",
      title: "Fat Alexandra Renner",
      subtitle: "Exclusive BMW insights"
    },
    {
      cover: "/images/PODCAST/PD_2.jpg",
      audio: "https://www.bmw.com/video/is/content/BMW/bmwcom/bmw_com/category/podcast/changing-lanes/dee-teaser-long.mp3",
      title: "Dee Teaser",
      subtitle: "Exclusive BMW insights"
    },
    {
      cover: "/images/PODCAST/PD_3.jpg",
      audio: "https://www.bmw.com/video/is/content/BMW/bmwcom/bmw_com/category/innovation/hypnopolis2-podcast/211129_Hypnopoli2_Trailer_Master_long.mp3",
      title: "CHANGING LINES",
      subtitle: "Exclusive BMW insights"
    },
    {
      cover: "/images/PODCAST/PD_4.jpg",
      audio: "https://www.bmw.com/video/is/content/BMW/bmwcom/bmw_com/category/innovation/hypnopolis-podcast/bmw-podcast-hypnopolis-01-podcast-00.mp3",
      title: "Hypnopolis",
      subtitle: "Exclusive BMW insights"
    },
    {
      cover: "/images/PODCAST/PD_5.jpg",
      audio: "https://www.bmw.com/video/is/content/BMW/bmwcom/bmw_com/category/podcast/changing-lanes/greenest-car-teaser-v3.mp3",
      title: "Greenest Car",
      subtitle: "Exclusive BMW insights"
    },
    {
      cover: "/images/PODCAST/PD_6.jpg",
      audio: "https://www.bmw.com/video/is/content/BMW/bmwcom/bmw_com/category/podcast/changing-lanes/000_fwd.mp3",
      title: "Forwardism",
      subtitle: "Exclusive BMW insights"
    },
    {
      cover: "/images/PODCAST/PD_7.jpg",
      audio: "https://www.bmw.com/video/is/content/BMW/bmwcom/bmw_com/category/podcast/changing-lanes/000_fwd.mp3",
      title: "Forwardism 2",
      subtitle: "Exclusive BMW insights"
    }
  ]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const setAudioData = () => {
      setDuration(audio.duration)
      if (progressRef.current) {
        progressRef.current.max = audio.duration.toString()
      }
    }

    const setAudioTime = () => {
      setCurrentTime(audio.currentTime)
      if (progressRef.current) {
        progressRef.current.value = audio.currentTime.toString()
      }
    }

    audio.addEventListener('loadeddata', setAudioData)
    audio.addEventListener('timeupdate', setAudioTime)

    return () => {
      audio.removeEventListener('loadeddata', setAudioData)
      audio.removeEventListener('timeupdate', setAudioTime)
    }
  }, [currentPodcastIndex])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = parseFloat(e.target.value)
    setCurrentTime(parseFloat(e.target.value))
  }

  const handleSlideChange = (swiper: any) => {
    setCurrentPodcastIndex(swiper.activeIndex)
    if (audioRef.current) {
      audioRef.current.load()
      setIsPlaying(false)
    }
  }

  const goToPrevious = () => {
    if (currentPodcastIndex > 0 && swiperRef.current) {
      swiperRef.current.slidePrev()
    }
  }

  const goToNext = () => {
    if (currentPodcastIndex < podcasts.length - 1 && swiperRef.current) {
      swiperRef.current.slideNext()
    }
  }

  return (
    <section className="sixth w-full h-[70vh] flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-black via-blue-950/20 to-black">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Swiper Coverflow */}
      <div className="album-cover w-[90%] relative z-10">
        <Swiper
          onSwiper={(swiper) => { swiperRef.current = swiper }}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          initialSlide={3}
          coverflowEffect={{
            rotate: 60,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
          }}
          modules={[EffectCoverflow]}
          className="w-full px-[40px] py-[100px]"
          onSlideChange={handleSlideChange}
        >
          {podcasts.map((podcast, index) => (
            <SwiperSlide key={index} className="aspect-square max-w-[200px] rounded-[10px]">
              <img
                src={podcast.cover}
                alt={podcast.title}
                className="w-full h-full rounded-lg origin-center pointer-events-none select-none"
              />
              <div className="overlay">
                <a href={podcast.audio} target="_blank" rel="noopener noreferrer"></a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Audio Player */}
      <div className="music-player mt-10 flex flex-col justify-center items-center text-white w-[380px] p-[30px] rounded-[20px] relative z-10">
        <h1 className="text-[1.5rem] font-[600] leading-[1.6]">{podcasts[currentPodcastIndex].title}</h1>
        <p className="text-[1rem] font-[400] opacity-[0.6]">{podcasts[currentPodcastIndex].subtitle}</p>
        
        <audio
          ref={audioRef}
          id="song"
          src={podcasts[currentPodcastIndex].audio}
        >
          <source src={podcasts[currentPodcastIndex].audio} type="audio/mpeg" />
        </audio>

        <input
          type="range"
          value={currentTime}
          onChange={handleProgressChange}
          max={duration}
          id="progress"
          className="w-full mt-4 cursor-pointer"
        />

        <div className="controls flex items-center justify-center gap-6 mt-6">
          <button
            className="backward p-3 text-white text-xl hover:scale-110 transition-transform disabled:opacity-50"
            onClick={goToPrevious}
            disabled={currentPodcastIndex === 0}
          >
            ⏮
          </button>
          <button
            className="play-pause-btn p-4 w-14 h-14 bg-white text-black rounded-full hover:scale-110 transition-transform flex items-center justify-center"
            onClick={togglePlay}
          >
            <span className="text-black text-lg">{isPlaying ? '⏸' : '▶'}</span>
          </button>
          <button
            className="forward p-3 text-white text-xl hover:scale-110 transition-transform disabled:opacity-50"
            onClick={goToNext}
            disabled={currentPodcastIndex === podcasts.length - 1}
          >
            ⏭
          </button>
        </div>
      </div>
    </section>
  )
}


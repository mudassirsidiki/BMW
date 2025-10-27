"use client"

export default function Models() {

  return (
    <section className="relative w-full h-[70vh] bg-black overflow-hidden">
      <div className="grid grid-cols-2 grid-rows-2 h-full w-full">
        
        {/* Quadrant 2 - Top Left (50% x 50%) */}
        <div className="flex flex-col justify-center items-start p-6 md:p-8 xl:p-10">
          <h4 className="text-white text-base md:text-lg xl:text-xl 2xl:text-2xl font-light mb-2 md:mb-4 pl-4 md:pl-6">
            Learn everything about BMW here
          </h4>
          <div className="text-[19vw] md:text-[17vw] xl:text-[15vw] 2xl:text-[13vw] leading-none uppercase whitespace-nowrap" style={{ fontFamily: 'var(--font-anton)' }}>
            <span className="inline-block outline-text-white mr-6 cursor-pointer hover:fill-white transition-all">
              ALL
            </span>
            <span className="inline-block outline-text-white cursor-pointer hover:fill-white transition-all">
              BMW
            </span>
          </div>
        </div>

        {/* Quadrant 1 - Top Right (50% x 50%) */}
        <div className="w-full h-full flex items-center justify-center gap-4 md:gap-6 p-4">
          <div className="w-[45%] h-[80%] flex-shrink-0">
            <img 
              className="w-full h-full rounded-3xl object-cover" 
              src="/images/ALL_BMW_MODELS/PIC_1.jpg" 
              alt="BMW Model 1"
            />
          </div>
          <div className="w-[45%] h-[80%] flex-shrink-0">
            <img 
              className="w-full h-full rounded-3xl object-cover" 
              src="/images/ALL_BMW_MODELS/PIC_2.jpg" 
              alt="BMW Model 2"
            />
          </div>
        </div>

        {/* Quadrant 3 - Bottom Left - Car Images (50% x 50%) */}
        <div className="w-full h-full flex items-center justify-center gap-4 md:gap-6 p-4">
          <div className="w-[45%] h-[80%] flex-shrink-0">
            <img 
              className="w-full h-full rounded-3xl object-cover" 
              src="/images/ALL_BMW_MODELS/PIC_3.jpg" 
              alt="BMW Model 3"
            />
          </div>
          <div className="w-[45%] h-[80%] flex-shrink-0">
            <img 
              className="w-full h-full rounded-3xl object-cover" 
              src="/images/ALL_BMW_MODELS/PIC_4.png" 
              alt="BMW Model 4"
            />
          </div>
        </div>

        {/* Quadrant 4 - Bottom Right (50% x 50%) */}
        <div className="flex items-end justify-end p-6 md:p-8 xl:p-10">
          <div className="text-[19vw] md:text-[17vw] xl:text-[15vw] 2xl:text-[13vw] font-black uppercase leading-none whitespace-nowrap outline-text-white cursor-pointer hover:fill-white transition-all" style={{ fontFamily: 'var(--font-anton)' }}>
            MODELS
          </div>
        </div>

      </div>
    </section>
  )
}
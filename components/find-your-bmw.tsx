"use client"

import { useState, useEffect } from "react"

interface Car {
  id: number
  name: string
  type: string
  image: string
  engine: string
  price: string
  detailsImage: string
  engineIcon: string
}

export default function FindYourBMW() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)
  const [filterModel, setFilterModel] = useState("all")
  const [filterBody, setFilterBody] = useState("all")

  const cars: Car[] = [
    {
      id: 1,
      name: "THE FIRST FULLY-ELECTRIC BMW iX1",
      type: "Full-Electric",
      image: "/images/FINR_UR_BMW/PIC_1_S.png",
      engine: "Full-Electric",
      price: "₹ 6,690,000",
      detailsImage: "/images/FINR_UR_BMW/PIC_1_F.png",
      engineIcon: "/images/FINR_UR_BMW/EV.png"
    },
    {
      id: 2,
      name: "THE NEW ALL-ELECTRIC BMW iX xDRIVE50",
      type: "Full-Electric",
      image: "/images/FINR_UR_BMW/PIC_2_S.png",
      engine: "Full-Electric",
      price: "₹ 12,500,000",
      detailsImage: "/images/FINR_UR_BMW/PIC_2_F.png",
      engineIcon: "/images/FINR_UR_BMW/EV.png"
    },
    {
      id: 3,
      name: "THE FULLY ELECTRIC BMW i4",
      type: "Full-Electric",
      image: "/images/FINR_UR_BMW/PIC_3_S.png",
      engine: "Full-Electric",
      price: "₹ 7,500,000",
      detailsImage: "/images/FINR_UR_BMW/PIC_3_F.png",
      engineIcon: "/images/FINR_UR_BMW/EV.png"
    },
    {
      id: 4,
      name: "THE FULLY ELECTRIC BMW i7",
      type: "Full-Electric",
      image: "/images/FINR_UR_BMW/PIC_4_S.png",
      engine: "Full-Electric",
      price: "₹ 18,900,000",
      detailsImage: "/images/FINR_UR_BMW/PIC_4_F.png",
      engineIcon: "/images/FINR_UR_BMW/EV.png"
    },
    {
      id: 5,
      name: "THE FIRST-EVER BMW i7 M70 xDRIVE",
      type: "Full-Electric",
      image: "/images/FINR_UR_BMW/PIC_5_S.png",
      engine: "Full-Electric",
      price: "₹ 24,500,000",
      detailsImage: "/images/FINR_UR_BMW/PIC_5_F.png",
      engineIcon: "/images/FINR_UR_BMW/EV.png"
    },
    {
      id: 6,
      name: "THE FIRST-EVER BMW i5 M60 xDRIVE",
      type: "Full-Electric",
      image: "/images/FINR_UR_BMW/PIC_6_S.png",
      engine: "Full-Electric",
      price: "₹ 8,500,000",
      detailsImage: "/images/FINR_UR_BMW/PIC_6_F.png",
      engineIcon: "/images/FINR_UR_BMW/EV.png"
    },
    {
      id: 7,
      name: "THE BMW X1",
      type: "Petrol • Diesel",
      image: "/images/FINR_UR_BMW/PIC_7_S.png",
      engine: "Petrol • Diesel",
      price: "₹ 4,200,000",
      detailsImage: "/images/FINR_UR_BMW/PIC_7_F.png",
      engineIcon: "/images/FINR_UR_BMW/Fuel.png"
    }
  ]

  useEffect(() => {
    if (cars.length > 0) {
      setSelectedCar(cars[0])
    }
  }, [])

  const filteredCars = cars.filter((car) => {
    if (filterModel === "all") return true
    
    const matchModel = car.name.toLowerCase().includes(filterModel.toLowerCase())
    return matchModel
  })

  return (
    <section className="fourth w-full min-h-screen bg-black relative" id="Models">
      <div className="topp w-full my-10 text-white">
        <div className="container px-7 mx-7 2xl:mx-20 xl:mx-20 md:mx-20 h-full flex flex-col justify-center font-light">
          <h1 className="text-4xl font-bold">Find your BMW</h1>
          <h4 className="text-lg mt-2">Please choose the model you would like to drive.</h4>
          
          <div className="mt-4">
            {/* Car Model Type */}
          <div>
              <div className="flex mt-2">
                <button
                  onClick={() => setFilterModel("all")}
                  className={`border-[1px] border-neutral-800 text-white py-2 px-5 hidden md:block xl:block 2xl:block ${
                    filterModel === "all" ? "bg-neutral-800" : ""
                  }`}
                >
                  All MODELS
                </button>
                {["i", "x", "m", "7", "6", "2", "Z4"].map((model) => (
                  <button
                    key={model}
                    onClick={() => setFilterModel(model)}
                    className={`border-[1px] border-neutral-800 text-white py-2 px-5 ${
                      filterModel === model ? "bg-neutral-800" : ""
                    }`}
                  >
                    {model}
                </button>
              ))}
            </div>
          </div>

            {/* Body Type */}
            <div className="mt-4 overflow-x-auto">
              <div className="flex mt-2">
                <button
                  onClick={() => setFilterBody("all")}
                  className={`border-b-[1px] border-neutral-800 text-white py-2 px-4 hidden 2xl:block md:block xl:block ${
                    filterBody === "all" ? "border-white" : ""
                  }`}
                >
                  All TYPES
                </button>
                {["Sedan", "Coupé", "Turismo", "Roadster", "Gran", "Sports"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterBody(type.toLowerCase())}
                    className={`border-b-[1px] border-neutral-800 text-white py-2 px-5 ${
                      filterBody === type.toLowerCase() ? "border-white" : ""
                    }`}
                  >
                    {type}
                </button>
              ))}
              </div>
            </div>
          </div>
            </div>
          </div>

      <div className="bottomm flex flex-col 2xl:flex-row xl:flex-row md:flex-row h-[90%]">
        {/* Left - Car List */}
        <div className="left w-full 2xl:w-[30%] md:w-[30%] xl:w-[30%] h-[40vh] 2xl:px-10 2xl:h-[70%] xl:h-[70vh] xl:px-0 md:h-[70vh] md:px-0 px-0 border-r-2 border-neutral-800">
          <div className="container px-10 h-full flex flex-col p-4">
            <h2 className="text-xl mb-4 text-white">All BMW Cars</h2>
            <div className="carlist">
              <ul className="text-white space-y-3">
              {filteredCars.map((car) => (
                <li
                  key={car.id}
                  onClick={() => setSelectedCar(car)}
                  className={`flex items-center p-4 bg-neutral-900 rounded-md cursor-pointer transition duration-300 ${
                    selectedCar?.id === car.id
                      ? "bg-[#1c1c1c] ring ring-[#1c1c1c]"
                      : "hover:bg-neutral-800"
                  }`}
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-40 h-20 md:w-40 md:h-20 xl:w-28 xl:h-16 object-contain rounded-lg"
                  />
                  <div className="ml-4">
                    <p className="md:text-[.8vw] text-[1.5vh] font-light">{car.name}</p>
                    <p className="text-sm text-neutral-500">{car.type}</p>
                  </div>
                </li>
              ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right - Car Details */}
        <div className="right w-full 2xl:w-[70%] h-full pl-4 text-white my-10 2xl:my-0 xl:my-0 md:my-0 relative">
          <h2 className="text-xl font-light mb-4">Car Details</h2>
          {selectedCar && (
            <div className="carDetails p-4 flex flex-col items-start justify-center transition-all duration-500 relative h-full">
              <div className="w-14 h-8 mb-4">
                <img className="w-full h-full object-contain" src="/images/FINR_UR_BMW/EV.png" alt="engine logo" />
              </div>
              <h3 className="md:text-[2vw] text-[3vh] font-semibold mb-2">{selectedCar.name}</h3>
              <p className="mb-4 md:text-[1vw] text-[2vh] font-light">Starting from {selectedCar.price}</p>
              <p className="text-gray-400 mb-4">{selectedCar.engine}</p>
              
              <div className="flex space-x-4 text-[4vw] xl:text-[2vh] 2xl:text-[2vh] mb-8">
                <button className="font-medium bg-white text-black md:py-2 md:px-20 py-1 px-6 rounded-r-lg rounded-bl-lg hover:bg-gray-200 transition">
                  Configure & Price
                </button>
                <button className="font-light border-[1px] text-white md:py-2 md:px-20 py-1 px-6 rounded-r-lg rounded-bl-lg hover:bg-neutral-800 transition">
                  Find out more
                </button>
              </div>

              <div className="absolute md:w-[24vw] md:h-[60vh] w-[50vw] h-[25vh] rounded-3xl border-[1px] border-[#262626] md:right-28 right-9 md:bottom-48 md:top-auto"></div>
              <div className="absolute md:w-[50vw] md:h-[30vh] w-[80vw] h-[16vh] rounded-3xl bg-[#100f0f] right-14 md:bottom-52 md:top-auto"></div>
              <img
                src={selectedCar.detailsImage}
                alt={selectedCar.name}
                className="z-10 md:translate-x-[10vw] md:-translate-y-[8vw] xl:-translate-y-[7vw] 2xl:-translate-y-[7vw] md:w-[80vw] md:h-[30vw] h-[30vh] object-cover mb-4 rounded-md relative"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

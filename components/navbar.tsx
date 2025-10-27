"use client"

import { Search } from "lucide-react"

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent pt-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side */}
          <div className="flex items-center space-x-8">
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors font-bold text-base tracking-wider uppercase">
              All Models
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors font-bold text-base tracking-wider uppercase">
              Circular World
            </a>
          </div>

          {/* Center */}
          <div className="flex-shrink-0">
            <a href="#" className="text-gray-400 text-4xl font-thin tracking-[0.3em]">
              BMW
            </a>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-8">
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors font-bold text-base tracking-wider uppercase">
              Electric Future
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors font-bold text-base tracking-wider uppercase">
              Digital Journey
            </a>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <Search className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-black via-gray-950 to-black border-t border-gray-800/50">
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-12 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* BMW Branding */}
          <div>
            <div className="mb-6">
              <h2 className="text-4xl font-light tracking-wider text-white mb-2">BMW</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
            </div>
            <p className="text-gray-400 font-light leading-relaxed max-w-xs">
              Experience the Ultimate Driving Machine. Innovation, performance, and luxury in every detail.
            </p>
          </div>

          {/* Models */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg tracking-wide uppercase">Models</h3>
            <ul className="space-y-3 text-gray-400 font-light">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Electric Vehicles
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Sedans
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  SUVs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Coupes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  M Series
                </a>
              </li>
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg tracking-wide uppercase">Discover</h3>
            <ul className="space-y-3 text-gray-400 font-light">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Digital Journey
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Innovation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Podcast
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg tracking-wide uppercase">Support</h3>
            <ul className="space-y-3 text-gray-400 font-light">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Find a Dealer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors duration-300">
                  Owner Portal
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm font-light">
              © 2025 BMW AG. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-light">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-light">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-light">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

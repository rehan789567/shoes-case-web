import React from 'react'

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-neutral-950/70 border-b border-neutral-800/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-white animate-pulse"></span>
          <span className="text-xl font-mono tracking-tighter uppercase font-bold text-neutral-100">
            AETHER <span className="text-neutral-500 font-light">CASE</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-neutral-400 font-medium">
          <a href="#hero" className="hover:text-white transition-colors">Overview</a>
          <a href="#case-specs" className="hover:text-white transition-colors">Enclosure</a>
          <a href="#shoe-details" className="hover:text-white transition-colors">Architecture</a>
          <a href="#customizer" className="hover:text-white transition-colors">Customizer</a>
        </nav>

        {/* Action button */}
        <div className="flex items-center gap-4">
          <button className="px-5 py-2.5 rounded-full border border-neutral-700 bg-neutral-900/80 hover:bg-white hover:text-black hover:border-white text-xs uppercase tracking-widest transition-all duration-300 font-semibold cursor-pointer">
            Reserve Edition
          </button>
        </div>
      </div>
    </header>
  )
}

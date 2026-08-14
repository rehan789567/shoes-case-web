import React, { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Specs from './components/Specs'
import Customizer from './components/Customizer'
import ShoeCanvas from './components/ShoeCanvas'

export default function App() {
  const [colors, setColors] = useState({
    mesh: '#171717',
    laces: '#404040',
    sole: '#0f0f0f',
    details: '#737373',
  })
  const [activePalette, setActivePalette] = useState('Stealth Black')
  const scrollProgress = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = Math.min(Math.max(window.scrollY / totalHeight, 0), 1)
        scrollProgress.current = progress
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-neutral-800 selection:text-white">
      {/* Fixed 3D Canvas Background Viewport */}
      <ShoeCanvas colors={colors} scrollProgress={scrollProgress} />

      {/* Foreground Content */}
      <div className="relative z-10 pointer-events-auto">
        <Navbar />
        <main>
          <Hero />
          <Specs />
          <Customizer
            colors={colors}
            setColors={setColors}
            activePalette={activePalette}
            setActivePalette={setActivePalette}
          />
        </main>

        {/* Minimalist Footer */}
        <footer className="border-t border-neutral-900 py-12 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-500 font-mono uppercase tracking-widest">
          <div>
            © {new Date().getFullYear()} AETHER CASE INC. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </footer>
      </div>
    </div>
  )
}

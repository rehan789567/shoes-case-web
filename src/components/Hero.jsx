import React from 'react'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 px-6 max-w-7xl mx-auto pointer-events-none">
      <div className="max-w-2xl mt-12 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/60 backdrop-blur-md text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          Series 01 — Acrylic Vault Edition
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white leading-[0.95]">
          ELEVATE YOUR <br />
          <span className="font-serif italic font-normal text-neutral-400">FOOTWEAR.</span>
        </h1>

        <p className="mt-8 text-neutral-400 text-sm md:text-base max-w-md font-light leading-relaxed">
          The ultimate minimalist display case engineered with UV-filtering optical acrylic, climate-controlled seals, and floating magnetic suspension.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 pointer-events-auto">
          <a
            href="#customizer"
            className="px-8 py-4 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-all shadow-lg hover:shadow-white/10"
          >
            Configure Case
          </a>
          <a
            href="#case-specs"
            className="px-8 py-4 rounded-full border border-neutral-800 bg-neutral-900/50 backdrop-blur-md text-white font-semibold text-xs uppercase tracking-widest hover:bg-neutral-800 transition-all"
          >
            Explore Specs
          </a>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 z-10 text-xs text-neutral-500 font-mono uppercase tracking-widest border-t border-neutral-900 pt-6">
        <div>
          <p className="text-neutral-300 font-bold">360° Magnetic Float</p>
          <p className="text-neutral-500 text-[10px]">Zero-gravity display module</p>
        </div>
        <div>
          <p className="text-neutral-300 font-bold">99.8% UV Shielding</p>
          <p className="text-neutral-500 text-[10px]">Museum-grade protection</p>
        </div>
        <div className="animate-bounce">
          <span className="text-neutral-400">Scroll to inspect ↓</span>
        </div>
      </div>
    </section>
  )
}

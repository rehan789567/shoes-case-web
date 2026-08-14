import React from 'react'

const features = [
  {
    number: '01',
    title: 'Acoustic Vacuum Seal',
    description: 'Precision air-tight sealing technology prevents oxidation, dust ingress, and humidity degradation for perpetual freshness.'
  },
  {
    number: '02',
    title: 'Optically Pure Acrylic',
    description: 'Crafted from 8mm ultra-clear German PMMA with 99.8% light transmittance and zero color distortion.'
  },
  {
    number: '03',
    title: 'Inductive Ambient Lighting',
    description: 'Customizable 4000K warm halo perimeter lighting controlled via proximity touch sensor or smart app.'
  },
  {
    number: '04',
    title: 'Modular Stacking Matrix',
    description: 'Integrated magnetic locking pins enable seamless vertical and horizontal wall installations without visible wiring.'
  }
]

export default function Specs() {
  return (
    <div className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div id="case-specs" className="border-t border-neutral-900 pt-16 mb-20">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
          Engineering & Materials
        </span>
        <h2 className="text-3xl md:text-5xl font-light text-white mt-4 tracking-tight">
          ARCHITECTURAL DISPLAY. <br />
          <span className="font-serif italic text-neutral-500">MUSEUM GRADE.</span>
        </h2>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feat) => (
          <div
            key={feat.number}
            className="p-8 rounded-2xl border border-neutral-900 bg-neutral-950/60 backdrop-blur-md hover:border-neutral-800 transition-all duration-300 group"
          >
            <span className="text-2xl font-mono font-light text-neutral-600 group-hover:text-white transition-colors">
              {feat.number}
            </span>
            <h3 className="text-lg font-medium text-neutral-200 mt-6 mb-3">
              {feat.title}
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed font-light">
              {feat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Detail Showcase Section */}
      <div id="shoe-details" className="mt-32 border-t border-neutral-900 pt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="col-span-1">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
            Footwear Preservation
          </span>
          <h3 className="text-2xl md:text-3xl font-light text-white mt-2">
            Every millimeter preserved in perfection.
          </h3>
          <p className="mt-4 text-xs text-neutral-400 font-light leading-relaxed">
            Designed specifically for high-value footwear, raw silhouettes, and iconic collabs. The floating suspension pedestal maintains zero sole pressure.
          </p>
        </div>

        <div className="col-span-2 grid grid-cols-2 gap-6 font-mono text-xs">
          <div className="p-6 rounded-xl border border-neutral-900/80 bg-neutral-900/30">
            <span className="text-neutral-500 block mb-1">Dimensions</span>
            <span className="text-neutral-200 text-sm font-semibold">380 × 280 × 220 mm</span>
          </div>
          <div className="p-6 rounded-xl border border-neutral-900/80 bg-neutral-900/30">
            <span className="text-neutral-500 block mb-1">Max Weight Load</span>
            <span className="text-neutral-200 text-sm font-semibold">Up to 4.5 kg</span>
          </div>
          <div className="p-6 rounded-xl border border-neutral-900/80 bg-neutral-900/30">
            <span className="text-neutral-500 block mb-1">Power System</span>
            <span className="text-neutral-200 text-sm font-semibold">USB-C Wireless Base</span>
          </div>
          <div className="p-6 rounded-xl border border-neutral-900/80 bg-neutral-900/30">
            <span className="text-neutral-500 block mb-1">UV Protection</span>
            <span className="text-neutral-200 text-sm font-semibold">UV-400 Filter Coated</span>
          </div>
        </div>
      </div>
    </div>
  )
}

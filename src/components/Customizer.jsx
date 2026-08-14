import React from 'react'

const colorPalettes = [
  {
    name: 'Stealth Black',
    mesh: '#171717',
    laces: '#404040',
    sole: '#0f0f0f',
    details: '#737373',
  },
  {
    name: 'Minimal Pure',
    mesh: '#f5f5f5',
    laces: '#e5e5e5',
    sole: '#ffffff',
    details: '#a3a3a3',
  },
  {
    name: 'Cyber Neon',
    mesh: '#18181b',
    laces: '#22c55e',
    sole: '#09090b',
    details: '#3b82f6',
  },
  {
    name: 'Terracotta Earth',
    mesh: '#78350f',
    laces: '#d97706',
    sole: '#451a03',
    details: '#f59e0b',
  },
  {
    name: 'Nordic Slate',
    mesh: '#334155',
    laces: '#94a3b8',
    sole: '#1e293b',
    details: '#38bdf8',
  }
]

export default function Customizer({ colors, setColors, activePalette, setActivePalette }) {
  const handlePaletteSelect = (palette) => {
    setActivePalette(palette.name)
    setColors({
      mesh: palette.mesh,
      laces: palette.laces,
      sole: palette.sole,
      details: palette.details
    })
  }

  return (
    <div id="customizer" className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
      <div className="border-t border-neutral-900 pt-16 mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
          Interactive Studio
        </span>
        <h2 className="text-3xl md:text-5xl font-light text-white mt-4 tracking-tight">
          3D COLORWAY <span className="font-serif italic text-neutral-500">CUSTOMIZER.</span>
        </h2>
        <p className="mt-4 text-xs text-neutral-400 font-light max-w-md">
          Personalize individual components of the 3D model in real time. Select curated presets or pick custom hex tones.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Preset Palettes */}
        <div className="p-8 rounded-2xl border border-neutral-900 bg-neutral-950/80 backdrop-blur-md">
          <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-6">
            Curated Palettes
          </h3>
          <div className="space-y-3">
            {colorPalettes.map((palette) => (
              <button
                key={palette.name}
                onClick={() => handlePaletteSelect(palette)}
                className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-300 ${
                  activePalette === palette.name
                    ? 'border-white bg-neutral-900/90'
                    : 'border-neutral-900 bg-neutral-950/40 hover:border-neutral-800'
                }`}
              >
                <span className="text-xs font-medium text-neutral-200">{palette.name}</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full border border-neutral-700" style={{ backgroundColor: palette.mesh }}></span>
                  <span className="w-3.5 h-3.5 rounded-full border border-neutral-700" style={{ backgroundColor: palette.laces }}></span>
                  <span className="w-3.5 h-3.5 rounded-full border border-neutral-700" style={{ backgroundColor: palette.sole }}></span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Individual Component Color Pickers */}
        <div className="lg:col-span-2 p-8 rounded-2xl border border-neutral-900 bg-neutral-950/80 backdrop-blur-md grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-900/30">
            <label className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3">
              Upper Mesh Color
            </label>
            <div className="flex items-center gap-4">
              <input
                type="color"
                value={colors.mesh}
                onChange={(e) => {
                  setActivePalette('Custom')
                  setColors(prev => ({ ...prev, mesh: e.target.value }))
                }}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <span className="font-mono text-xs text-neutral-300">{colors.mesh}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-900/30">
            <label className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3">
              Laces & Eyelets
            </label>
            <div className="flex items-center gap-4">
              <input
                type="color"
                value={colors.laces}
                onChange={(e) => {
                  setActivePalette('Custom')
                  setColors(prev => ({ ...prev, laces: e.target.value }))
                }}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <span className="font-mono text-xs text-neutral-300">{colors.laces}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-900/30">
            <label className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3">
              Midsole & Outsole
            </label>
            <div className="flex items-center gap-4">
              <input
                type="color"
                value={colors.sole}
                onChange={(e) => {
                  setActivePalette('Custom')
                  setColors(prev => ({ ...prev, sole: e.target.value }))
                }}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <span className="font-mono text-xs text-neutral-300">{colors.sole}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-900/30">
            <label className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3">
              Accents & Brand Details
            </label>
            <div className="flex items-center gap-4">
              <input
                type="color"
                value={colors.details}
                onChange={(e) => {
                  setActivePalette('Custom')
                  setColors(prev => ({ ...prev, details: e.target.value }))
                }}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <span className="font-mono text-xs text-neutral-300">{colors.details}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

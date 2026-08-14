import React, { useState } from 'react';
import { X, Compass, Zap } from 'lucide-react';

const BIKE_DATA = [
  {
    id: 'himalayan',
    name: 'Royal Enfield Himalayan 450',
    hindiName: 'हिमालयन 450',
    tagline: 'हर रास्ता अपना',
    englishTagline: 'Built for All Roads, Built for No Roads',
    coords: { top: '64%', left: '21%' },
    engine: '452cc Sherpa Liquid-Cooled DOHC Single Cylinder',
    power: '40.02 PS @ 8000 rpm',
    torque: '40 Nm @ 5500 rpm',
    weight: '196 kg',
    fuel: '17 Litres',
    groundClearance: '230 mm',
    price: '₹ 2.85 Lakhs (Ex-Showroom)',
    color: 'Kamet White / Slate Himalayan',
    description: 'Designed for high-altitude passes, river crossings, and rugged trails. Features Ride-by-Wire, Tripper Navigation, and long-travel suspension.'
  },
  {
    id: 'hunter',
    name: 'Royal Enfield Hunter 350',
    hindiName: 'हंटर 350',
    tagline: 'सादा. दमदार. शानदार',
    englishTagline: 'Shot of Motorcycling. High-torque Street Cruiser',
    coords: { top: '65%', left: '46%' },
    engine: '349cc J-Series Air-Oil Cooled SOHC Engine',
    power: '20.2 BHP @ 6100 rpm',
    torque: '27 Nm @ 4000 rpm',
    weight: '181 kg',
    fuel: '13 Litres',
    groundClearance: '150 mm',
    price: '₹ 1.50 Lakhs (Ex-Showroom)',
    color: 'Dapper Grey / Rebel Blue',
    description: 'Agile street scrambler with low seat height, instant throttle punch, and lightweight frame engineered for city carving.'
  },
  {
    id: 'guerilla',
    name: 'Royal Enfield Guerilla 450',
    hindiName: 'गुरिल्ला 450',
    tagline: 'आज़ाद सोच, अलग अंदाज़',
    englishTagline: 'Raw, Unapologetic Roadster Power',
    coords: { top: '64%', left: '76%' },
    engine: '452cc Sherpa Liquid-Cooled 4-Valve DOHC Engine',
    power: '40.02 PS @ 8000 rpm',
    torque: '40 Nm @ 5500 rpm',
    weight: '185 kg',
    fuel: '11 Litres',
    groundClearance: '169 mm',
    price: '₹ 2.39 Lakhs (Ex-Showroom)',
    color: 'Playa Black / Yellow Ribbon',
    description: 'Pure roadster aggression with wide handlebars, 17-inch alloy wheels, performance tires, and explosive mid-range torque.'
  }
];

export default function BikeHotspots() {
  const [activeBike, setActiveBike] = useState(null);

  return (
    <>
      {/* Hotspot Pins over Poster */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {BIKE_DATA.map((bike) => (
          <div
            key={bike.id}
            style={{ top: bike.coords.top, left: bike.coords.left }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
          >
            <button
              onClick={() => setActiveBike(bike)}
              className="relative flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-full cursor-pointer transition-transform duration-300 hover:scale-125 active:scale-95"
              aria-label={`Inspect ${bike.name}`}
            >
              <span className="absolute h-full w-full rounded-full bg-amber-400/40 animate-ping" />
              <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-amber-500 text-stone-950 font-black shadow-[0_0_20px_rgba(245,158,11,0.9)] border-2 border-white">
                <Zap className="w-4 h-4 fill-current" />
              </span>
            </button>

            <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-30">
              <div className="glass-card px-3 py-1 rounded-full text-[11px] font-bold text-amber-300 border border-amber-500/40 shadow-xl">
                {bike.hindiName} • {bike.tagline}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bike Spec Modal Overlay */}
      {activeBike && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300"
          onClick={() => setActiveBike(null)}
        >
          <div 
            className="relative w-full max-w-lg rounded-3xl glass-card border border-amber-500/30 p-6 sm:p-8 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveBike(null)}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-stone-300 hover:bg-white/20 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest font-cinzel">
              <Compass className="w-4 h-4" /> Royal Enfield Collection
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1 font-outfit">
              {activeBike.name}
            </h2>

            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-sm font-bold font-hindi">
              <span>{activeBike.hindiName}</span>
              <span>•</span>
              <span>"{activeBike.tagline}"</span>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-stone-300 leading-relaxed font-outfit">
              {activeBike.description}
            </p>

            {/* Technical Specifications Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Engine</span>
                <span className="text-white font-semibold">{activeBike.engine}</span>
              </div>

              <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Max Power</span>
                <span className="text-amber-300 font-semibold">{activeBike.power}</span>
              </div>

              <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Peak Torque</span>
                <span className="text-white font-semibold">{activeBike.torque}</span>
              </div>

              <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Kerb Weight</span>
                <span className="text-white font-semibold">{activeBike.weight}</span>
              </div>

              <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Fuel Capacity</span>
                <span className="text-white font-semibold">{activeBike.fuel}</span>
              </div>

              <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Price</span>
                <span className="text-emerald-400 font-bold">{activeBike.price}</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

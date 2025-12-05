import React from 'react';
import { MapPin, Coffee, Armchair, ShoppingBag, Info, User } from 'lucide-react';
import { PointOfInterest } from '../types';

interface SmartMapProps {
  gate: string;
  pois: PointOfInterest[];
}

const SmartMap: React.FC<SmartMapProps> = ({ gate, pois }) => {
  return (
    <div className="bg-white rounded-3xl p-1 shadow-sm border border-slate-100 overflow-hidden">
      <div className="relative bg-slate-50 w-full aspect-[4/3] rounded-[20px] overflow-hidden group">
        
        {/* Stylized Map SVG Background */}
        <svg className="w-full h-full text-slate-200" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Floor grid */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#grid)" />
          
          {/* Main Concourse */}
          <path d="M 50 150 L 350 150" stroke="#cbd5e1" strokeWidth="40" strokeLinecap="round"/>
          <path d="M 200 150 L 200 50" stroke="#cbd5e1" strokeWidth="30" strokeLinecap="round"/>
          <path d="M 200 150 L 200 250" stroke="#cbd5e1" strokeWidth="30" strokeLinecap="round"/>
          
          {/* Gates */}
          <circle cx="50" cy="150" r="15" fill="#94a3b8" />
          <circle cx="350" cy="150" r="15" fill="#94a3b8" />
          <circle cx="200" cy="50" r="15" fill="#94a3b8" />
          <circle cx="200" cy="250" r="15" fill="#94a3b8" />
        </svg>

        {/* User Location (Static center for demo) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping absolute"></div>
          <div className="w-4 h-4 bg-blue-600 border-2 border-white rounded-full relative shadow-lg"></div>
          <span className="mt-1 bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full shadow-sm font-bold">YOU</span>
        </div>

        {/* Dynamic Gate Location (Simulated positions based on hash of gate name for demo variety) */}
        <div className="absolute top-[20%] left-[50%] transform -translate-x-1/2 flex flex-col items-center animate-bounce duration-[3000ms]">
          <MapPin className="text-emerald-500 w-8 h-8 drop-shadow-lg fill-emerald-100" />
          <span className="bg-white/90 backdrop-blur border border-emerald-200 text-emerald-700 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
            Gate {gate}
          </span>
        </div>

        {/* Simulated POIs on Map */}
        {pois.map((poi, idx) => {
             // Arbitrary positioning for visual demo
             const positions = [
               { top: '45%', left: '20%' },
               { top: '45%', left: '80%' },
               { top: '70%', left: '50%' },
               { top: '20%', left: '30%' },
             ];
             const pos = positions[idx % positions.length];
             
             return (
               <div key={idx} className="absolute" style={pos}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white transform hover:scale-110 transition-transform cursor-pointer ${
                    poi.isCrowded ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {poi.category === 'food' && <Coffee className="w-4 h-4" />}
                    {poi.category === 'restroom' && <User className="w-4 h-4" />}
                    {poi.category === 'lounge' && <Armchair className="w-4 h-4" />}
                    {poi.category === 'shop' && <ShoppingBag className="w-4 h-4" />}
                  </div>
               </div>
             )
        })}
      </div>
      
      {/* Legend / Overlay Info */}
      <div className="p-4 grid grid-cols-2 gap-3">
          {pois.map((poi, i) => (
             <div key={i} className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-100">
               <div className="flex items-center gap-2">
                 <div className={`p-1.5 rounded-lg ${poi.isCrowded ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                    {poi.category === 'food' && <Coffee className="w-3.5 h-3.5" />}
                    {poi.category === 'restroom' && <User className="w-3.5 h-3.5" />}
                    {poi.category === 'lounge' && <Armchair className="w-3.5 h-3.5" />}
                    {poi.category === 'shop' && <ShoppingBag className="w-3.5 h-3.5" />}
                 </div>
                 <div className="flex flex-col">
                   <span className="text-xs font-semibold text-slate-700 truncate max-w-[80px]">{poi.name}</span>
                   <span className="text-[10px] text-slate-400">{poi.distanceMin}m walk</span>
                 </div>
               </div>
               
               <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                 poi.waitTimeMin > 10 || poi.isCrowded 
                  ? 'bg-orange-100 text-orange-600' 
                  : 'bg-emerald-100 text-emerald-600'
               }`}>
                 {poi.waitTimeMin > 0 ? `${poi.waitTimeMin}m wait` : 'Low traffic'}
               </div>
             </div>
          ))}
      </div>
    </div>
  );
};

export default SmartMap;
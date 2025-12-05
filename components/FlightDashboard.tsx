import React from 'react';
import { FlightData } from '../types';
import { ArrowLeft, Clock, MapPin, CloudSun } from 'lucide-react';
import StepTracker from './StepTracker';
import SmartMap from './SmartMap';

interface FlightDashboardProps {
  data: FlightData;
  onBack: () => void;
}

const FlightDashboard: React.FC<FlightDashboardProps> = ({ data, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 pb-8">
      {/* Header / Boarding Pass Style */}
      <div className="bg-blue-600 text-white rounded-b-[2.5rem] shadow-xl pb-12 pt-6 px-6 relative overflow-hidden">
        
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full transform translate-x-1/3 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full transform -translate-x-1/3 translate-y-1/3"></div>

        {/* Nav */}
        <div className="flex justify-between items-center mb-6 relative z-10">
          <button 
            onClick={onBack}
            className="p-2 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 bg-blue-700/50 px-3 py-1 rounded-full border border-blue-500/30">
            <span className={`w-2 h-2 rounded-full ${data.status === 'On Time' ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`}></span>
            <span className="text-xs font-semibold tracking-wide uppercase">{data.status}</span>
          </div>
        </div>

        {/* Greeting */}
        <div className="mb-6 relative z-10">
          <h1 className="text-2xl font-bold mb-1">{data.greeting}</h1>
          <p className="text-blue-100 text-sm flex items-center gap-2">
            <CloudSun className="w-4 h-4" />
            {data.destination}: {data.weatherAtDest}
          </p>
        </div>

        {/* Big Flight Info */}
        <div className="grid grid-cols-3 gap-4 text-center relative z-10">
          <div className="bg-blue-700/30 rounded-2xl p-3 backdrop-blur-sm border border-blue-400/20">
            <p className="text-blue-200 text-xs mb-1 uppercase tracking-wider">Gate</p>
            <p className="text-3xl font-bold">{data.gate}</p>
          </div>
          <div className="bg-blue-700/30 rounded-2xl p-3 backdrop-blur-sm border border-blue-400/20">
            <p className="text-blue-200 text-xs mb-1 uppercase tracking-wider">Depart</p>
            <p className="text-3xl font-bold">{data.departureTime}</p>
          </div>
          <div className="bg-blue-700/30 rounded-2xl p-3 backdrop-blur-sm border border-blue-400/20">
            <p className="text-blue-200 text-xs mb-1 uppercase tracking-wider">Boarding</p>
            <p className="text-3xl font-bold">{data.boardingTime}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="px-6 -mt-8 space-y-6 relative z-20">
        
        {/* Flight Details Card */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">FLIGHT</p>
              <p className="font-bold text-slate-800 text-lg">{data.airline} {data.flightNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400 font-medium">TERMINAL</p>
              <p className="font-bold text-slate-800 text-lg">{data.terminal}</p>
            </div>
        </div>

        {/* Smart Map */}
        <div>
           <div className="flex items-center justify-between mb-3 px-1">
             <h3 className="font-bold text-slate-800">Terminal Map</h3>
             <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">Live View</span>
           </div>
           <SmartMap gate={data.gate} pois={data.nearbyPOIs} />
        </div>

        {/* Journey Steps */}
        <StepTracker steps={data.steps} />

        {/* Bottom Call to Action area (Sticky) */}
        <div className="fixed bottom-6 left-6 right-6">
           <button className="w-full bg-slate-900 text-white font-semibold py-4 rounded-2xl shadow-2xl shadow-slate-900/40 flex items-center justify-center gap-3 active:scale-[0.98] transition-transform">
             <MapPin className="w-5 h-5 text-emerald-400" />
             <span>Navigate to Gate {data.gate}</span>
           </button>
        </div>
        
        {/* Spacer for sticky button */}
        <div className="h-24"></div>
      </div>
    </div>
  );
};

export default FlightDashboard;
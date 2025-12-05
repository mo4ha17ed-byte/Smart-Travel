import React, { useState } from 'react';
import { Plane, QrCode, ArrowRight, Globe } from 'lucide-react';
import { LANGUAGES, LanguageOption } from '../types';

interface TicketEntryProps {
  onSearch: (ticket: string, lang: string) => void;
  isLoading: boolean;
}

const TicketEntry: React.FC<TicketEntryProps> = ({ onSearch, isLoading }) => {
  const [ticket, setTicket] = useState('');
  const [selectedLang, setSelectedLang] = useState<LanguageOption>(LANGUAGES[0]);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticket.trim()) {
      onSearch(ticket, selectedLang.code);
    }
  };

  const handleSimulateScan = () => {
    // Simulate a QR scan result
    const mockTicket = "UA-784-JFK-LHR";
    setTicket(mockTicket);
    // Auto submit after a brief pause to simulate the scan processing
    setTimeout(() => onSearch(mockTicket, selectedLang.code), 500);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Airport background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-800/50"></div>
      </div>

      <div className="z-10 w-full max-w-md px-6 flex flex-col items-center">
        {/* Logo / Brand */}
        <div className="mb-10 text-center animate-fade-in-down">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
            <Plane className="text-white w-10 h-10 transform -rotate-45" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">SmartTravel</h1>
          <p className="text-slate-400 mt-2">Your Digital Journey Companion</p>
        </div>

        {/* Card */}
        <div className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl animate-fade-in-up">
          
          {/* Language Selector */}
          <div className="relative mb-6">
             <button 
               onClick={() => setShowLangMenu(!showLangMenu)}
               className="w-full flex items-center justify-between bg-slate-800/50 hover:bg-slate-800/70 border border-slate-600 rounded-xl px-4 py-3 text-white transition-colors"
             >
               <div className="flex items-center gap-3">
                 <Globe className="w-5 h-5 text-blue-400" />
                 <span>{selectedLang.flag} {selectedLang.name}</span>
               </div>
               <span className="text-xs text-slate-400">Change</span>
             </button>
             
             {showLangMenu && (
               <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-20">
                 {LANGUAGES.map(lang => (
                   <button
                     key={lang.code}
                     onClick={() => {
                       setSelectedLang(lang);
                       setShowLangMenu(false);
                     }}
                     className="w-full text-left px-4 py-3 text-slate-200 hover:bg-slate-700 flex items-center gap-2"
                   >
                     <span>{lang.flag}</span>
                     <span>{lang.name}</span>
                   </button>
                 ))}
               </div>
             )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="ticket" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Ticket Number / Booking Ref
              </label>
              <input
                id="ticket"
                type="text"
                value={ticket}
                onChange={(e) => setTicket(e.target.value)}
                placeholder="e.g. AA1234"
                className="w-full bg-slate-800/50 border border-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-4 text-white placeholder-slate-500 outline-none transition-all text-lg tracking-wide uppercase"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !ticket}
              className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 shadow-lg transition-all ${
                isLoading 
                  ? 'bg-slate-600 cursor-not-allowed text-slate-400' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/30 active:scale-[0.98]'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>Start Journey</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-600/50"></div>
            </div>
            <span className="relative bg-slate-900/50 backdrop-blur px-3 text-sm text-slate-400 rounded-full">or</span>
          </div>

          <button
            onClick={handleSimulateScan}
            disabled={isLoading}
            className="mt-6 w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-slate-300 flex items-center justify-center gap-2 transition-colors"
          >
            <QrCode className="w-5 h-5" />
            <span>Simulate QR Scan</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketEntry;
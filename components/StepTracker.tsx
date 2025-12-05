import React from 'react';
import { CheckCircle2, Circle, Clock, ArrowRight, ShieldCheck, Ticket, DoorOpen } from 'lucide-react';
import { JourneyStep } from '../types';

interface StepTrackerProps {
  steps: JourneyStep[];
}

const StepTracker: React.FC<StepTrackerProps> = ({ steps }) => {
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'security': return <ShieldCheck className="w-5 h-5" />;
      case 'check-in': return <Ticket className="w-5 h-5" />;
      case 'gate': return <ArrowRight className="w-5 h-5" />;
      case 'boarding': return <DoorOpen className="w-5 h-5" />;
      case 'coffee': return <Clock className="w-5 h-5" />;
      default: return <Circle className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Your Next Steps</h3>
      <div className="space-y-6 relative">
        {/* Connector Line */}
        <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-slate-100"></div>

        {steps.map((step, idx) => {
          const isCompleted = step.status === 'completed';
          const isCurrent = step.status === 'current';

          return (
            <div key={step.id} className={`relative flex gap-4 ${step.status === 'upcoming' ? 'opacity-50' : 'opacity-100'}`}>
              
              {/* Icon Bubble */}
              <div className={`
                relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-4
                transition-all duration-300
                ${isCompleted ? 'bg-emerald-500 border-emerald-100 text-white' : ''}
                ${isCurrent ? 'bg-blue-600 border-blue-100 text-white shadow-lg shadow-blue-500/30' : ''}
                ${step.status === 'upcoming' ? 'bg-white border-slate-200 text-slate-300' : ''}
              `}>
                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : getIcon(step.iconType)}
              </div>

              {/* Content */}
              <div className={`flex-1 pt-1 ${isCurrent ? 'transform translate-x-1 transition-transform' : ''}`}>
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`font-semibold text-sm ${isCurrent ? 'text-slate-900 text-base' : 'text-slate-600'}`}>
                    {step.title}
                  </h4>
                  <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                    ~{step.estimatedTimeMin} min
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {step.description}
                </p>
                {isCurrent && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Current Action
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepTracker;
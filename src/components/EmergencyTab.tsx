import React, { useState, useEffect } from "react";
import { EMERGENCY_GUIDES, EmergencyAction } from "../data/clinicalData";
import { 
  AlertTriangle, 
  Play, 
  Pause, 
  Volume2, 
  Activity, 
  PhoneCall, 
  Clock, 
  MapPin, 
  LifeBuoy, 
  ShieldAlert, 
  HeartHandshake,
  Check,
  Zap,
  VolumeX,
  Plus
} from "lucide-react";

export default function EmergencyTab() {
  const [activeGuide, setActiveGuide] = useState<EmergencyAction>(EMERGENCY_GUIDES[0]);
  
  // CPR Metronome State
  const [isMetronomeActive, setIsMetronomeActive] = useState(false);
  const [compressorBeat, setCompressorBeat] = useState(false);
  const [compressionCount, setCompressionCount] = useState(0);

  // Siren Trigger System
  const [sirenActive, setSirenActive] = useState(false);
  const [sirenLog, setSirenLog] = useState<string[]>([]);

  // Sound enable
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Metronome Timer: Beeps at 110 compressions per minute (approx 545ms interval)
  useEffect(() => {
    let intervalId: any = null;
    if (isMetronomeActive) {
      intervalId = setInterval(() => {
        setCompressorBeat(true);
        setCompressionCount((prev) => prev + 1);
        
        // Brief toggle off for blinking behavior
        setTimeout(() => setCompressorBeat(false), 90);

        // Sound simulation beep
        if (soundEnabled) {
          try {
            const context = new (window.AudioContext || (window as any).webkitAudioContext)();
            const osc = context.createOscillator();
            const gain = context.createGain();
            osc.connect(gain);
            gain.connect(context.destination);
            
            osc.type = "sine";
            osc.frequency.setValueAtTime(640, context.currentTime); // High pitch brief beep
            gain.gain.setValueAtTime(0.08, context.currentTime);
            
            osc.start();
            osc.stop(context.currentTime + 0.05);
          } catch (e) {
            console.warn("Audio Context not allowed or initialized yet", e);
          }
        }
      }, 545);
    } else {
      setCompressionCount(0);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isMetronomeActive, soundEnabled]);

  const handleTriggerMockSiren = () => {
    setSirenActive(true);
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setSirenLog((prev) => [`[${timeStr}] Mock Emergency Broadcast emitted to nearest first defenders.`, ...prev]);
    
    setTimeout(() => {
      setSirenActive(false);
    }, 6000);
  };

  return (
    <div className="space-y-6" id="emergency-hub-root">
      
      {/* Alert Sirens banner if triggered */}
      {sirenActive && (
        <div className="bg-rose-600 text-white p-4.5 rounded-2xl flex items-center justify-between gap-4 animate-pulse relative overflow-hidden shadow-lg border border-rose-700">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-amber-300 shrink-0 animate-bounce" />
            <div>
              <p className="font-bold text-xs sm:text-sm">MOCK EMERGENCY ALERT EMITTED!</p>
              <p className="text-[10px] text-rose-100 font-medium">Transmitting current geographic positioning to nearby emergency response stations...</p>
            </div>
          </div>
          <button 
            onClick={() => setSirenActive(false)}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white text-[10px] rounded-lg border border-white/10 font-bold transition"
          >
            Cancel Alert
          </button>
        </div>
      )}

      {/* Grid of First responder contact buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="fast-response-lines">
        <div className="bg-rose-50 border border-rose-100 p-5 rounded-2xl flex flex-col justify-between space-y-3">
          <div>
            <span className="text-[9px] uppercase font-bold text-rose-700 font-mono tracking-wider bg-rose-100 px-1.5 py-0.5 rounded border border-rose-200">
              Immediate Call
            </span>
            <h3 className="text-sm font-extrabold text-slate-800 mt-2">National Emergency Helpline</h3>
            <p className="text-[10px] text-slate-500 font-medium mt-0.5 leading-tight">Dial 112 for police, fire, ambulance and rescue services across India.</p>
          </div>
          
          <a
            href="tel:112"
            className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white text-[10.5px] font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm text-center"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            Dial Helpline (112)
          </a>
        </div>

        <div className="bg-teal-50 border border-teal-100 p-5 rounded-2xl flex flex-col justify-between space-y-3">
          <div>
            <span className="text-[9px] uppercase font-bold text-[#008080] font-mono tracking-wider bg-teal-100 px-1.5 py-0.5 rounded border border-teal-200">
              Clinical Emergency
            </span>
            <h3 className="text-sm font-extrabold text-slate-800 mt-2">MedCare AI On-Duty Desk</h3>
            <p className="text-[10px] text-slate-500 font-medium mt-0.5 leading-tight">Speak directly with emergency triage desk doctors.</p>
          </div>
          
          <button
            onClick={() => alert("Simulating a secure clinical VoIP trigger... Connecting to on-duty nurse.")}
            className="w-full py-2 bg-[#008080] hover:bg-teal-600 text-white text-[10.5px] font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm text-center"
          >
            <HeartHandshake className="w-4 h-4 shrink-0" />
            Connect Virtual Triage
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between space-y-3 text-white">
          <div>
            <span className="text-[9px] uppercase font-bold text-amber-400 font-mono tracking-wider bg-white/10 px-1.5 py-0.5 rounded border border-white/5">
              Silent Broadcast
            </span>
            <h3 className="text-sm font-extrabold text-white mt-2">Broadcaster Panic System</h3>
            <p className="text-[10px] text-slate-300 font-medium mt-0.5 leading-tight">Transmit silent SMS alerts to emergency contacts.</p>
          </div>
          
          <button
            onClick={handleTriggerMockSiren}
            className="w-full py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-[10.5px] font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            Trigger Panic Beacon
          </button>
        </div>
      </div>

      {/* Main interactive guides grid (guides list on left, detailed visual helper on right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: guides index select buttons */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-2xl p-4.5 space-y-2.5 shadow-sm">
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-sans">First-Aid Guides</h4>
            <p className="text-[10px] text-slate-400 mt-0.5 font-medium leading-none">Select emergency guide to explore</p>
          </div>

          <div className="space-y-1.5">
            {EMERGENCY_GUIDES.map((g) => {
              const belongs = activeGuide.id === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => {
                    setActiveGuide(g);
                    setIsMetronomeActive(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col ${
                    belongs
                      ? "bg-rose-50/50 border-rose-200 text-rose-800"
                      : "bg-white border-slate-200 hover:bg-slate-50 text-slate-650"
                  }`}
                >
                  <span className="text-[11.5px] font-bold leading-tight">{g.title}</span>
                  <span className="text-[9.5px] text-slate-400 mt-0.5 leading-snug truncate block max-w-full font-medium">
                    {g.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: detailed directions with CPR timer compressor simulation */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
          
          {/* Header */}
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-800 tracking-tight leading-tight">
              {activeGuide.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1 font-medium italic">{activeGuide.subtitle}</p>
          </div>

          {/* Special interactive section for CPR Guide */}
          {activeGuide.id === "guide_cpr" && (
            <div className="p-5 bg-slate-900 rounded-2xl text-white space-y-4 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-5 h-5 text-rose-500" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Compressor Metronome Helper</h4>
                    <p className="text-[9.5px] text-slate-400 font-medium">Rhythm speed target: 110/min</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition"
                    title={soundEnabled ? "Disable beep audio" : "Enable beep audio"}
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
                  </button>
                  <button
                    onClick={() => setIsMetronomeActive(!isMetronomeActive)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm ${
                      isMetronomeActive
                        ? "bg-rose-600 hover:bg-rose-700 text-white animate-pulse"
                        : "bg-teal-600 hover:bg-teal-500 text-white"
                    }`}
                  >
                    {isMetronomeActive ? (
                      <>
                        <Pause className="w-3.5 h-3.5" /> Stop Metronome
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" /> Start Metronome
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Blinking Compression Circle indicator */}
              <div className="py-6 flex flex-col items-center justify-center text-center space-y-3">
                <div 
                  className={`w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 transition-all duration-75 ${
                    compressorBeat 
                      ? "bg-rose-500/20 border-rose-500 scale-105 shadow-lg shadow-rose-500/20" 
                      : "bg-slate-850 border-slate-700 scale-100"
                  }`}
                >
                  <span className={`text-xl font-mono font-extrabold ${compressorBeat ? "text-rose-400" : "text-slate-400"}`}>
                    {compressionCount}
                  </span>
                  <span className="text-[8px] text-slate-500 font-mono tracking-wider uppercase leading-none mt-1">
                    beats
                  </span>
                </div>
                
                <p className="text-[10px] text-slate-300 max-w-sm leading-relaxed">
                  {isMetronomeActive
                    ? "PRESS DOWN firmly on the center of the chest simultaneously at each flash of the circle!"
                    : "Press play above to start the active tempo guide. Match your pumps with the center flash beat."}
                </p>
              </div>
            </div>
          )}

          {/* Structured list steps */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 tracking-wider uppercase">Treatment Operations Steps</h4>
            <div className="space-y-2">
              {activeGuide.steps.map((st, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-slate-200 border border-slate-300 flex items-center justify-center text-[10.5px] font-mono font-bold text-slate-700 shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-xs text-slate-750 font-sans font-medium leading-relaxed">{st}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick tips */}
          <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl space-y-2">
            <h5 className="text-[11px] font-bold text-amber-800 uppercase tracking-wide flex items-center gap-1">
              <LifeBuoy className="w-4 h-4" />
              Critical Instructor Tips
            </h5>
            <ul className="space-y-1">
              {activeGuide.tips.map((tp, idx) => (
                <li key={idx} className="text-[11px] text-slate-705 leading-relaxed flex items-start gap-2 font-medium">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>{tp}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}

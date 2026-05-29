import React from "react";
import { HealthReport } from "../types";
import { 
  Stethoscope, 
  MapPin, 
  AlertTriangle, 
  Pill, 
  ChevronRight, 
  Plus, 
  Clock, 
  Calendar,
  AlertOctagon,
  Activity,
  Heart,
  Sparkles,
  HeartHandshake
} from "lucide-react";

export interface Reminder {
  id: string;
  type: "medication" | "appointment";
  title: string;
  time: string;
  date?: string;
  taken?: boolean;
}

interface DashboardOverviewProps {
  onTabChange: (tab: string) => void;
  reports: HealthReport[];
  reminders: Reminder[];
  onToggleReminder: (id: string) => void;
  onAddQuickReminder: () => void;
}

export default function DashboardOverview({
  onTabChange,
  reports,
  reminders,
  onToggleReminder,
  onAddQuickReminder
}: DashboardOverviewProps) {
  
  // Choose top 5 active reminders to avoid overflow
  const visibleReminders = reminders.slice(0, 4);

  return (
    <div className="space-y-6" id="dashboard-overview-root">
      {/* Welcome Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-1">
        <div>
          <h1 className="font-serif text-2.5xl font-extrabold text-[#00343a] leading-tight select-none">
            Welcome back, there!
          </h1>
          <p className="text-xs text-slate-500 mt-1 select-none font-medium">
            How are you feeling today? Let's take care of your health.
          </p>
        </div>
        <button
          onClick={() => onTabChange("symptom-checker")}
          className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-[#008080] text-white hover:bg-teal-600 text-xs font-semibold transition shadow-md shadow-teal-100 self-start md:self-auto group border border-teal-700/10"
        >
          <Stethoscope className="w-4 h-4 shrink-0 transition-transform group-hover:rotate-12" />
          <span>Start Health Check</span>
        </button>
      </div>

      {/* Grid of four main cards on Top */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="major-hub-widgets">
        {/* Card 1: Check Symptoms */}
        <button
          onClick={() => onTabChange("symptom-checker")}
          className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-teal-200 transition-all text-left flex flex-col items-center justify-center space-y-3 cursor-pointer select-none group shadow-sm/50"
        >
          <div className="p-3 bg-teal-50 text-[#008080] rounded-2xl group-hover:scale-105 transition-transform border border-teal-100/50">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div className="text-center">
            <h3 className="text-xs font-bold text-slate-800">Check Symptoms</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">AI-powered symptom analysis</p>
          </div>
        </button>

        {/* Card 2: Find Doctor */}
        <button
          onClick={() => onTabChange("find-healthcare")}
          className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-teal-200 transition-all text-left flex flex-col items-center justify-center space-y-3 cursor-pointer select-none group shadow-sm/50"
        >
          <div className="p-3 bg-teal-50 text-emerald-600 rounded-2xl group-hover:scale-105 transition-transform border border-teal-100/50">
            <MapPin className="w-6 h-6" />
          </div>
          <div className="text-center">
            <h3 className="text-xs font-bold text-slate-800">Find Doctor</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Nearby healthcare providers</p>
          </div>
        </button>

        {/* Card 3: Emergency Help */}
        <button
          onClick={() => onTabChange("emergency")}
          className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-red-200 transition-all text-left flex flex-col items-center justify-center space-y-3 cursor-pointer select-none group shadow-sm/50"
        >
          <div className="p-3 bg-rose-50 text-rose-650 rounded-2xl group-hover:scale-105 transition-transform border border-rose-100/50">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="text-center">
            <h3 className="text-xs font-bold text-slate-800">Emergency Help</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">First aid guides</p>
          </div>
        </button>

        {/* Card 4: Pharmacy */}
        <button
          onClick={() => onTabChange("pharmacy")}
          className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-teal-200 transition-all text-left flex flex-col items-center justify-center space-y-3 cursor-pointer select-none group shadow-sm/50"
        >
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl group-hover:scale-105 transition-transform border border-amber-100/50">
            <Pill className="w-6 h-6" />
          </div>
          <div className="text-center">
            <h3 className="text-xs font-bold text-slate-800">Pharmacy</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Medicine delivery</p>
          </div>
        </button>
      </div>

      {/* Main Two-Column Hub Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Column Left: Recent Health Checks */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider font-sans">
              <Activity className="w-4.5 h-4.5 text-[#008080]" />
              Recent Health Checks
            </h3>
            {reports.length > 0 && (
              <button
                onClick={() => onTabChange("reports")}
                className="text-[11px] font-bold text-[#008080] hover:text-teal-600 flex items-center gap-1 transition"
              >
                View all
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="p-6 flex-1 flex flex-col justify-center">
            {reports.length === 0 ? (
              <div className="text-center py-10 px-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-700">No health checks yet</p>
                  <p className="text-[10px] text-slate-400 max-w-[220px] mx-auto leading-relaxed">
                    Analyze active symptom profiles with our advanced virtual diagnostics.
                  </p>
                </div>
                <button
                  onClick={() => onTabChange("symptom-checker")}
                  className="inline-block text-[11px] font-extrabold text-[#008080] hover:underline"
                >
                  Start your first check
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {reports.slice(0, 3).map((rep) => {
                  const mainCond = rep.conditions[0]?.conditionName || "General Symptomatic Evaluation";
                  const mainUrgency = rep.conditions[0]?.urgency?.toUpperCase() || "LOW";
                  
                  return (
                    <div 
                      key={rep.id} 
                      className="p-4 border border-slate-100 rounded-xl bg-slate-50 hover:border-slate-200 transition-all flex items-start justify-between gap-3 group shrink-0"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase border ${
                            mainUrgency === "CRITICAL" || mainUrgency === "HIGH"
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : "bg-teal-50 text-teal-700 border-teal-200"
                          }`}>
                            {mainUrgency}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono">
                            {new Date(rep.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-800 mt-1.5 truncate group-hover:text-[#008080] transition-colors leading-tight">
                          {mainCond}
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 truncate leading-tight">
                          {rep.physiologicalAnalysis}
                        </p>
                      </div>
                      
                      <button
                        onClick={() => onTabChange("reports")}
                        className="p-1.5 rounded-lg bg-white border border-slate-100 text-slate-400 hover:text-[#008080] hover:border-teal-200 shadow-sm transition"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Column Right: Upcoming Reminders */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider font-sans">
              <Clock className="w-4.5 h-4.5 text-[#008080]" />
              Upcoming Reminders
            </h3>
            <button
              onClick={() => onTabChange("reminders")}
              className="text-[11px] font-bold text-[#008080] hover:text-teal-600 flex items-center gap-1 transition"
            >
              Manage
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-center">
            {reminders.length === 0 ? (
              <div className="text-center py-10 px-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-700">No reminders set</p>
                  <p className="text-[10px] text-slate-400 max-w-[220px] mx-auto leading-relaxed">
                    Set up structured pill notifications and specialist consult timers.
                  </p>
                </div>
                <button
                  onClick={onAddQuickReminder}
                  className="inline-block text-[11px] font-extrabold text-[#008080] hover:underline"
                >
                  Add a reminder
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                {visibleReminders.map((rem) => (
                  <div 
                    key={rem.id}
                    className={`p-3.5 border rounded-xl transition-all flex items-center justify-between gap-3 ${
                      rem.taken 
                        ? "bg-slate-50/70 border-slate-150 opacity-60" 
                        : "bg-white border-slate-100 shadow-sm hover:border-teal-150"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={!!rem.taken}
                        onChange={() => onToggleReminder(rem.id)}
                        className="accent-[#008080] w-4 h-4 rounded-md cursor-pointer shrink-0"
                      />
                      <div>
                        <p className={`text-xs font-bold leading-tight ${rem.taken ? "line-through text-slate-405" : "text-slate-800"}`}>
                          {rem.title}
                        </p>
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-medium mt-0.5 font-mono">
                          <Clock className="w-3 h-3 text-slate-300" />
                          <span>{rem.time}</span>
                          {rem.date && <span>• {rem.date}</span>}
                          <span className={`px-1 rounded-sm uppercase tracking-wide text-[8px] font-bold ${
                            rem.type === "appointment" ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "bg-teal-50 text-teal-600 border border-teal-100"
                          }`}>
                            {rem.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Emergency First Aid Banner at Bottom */}
      <div className="bg-rose-50/60 border border-rose-100 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 bg-rose-500 text-white rounded-xl shadow-md shadow-rose-100 shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-[#7c1d1d] uppercase tracking-wider font-sans">Emergency First Aid</h4>
            <p className="text-[11px] text-rose-700/90 mt-1 max-w-2xl leading-relaxed font-sans font-medium">
              Access step-by-step emergency instructions for CPR, cardiac distress choking, hemorrhage arrest, and other critical events. Educate yourself today to safeguard others.
            </p>
          </div>
        </div>
        <button
          onClick={() => onTabChange("emergency")}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl tracking-tight transition shadow-sm shrink-0 self-start md:self-auto"
        >
          View Emergency Guides
        </button>
      </div>

    </div>
  );
}

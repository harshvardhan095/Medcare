import React, { useState } from "react";
import { MetricLog } from "../types";
import { 
  Heart, 
  Activity, 
  Plus, 
  Trash2, 
  Calendar, 
  Weight, 
  LineChart as LineChartIcon,
  Flame,
  ShieldCheck,
  AlertOctagon
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

interface PhysiologicalMetricsProps {
  logs: MetricLog[];
  onAddLog: (log: Omit<MetricLog, "id" | "timestamp">) => void;
  onDeleteLog: (id: string) => void;
}

export default function PhysiologicalMetrics({ logs, onAddLog, onDeleteLog }: PhysiologicalMetricsProps) {
  const [systolic, setSystolic] = useState<number>(120);
  const [diastolic, setDiastolic] = useState<number>(80);
  const [heartRate, setHeartRate] = useState<number>(72);
  const [bloodGlucose, setBloodGlucose] = useState<number>(95);
  const [weight, setWeight] = useState<number>(70);
  
  const [isAdding, setIsAdding] = useState<boolean>(false);

  const handleRegisterLog = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLog({
      systolic,
      diastolic,
      heartRate,
      bloodGlucose,
      weight
    });
    setIsAdding(false);
  };

  // Vitals classifier - Blood pressure
  const getBPClassification = (sys: number, dia: number) => {
    if (sys >= 180 || dia >= 120) {
      return { label: "Hypertensive Crisis", color: "bg-red-500 text-white border-red-600", level: "critical" };
    }
    if (sys >= 140 || dia >= 90) {
      return { label: "Stage 2 Hypertension", color: "bg-orange-500 text-white border-orange-600", level: "high" };
    }
    if ((sys >= 130 && sys <= 139) || (dia >= 80 && dia <= 89)) {
      return { label: "Stage 1 Hypertension", color: "bg-amber-500 text-white border-amber-600", level: "medium" };
    }
    if (sys >= 120 && sys <= 129 && dia < 80) {
      return { label: "Elevated BP", color: "bg-yellow-400 text-slate-900 border-yellow-500", level: "medium" };
    }
    return { label: "Normal BP Range", color: "bg-emerald-500 text-white border-emerald-600", level: "low" };
  };

  const getGlucoseClassification = (gl: number) => {
    if (gl >= 126) {
      return { label: "Diabetic / High Fasting Glucose", color: "text-red-600 font-bold" };
    }
    if (gl >= 100 && gl <= 125) {
      return { label: "Prediabetic Range", color: "text-amber-600 font-bold" };
    }
    return { label: "Normal Fasting Glucose", color: "text-emerald-600 font-bold" };
  };

  const activeVitals = logs[logs.length - 1] || {
    systolic: 120,
    diastolic: 80,
    heartRate: 72,
    bloodGlucose: 95,
    weight: 70,
    timestamp: "N/A"
  };

  const bpStatus = getBPClassification(activeVitals.systolic, activeVitals.diastolic);
  const glucoseStatus = getGlucoseClassification(activeVitals.bloodGlucose);

  const formattedChartData = logs.map(d => ({
    ...d,
    date: new Date(d.timestamp).toLocaleDateString([], { month: "short", day: "numeric" }),
    bp: `${d.systolic}/${d.diastolic}`
  }));

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="physiological-metrics-dashboard">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <LineChartIcon className="w-5 h-5 text-indigo-500" />
            Physiological Vitals Tracker
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Chart heart rates, systolic tension, and glucose responses over time.</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 text-xs font-semibold transition shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          {isAdding ? "Cancel Logging" : "Register Vitals Log"}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleRegisterLog} className="p-6 bg-slate-50/70 border-b border-slate-100 grid grid-cols-2 md:grid-cols-5 gap-4 items-end">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Systolic BP (mmHg)</label>
            <input
              type="number"
              min="70"
              max="250"
              value={systolic}
              onChange={(e) => setSystolic(parseInt(e.target.value) || 120)}
              className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700 font-mono text-center"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Diastolic BP (mmHg)</label>
            <input
              type="number"
              min="40"
              max="150"
              value={diastolic}
              onChange={(e) => setDiastolic(parseInt(e.target.value) || 80)}
              className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700 font-mono text-center"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Heart Rate (bpm)</label>
            <input
              type="number"
              min="30"
              max="220"
              value={heartRate}
              onChange={(e) => setHeartRate(parseInt(e.target.value) || 72)}
              className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700 font-mono text-center"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Glucose (mg/dL)</label>
            <input
              type="number"
              min="40"
              max="600"
              value={bloodGlucose}
              onChange={(e) => setBloodGlucose(parseInt(e.target.value) || 95)}
              className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700 font-mono text-center"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Weight (kg)</label>
            <input
              type="number"
              min="20"
              max="350"
              value={weight}
              onChange={(e) => setWeight(parseInt(e.target.value) || 70)}
              className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700 font-mono text-center"
            />
          </div>

          <div className="col-span-2 md:col-span-1">
            <button
              type="submit"
              className="w-full py-2 bg-slate-800 text-white hover:bg-slate-900 border border-slate-900 rounded-lg text-xs font-semibold transition"
            >
              Submit Vitals
            </button>
          </div>
        </form>
      )}

      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-b border-slate-100">
        {/* Blood pressure hero stat */}
        <div className="p-6 border-r last:border-r-0 border-slate-100 flex items-start gap-4">
          <div className="p-3 bg-rose-50 text-rose-500 rounded-xl">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Blood Pressure</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-bold font-mono text-slate-800">{activeVitals.systolic}/{activeVitals.diastolic}</span>
              <span className="text-[10px] text-slate-400 font-mono">mmHg</span>
            </div>
            <div className="mt-1.5">
              <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold font-sans uppercase border ${bpStatus.color}`}>
                {bpStatus.label}
              </span>
            </div>
          </div>
        </div>

        {/* Heart Rate hero stat */}
        <div className="p-6 border-r last:border-r-0 border-slate-100 flex items-start gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-500 rounded-xl">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Resting Heart Rate</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-bold font-mono text-slate-800">{activeVitals.heartRate}</span>
              <span className="text-[10px] text-slate-400 font-mono">bpm</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5 leading-tight">
              {activeVitals.heartRate >= 60 && activeVitals.heartRate <= 100 
                ? "✓ Rest heart-rate is clinically normal" 
                : "⚠️ Unusually low or high resting beat"}
            </p>
          </div>
        </div>

        {/* Glucose hero stat */}
        <div className="p-6 border-r last:border-r-0 border-slate-100 flex items-start gap-4">
          <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Fasting Glucose</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-bold font-mono text-slate-800">{activeVitals.bloodGlucose}</span>
              <span className="text-[10px] text-slate-400 font-mono">mg/dL</span>
            </div>
            <p className={`text-[10px] mt-1.5 leading-tight ${glucoseStatus.color}`}>
              {glucoseStatus.label}
            </p>
          </div>
        </div>

        {/* Weight hero stat */}
        <div className="p-6 border-r last:border-r-0 border-slate-100 flex items-start gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl">
            <Weight className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Body Mass Index WT</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-bold font-mono text-slate-800">{activeVitals.weight}</span>
              <span className="text-[10px] text-slate-400 font-mono">kg</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5 leading-tight">
              Track to evaluate insulin resilience & tissue strain.
            </p>
          </div>
        </div>
      </div>

      {/* Main Charts area */}
      <div className="p-6 space-y-6">
        <div>
          <h4 className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-4 flex items-center gap-1">
            <Calendar className="w-4 h-4 text-indigo-400" />
            Historic Blood Pressure & Heart Rate Trends
          </h4>
          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={formattedChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} domain={[40, 200]} tickLine={false} />
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                <Line 
                  name="Systolic (mmHg)" 
                  type="monotone" 
                  dataKey="systolic" 
                  stroke="#ef4444" 
                  strokeWidth={2} 
                  activeDot={{ r: 6 }} 
                />
                <Line 
                  name="Diastolic (mmHg)" 
                  type="monotone" 
                  dataKey="diastolic" 
                  stroke="#3b82f6" 
                  strokeWidth={2} 
                />
                <Line 
                  name="Heart Rate (bpm)" 
                  type="monotone" 
                  dataKey="heartRate" 
                  stroke="#6366f1" 
                  strokeWidth={1.5} 
                  strokeDasharray="4 4" 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Historial Log table list */}
        <div>
          <h4 className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-3 text-slate-400">
            Recorded Vitals Logs
          </h4>
          <div className="border border-slate-100 rounded-xl overflow-hidden overflow-x-auto max-h-[160px] scrollbar-thin">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-100">
                <tr>
                  <th className="p-3">Logged Stamp</th>
                  <th className="p-3">Blood Pressure</th>
                  <th className="p-3">Heart Rate</th>
                  <th className="p-3">Glucose</th>
                  <th className="p-3">Weight</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.slice().reverse().map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-3 text-slate-500 font-mono">{new Date(log.timestamp).toLocaleDateString()} {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                    <td className="p-3 font-semibold text-slate-800 font-mono">{log.systolic}/{log.diastolic} <span className="text-[10px] text-slate-400 font-normal ml-1">mmHg</span></td>
                    <td className="p-3 font-mono">{log.heartRate} <span className="text-[10px] text-slate-400">bpm</span></td>
                    <td className="p-3 font-mono">{log.bloodGlucose} <span className="text-[10px] text-slate-400">mg/dL</span></td>
                    <td className="p-3 font-mono">{log.weight} <span className="text-[10px] text-slate-400">kg</span></td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => onDeleteLog(log.id)}
                        disabled={logs.length === 1}
                        className={`p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50/50 transition-colors ${
                          logs.length === 1 ? "opacity-30 cursor-not-allowed" : ""
                        }`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

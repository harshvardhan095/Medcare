import React, { useState } from "react";
import { Reminder } from "./DashboardOverview";
import { Clock, Plus, Trash2, Check, Bell, BellOff, Calendar } from "lucide-react";

interface RemindersTabProps {
  reminders: Reminder[];
  onAddReminder: (reminder: Omit<Reminder, "id" | "taken">) => void;
  onToggleReminder: (id: string) => void;
  onDeleteReminder: (id: string) => void;
}

export default function RemindersTab({
  reminders,
  onAddReminder,
  onToggleReminder,
  onDeleteReminder
}: RemindersTabProps) {
  
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newType, setNewType] = useState<"medication" | "appointment">("medication");
  
  const [notificationsOn, setNotificationsOn] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTime) return;

    onAddReminder({
      title: newTitle.trim(),
      time: convertTo12HourFormat(newTime),
      date: newDate ? new Date(newDate).toLocaleDateString([], { month: "short", day: "numeric" }) : undefined,
      type: newType
    });

    setNewTitle("");
    setNewTime("");
    setNewDate("");
  };

  const convertTo12HourFormat = (time24: string): string => {
    const [hoursStr, minutesStr] = time24.split(":");
    let hours = parseInt(hoursStr, 10);
    const minutes = minutesStr;
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    return `${hours}:${minutes} ${ampm}`;
  };

  return (
    <div className="space-y-6" id="reminders-tab-root">
      
      {/* Mini notification center mock toggler */}
      <div className="bg-white p-4.5 border border-slate-100 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl transition-colors ${notificationsOn ? "bg-teal-50 text-[#008080]" : "bg-slate-100 text-slate-400"}`}>
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Browser Medical Notifications</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">Toggle live dashboard alert prompts for daily prescriptions</p>
          </div>
        </div>
        <button
          onClick={() => setNotificationsOn(!notificationsOn)}
          className={`px-3 py-1.5 rounded-lg border text-[10.5px] font-bold transition ${
            notificationsOn 
              ? "bg-teal-50 hover:bg-teal-100 border-teal-200 text-[#008080]" 
              : "bg-white hover:bg-slate-50 border-slate-200 text-slate-600"
          }`}
        >
          {notificationsOn ? "Active Notifications" : "Muted"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: List existing reminders */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Clock className="w-4.5 h-4.5 text-[#008080]" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Active Schedule list</h3>
          </div>

          {reminders.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-2 select-none">
              <Clock className="w-9 h-9 mx-auto opacity-20" />
              <p className="text-xs font-bold text-slate-650">No reminders registered yet</p>
              <p className="text-[10px] text-slate-401">Create clinical alarms using the form helper on the right.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {reminders.map((rem) => (
                <div 
                  key={rem.id}
                  className={`p-3.5 border rounded-xl flex items-center justify-between gap-3 transition-all ${
                    rem.taken 
                      ? "bg-slate-50/70 border-slate-150 opacity-60" 
                      : "bg-white border-slate-100 hover:border-teal-150 shadow-sm/50"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={!!rem.taken}
                      onChange={() => onToggleReminder(rem.id)}
                      className="accent-[#008080] w-4.5 h-4.5 rounded-md cursor-pointer shrink-0"
                    />
                    <div className="min-w-0">
                      <p className={`text-xs font-bold truncate leading-tight ${rem.taken ? "line-through text-slate-400" : "text-slate-800"}`} title={rem.title}>
                        {rem.title}
                      </p>
                      
                      <div className="flex items-center gap-1.5 text-[9.5px] text-slate-400 mt-1 font-mono leading-none">
                        <Clock className="w-3 h-3 text-slate-300" />
                        <span>{rem.time}</span>
                        {rem.date && <span>• {rem.date}</span>}
                        <span className={`px-1 rounded uppercase font-bold text-[8px] tracking-wide ${
                          rem.type === "appointment" ? "bg-indigo-50 text-indigo-700 border border-indigo-100" : "bg-teal-50 text-teal-750 border border-teal-100"
                        }`}>
                          {rem.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteReminder(rem.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Add Reminder Form */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Plus className="w-4.5 h-4.5 text-[#008080]" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Schedule Reminder</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Reminder Task / Pill Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Paracetamol 500mg, GP Consult..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block font-sans">Time</label>
                <input
                  type="time"
                  required
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg text-slate-700 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Date (Optional)</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg text-slate-705 font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Category</label>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewType("medication")}
                  className={`py-2 px-3 border rounded-xl text-xs font-bold transition text-center ${
                    newType === "medication"
                      ? "bg-teal-50 border-teal-200 text-[#008080]"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Pill Care
                </button>
                <button
                  type="button"
                  onClick={() => setNewType("appointment")}
                  className={`py-2 px-3 border rounded-xl text-xs font-bold transition text-center ${
                    newType === "appointment"
                      ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                      : "bg-white border-slate-200 text-slate-650 hover:bg-slate-50"
                  }`}
                >
                  Consult
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#008080] hover:bg-teal-600 text-white text-xs font-bold rounded-xl transition shadow-sm"
            >
              Configure Alarm
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}

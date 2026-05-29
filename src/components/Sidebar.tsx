import React from "react";
import { 
  Heart, 
  LayoutDashboard, 
  Stethoscope, 
  MapPin, 
  AlertTriangle, 
  Pill, 
  LineChart, 
  Clock, 
  FolderHeart, 
  UserCircle 
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: any) => void;
  reportsCount: number;
  remindersCount: number;
}

export default function Sidebar({ 
  activeTab, 
  onTabChange, 
  reportsCount, 
  remindersCount 
}: SidebarProps) {
  
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "symptom-checker", label: "Symptom Checker", icon: Stethoscope },
    { id: "find-healthcare", label: "Find Healthcare", icon: MapPin },
    { id: "emergency", label: "Emergency", icon: AlertTriangle, alert: true },
    { id: "pharmacy", label: "Pharmacy", icon: Pill },
    { id: "medical-tools", label: "Medical Tools", icon: LineChart },
    { id: "reminders", label: "Reminders", icon: Clock, badge: remindersCount > 0 ? remindersCount : undefined },
    { id: "reports", label: "Reports", icon: FolderHeart, badge: reportsCount > 0 ? reportsCount : undefined },
    { id: "profile", label: "Profile", icon: UserCircle }
  ];

  return (
    <aside className="w-68 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0 shrink-0" id="medcare-sidebar">
      {/* Brand Logo Section */}
      <div className="p-6 border-b border-slate-100 flex items-center gap-2.5">
        <div className="p-2 bg-teal-50 text-teal-600 rounded-xl border border-teal-100">
          <Heart className="w-5 h-5 text-[#008080]" fill="none" />
        </div>
        <div>
          <span className="font-serif text-xl font-bold text-slate-800 tracking-tight flex items-center">
            Med<span className="text-[#008080]">Care</span>
          </span>
          <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Health Companion</p>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive 
                  ? "bg-[#008080] text-white shadow-sm" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${
                  isActive ? "text-white" : item.alert ? "text-rose-500" : "text-slate-400"
                }`} />
                <span>{item.label}</span>
              </div>
              
              {item.badge !== undefined && (
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                  isActive ? "bg-white/20 text-white" : "bg-teal-50 text-teal-700 border border-teal-100"
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Information Footer */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 p-2 bg-white border border-slate-150 rounded-xl shadow-sm">
          <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-white font-mono font-bold text-sm">
            N
          </div>
          <div>
            <h5 className="text-[11px] font-bold text-slate-800 leading-tight">User</h5>
            <p className="text-[9px] text-[#008080] font-mono leading-none tracking-tight">Active Patient</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

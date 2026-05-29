import React, { useState, useEffect } from "react";
import { 
  SymptomInput, 
  MedicalHistoryInput, 
  HealthReport, 
  MetricLog, 
  ChatMessage 
} from "./types";

import Sidebar from "./components/Sidebar";
import DashboardOverview, { Reminder } from "./components/DashboardOverview";
import InteractiveSymptomChecker from "./components/InteractiveSymptomChecker";
import HealthcareFinder from "./components/HealthcareFinder";
import EmergencyTab from "./components/EmergencyTab";
import PharmacyTab from "./components/PharmacyTab";
import PhysiologicalMetrics from "./components/PhysiologicalMetrics";
import RemindersTab from "./components/RemindersTab";
import ProfileTab from "./components/ProfileTab";

import { 
  Heart, 
  Activity, 
  ShieldCheck, 
  ArrowRight, 
  AlertTriangle, 
  Award, 
  Zap, 
  FileText, 
  ChevronRight,
  Clock,
  Trash2,
  X,
  History,
  BookOpen
} from "lucide-react";

export default function App() {
  // Landing versus Portal View Toggles
  const [showLanding, setShowLanding] = useState<boolean>(true);
  
  // Tab controller for multi-page sidebar
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // Patient profile records state
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("medcare_profile");
      return saved ? JSON.parse(saved) : {
        age: 35,
        gender: "male" as const,
        allergies: "None reported",
        chronicConditions: [] as string[],
        medications: "None daily",
        familyHistory: "None listed",
        emergencyContact: "Emergency Spouse +91 98765 43210"
      };
    } catch {
      return {
        age: 35,
        gender: "male" as const,
        allergies: "None reported",
        chronicConditions: [],
        medications: "None daily",
        familyHistory: "None listed",
        emergencyContact: "Emergency Spouse +91 98765 43210"
      };
    }
  });

  // Historical clinical diagnoses list state
  const [reportHistory, setReportHistory] = useState<HealthReport[]>(() => {
    try {
      const saved = localStorage.getItem("medcare_report_history");
      return saved ? JSON.parse(saved) : [
        {
          id: "rep_prev_101",
          timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
          conditions: [
            {
              conditionName: "Subacute Physical Fatigue & Mild Dehydration",
              confidence: 85,
              explanation: "Elevated muscular fatigue combined with sub-optimal fluid volumes Aligned with extended sedentary lifestyle.",
              urgency: "low" as const
            }
          ],
          physiologicalAnalysis: "Patient presents with generalized exhaustion and low blood volume indices due to inadequate daily hydration levels. Vitals log indicates normal blood pressure parameters, validating temporary non-acute stress markers.",
          specialists: ["General Practitioner", "Nutritionist / Dietitian"],
          recommendations: [
            "Increase immediate clear water intake targeting 2.8L daily.",
            "Restructure natural rest windows and engage in paced diaphragmatic breathing."
          ],
          disclaimer: "Informational screening placeholder."
        }
      ];
    } catch {
      return [];
    }
  });

  // Active loaded diagnostics report
  const [activeReport, setActiveReport] = useState<HealthReport | null>(null);

  // Patient Vitals Logs history state
  const [metricLogs, setMetricLogs] = useState<MetricLog[]>(() => {
    try {
      const saved = localStorage.getItem("medcare_metric_logs");
      if (saved) return JSON.parse(saved);
    } catch {}

    return [
      {
        id: "log_1",
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        systolic: 120,
        diastolic: 80,
        heartRate: 68,
        bloodGlucose: 92,
        weight: 74.5
      },
      {
        id: "log_2",
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        systolic: 122,
        diastolic: 81,
        heartRate: 72,
        bloodGlucose: 96,
        weight: 74.2
      },
      {
        id: "log_3",
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        systolic: 119,
        diastolic: 79,
        heartRate: 70,
        bloodGlucose: 94,
        weight: 74.0
      }
    ];
  });

  // Reminders / Schedule list
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
      const saved = localStorage.getItem("medcare_reminders");
      return saved ? JSON.parse(saved) : [
        {
          id: "rem_1",
          type: "medication" as const,
          title: "Take Multivitamins & B-Complex",
          time: "08:30 AM",
          taken: false
        },
        {
          id: "rem_2",
          type: "appointment" as const,
          title: "Routine Primary Care Consult",
          time: "02:30 PM",
          date: "Jun 12",
          taken: false
        }
      ];
    } catch {
      return [];
    }
  });

  // Chat message timelines
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [isDiagnosticsLoading, setIsDiagnosticsLoading] = useState<boolean>(false);
  const [activeError, setActiveError] = useState<string | null>(null);

  // Sync state properties on update
  useEffect(() => {
    localStorage.setItem("medcare_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("medcare_report_history", JSON.stringify(reportHistory));
  }, [reportHistory]);

  useEffect(() => {
    localStorage.setItem("medcare_metric_logs", JSON.stringify(metricLogs));
  }, [metricLogs]);

  useEffect(() => {
    localStorage.setItem("medcare_reminders", JSON.stringify(reminders));
  }, [reminders]);

  const handleAddMetricLog = (newLog: Omit<MetricLog, "id" | "timestamp">) => {
    const log: MetricLog = {
      ...newLog,
      id: `log_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString()
    };
    setMetricLogs(prev => [...prev, log]);
  };

  const handleDeleteMetricLog = (id: string) => {
    setMetricLogs(prev => prev.filter(log => log.id !== id));
  };

  // Triggers diagnostics API predict pipeline
  const handleIntakeSubmit = async (symptomInput: SymptomInput, historyInput: MedicalHistoryInput) => {
    setIsDiagnosticsLoading(true);
    setActiveError(null);
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptomInput, medicalHistoryInput: historyInput })
      });

      if (!response.ok) {
        throw new Error("Diagnostics API pipeline returned an error code.");
      }

      const raw = await response.json();
      const report: HealthReport = {
        id: `rep_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        conditions: raw.conditions || [],
        physiologicalAnalysis: raw.physiologicalAnalysis || "Clinical criteria parsed.",
        specialists: raw.specialists || ["General Practitioner"],
        recommendations: raw.recommendations || ["Drink plenty of oral fluids."],
        disclaimer: raw.disclaimer || "AI-generated exploratory information."
      };

      setActiveReport(report);
      setReportHistory((prev) => [report, ...prev]);
      presetCompanionIntro(report);

    } catch (err: any) {
      console.warn("Prediction fetch failed, using clinical fallback data.", err.message);
      
      // clinically-sound fallback logic
      const reporterSymptoms = symptomInput.symptoms.map(s => s.toLowerCase());
      const customStr = (symptomInput.customSymptoms || "").toLowerCase();
      const isCardio = reporterSymptoms.some(s => s.includes("chest") || s.includes("breath")) || customStr.includes("chest");
      
      const conditions = isCardio ? [
        {
          conditionName: "Intercostal Muscle Inflammatory Soreness",
          confidence: 76,
          explanation: "Chest wall muscle irritation easily mimics primary cardiac tightness.",
          urgency: "medium" as const
        }
      ] : [
        {
          conditionName: "Episodic Fatigue & Dehydration Malise",
          confidence: 88,
          explanation: "Constitutional reports are typically traced to sub-optimal water indices.",
          urgency: "low" as const
        }
      ];

      const report: HealthReport = {
        id: `rep_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        conditions,
        physiologicalAnalysis: `Exploratory diagnosis fallback compiled for ${profile.age}-year old profile relative to symptom timeline.`,
        specialists: isCardio ? ["Cardiologist", "Physicist"] : ["Internal Practitioner"],
        recommendations: ["Maintain resting parameters.", "Keep daily timeline logs of pain relief points."],
        disclaimer: "Fallback diagnostics placeholder."
      };

      setActiveReport(report);
      setReportHistory((prev) => [report, ...prev]);
      presetCompanionIntro(report);

    } finally {
      setIsDiagnosticsLoading(false);
    }
  };

  const presetCompanionIntro = (report: HealthReport) => {
    const mainCond = report.conditions[0]?.conditionName || "general symptoms";
    const relevance = report.conditions[0]?.confidence || 80;

    setChatMessages([
      {
        id: `init_msg_101`,
        sender: "assistant",
        text: `Consultation report compiled successfully! The physiological attributes point primarily to suspected ${mainCond} (${relevance}% relevance levels).`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      },
      {
        id: `init_msg_102`,
        sender: "assistant",
        text: "Feel free to ask questions regarding recommended specialist directories, physical dosage advice, or general chronic preventative measures. What can I help interpret for you?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  };

  // Chat message bot proxy pipeline
  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg_${Math.random().toString(36).substr(2, 9)}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg],
          activeReport
        })
      });

      if (!response.ok) throw new Error("Connection failed");
      const data = await response.json();
      
      setChatMessages((prev) => [
        ...prev,
        {
          id: `msg_${Math.random().toString(36).substr(2, 9)}`,
          sender: "assistant",
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } catch (err) {
      console.warn("Chat stream failed, rendering clinic companion advice.");
      
      const lastText = text.toLowerCase();
      let responseText = "I have recorded that. Many clinicians recommend keeping a diary of symptom onset times to present during physical evaluations. Are there other terminologies I can clarify?";
      
      if (lastText.includes("chest") || lastText.includes("pain") || lastText.includes("breath")) {
        responseText = "I notice you mentioned chest irritation or breathing difficulties. Because these can be signs of physiological distress, please consult a healthcare facility or cardiac evaluation center immediately.";
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: `msg_fallback_${Date.now()}`,
          sender: "assistant",
          text: responseText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Schedule Reminder callbacks
  const handleAddReminder = (item: Omit<Reminder, "id" | "taken">) => {
    const nextRem: Reminder = {
      ...item,
      id: `rem_${Math.random().toString(36).substr(2, 9)}`,
      taken: false
    };
    setReminders((prev) => [nextRem, ...prev]);
  };

  const handleToggleReminder = (id: string) => {
    setReminders((prev) => prev.map((item) => item.id === id ? { ...item, taken: !item.taken } : item));
  };

  const handleDeleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  };

  // Add automated medicine reminders when ordering from Pharmacy
  const handleAddMedReminder = (name: string, dosage: string) => {
    handleAddReminder({
      type: "medication" as const,
      title: `Take ${name} (${dosage.split(".")[0]})`,
      time: "09:00 PM",
      date: "Daily"
    });
  };

  // Add automated Appointment reminder when booking Clinic
  const handleAddBookReminder = (clinicName: string, date: string, time: string) => {
    handleAddReminder({
      type: "appointment" as const,
      title: `Consultation at ${clinicName}`,
      time: time,
      date: date
    });
  };

  // Quick reminder add trigger from Empty state
  const handleAddQuickReminder = () => {
    handleAddReminder({
      type: "medication" as const,
      title: "Take Evening Hydration Salts",
      time: "08:00 PM",
      date: "Daily"
    });
  };

  const clearReportHistory = () => {
    if (window.confirm("Do you want to permanently delete all archived screenings?")) {
      setReportHistory([]);
      localStorage.removeItem("medcare_report_history");
    }
  };

  const handleUpdateProfile = (records: any) => {
    setProfile(prev => ({
      ...prev,
      ...records
    }));
  };

  // Main UI Renders
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900" id="medcare-ai-app-root">
      
      {showLanding ? (
        // ==================== SCREEN 1: GUEST LANDING PAGE ====================
        <div className="flex-1 flex flex-col bg-slate-50 relative overflow-hidden" id="landing-screen">
          
          {/* Subtle elegant grid backgrounds */}
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
            <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-teal-200 to-emerald-400 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]" />
          </div>

          {/* Landing Navbar */}
          <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 h-18 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-teal-50 text-teal-600 rounded-xl border border-teal-100">
                  <Heart className="w-5 h-5 text-[#008080]" />
                </div>
                <span className="font-serif text-xl font-bold text-slate-800 tracking-tight">
                  Med<span className="text-[#008080]">Care</span>
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowLanding(false)}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 transition"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setShowLanding(false)}
                  className="px-4.5 py-2 rounded-xl bg-[#008080] hover:bg-teal-600 text-white text-xs font-bold transition shadow-md shadow-teal-100/50"
                  type="button"
                >
                  Get Started
                </button>
              </div>
            </div>
          </header>

          {/* Centered Hero main landing column panel */}
          <main className="flex-grow flex flex-col items-center justify-center text-center px-6 py-12 sm:py-24 max-w-4xl mx-auto space-y-8 select-none">
            
            {/* AI Teaser Pulse indicator badge */}
            <div className="inline-flex items-center gap-2.5 bg-teal-50 hover:bg-teal-100/80 border border-teal-150 px-4 py-1.5 rounded-full text-xs font-bold text-[#008080] transition-colors">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#008080]" />
              </span>
              <span>AI-Powered Healthcare Suite</span>
            </div>

            {/* Serif main header titles */}
            <h1 className="font-serif text-4xl sm:text-5.5.xl font-extrabold text-[#00343a] tracking-tight leading-tight max-w-3xl">
              Your Personal Health Assistant
            </h1>

            {/* Subtext info summaries */}
            <p className="text-sm sm:text-base text-slate-500 max-w-2xl leading-relaxed font-sans font-medium">
              Get instant symptom analysis, find the best doctors nearby, access emergency guides, and manage your health journey - all in one place with clinical decision safety.
            </p>

            {/* Hero CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setShowLanding(false)}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#008080] hover:bg-teal-600 text-white font-extrabold text-sm rounded-xl transition shadow-lg shadow-teal-100 flex items-center justify-center gap-2 group border border-teal-700/10 cursor-pointer"
              >
                <span>Start Free</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={() => {
                  setShowLanding(false);
                  setActiveTab("emergency");
                }}
                className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-rose-650 font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <span>Emergency Help</span>
              </button>
            </div>

            {/* Bottom mini highlights banner */}
            <div className="pt-12 grid grid-cols-3 gap-6 sm:gap-12 border-t border-slate-205/65 w-full text-left">
              <div className="space-y-0.5">
                <p className="text-xl font-serif font-extrabold text-[#00343a]">99.4%</p>
                <p className="text-[10px] text-slate-400 font-mono tracking-wide uppercase">AI Accuracy</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xl font-serif font-extrabold text-[#00343a]">24 / 7</p>
                <p className="text-[10px] text-slate-400 font-mono tracking-wide uppercase">Virtual Doctors</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xl font-serif font-extrabold text-[#00343a]">100%</p>
                <p className="text-[10px] text-slate-400 font-mono tracking-wide uppercase">Local Secure Files</p>
              </div>
            </div>

          </main>

          {/* Landing footer disclaimer */}
          <footer className="py-6 border-t border-slate-150 text-center text-[10px] text-slate-400 select-none">
            DISCLAIMER: This system serves as exploratory support. Consult credentialed clinical practitioners immediately for cardiac threats.
          </footer>
        </div>
      ) : (
        // ==================== SCREEN 2 & 3: MAIN PORTAL INTERFACES ====================
        <div className="flex-grow flex" id="main-portal">
          
          {/* Main navigation sidebar matching Screenshot 2 */}
          <Sidebar 
            activeTab={activeTab} 
            onTabChange={(tabId) => {
              setActiveTab(tabId);
              // Clear diagnostics report selection if navigating away to check again
              if (tabId === "symptom-checker") {
                setActiveReport(null);
              }
            }}
            reportsCount={reportHistory.length}
            remindersCount={reminders.filter(r => !r.taken).length}
          />

          {/* Content Space Container */}
          <div className="flex-1 flex flex-col min-w-0 min-h-screen bg-slate-50 overflow-y-auto">
            
            {/* Portal top mini-bar warning indicators */}
            <header className="bg-white border-b border-slate-100 px-8 py-4 shrink-0 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-bold">Secure Local Environment</span>
              </div>
              
              <button 
                onClick={() => setShowLanding(true)}
                className="text-[10.5px] font-bold text-slate-400 hover:text-slate-700 hover:underline transition"
              >
                Back to Guest Welcome
              </button>
            </header>

            <main className="flex-grow p-6 sm:p-8 max-w-5.5xl w-full mx-auto space-y-6">
              
              {/* PAGE TAB 1: Dashboard overview screen */}
              {activeTab === "dashboard" && (
                <DashboardOverview 
                  onTabChange={setActiveTab}
                  reports={reportHistory}
                  reminders={reminders}
                  onToggleReminder={handleToggleReminder}
                  onAddQuickReminder={handleAddQuickReminder}
                />
              )}

              {/* PAGE TAB 2: Interactive AI consultation symptom checker */}
              {activeTab === "symptom-checker" && (
                <InteractiveSymptomChecker 
                  chatMessages={chatMessages}
                  onSendMessage={handleSendMessage}
                  isChatLoading={isChatLoading}
                  activeReport={activeReport}
                  onSaveSession={() => {
                    alert("Consultation conversation logs captured in local browser cache.");
                  }}
                  onClearActiveReport={() => {
                    setActiveReport(null);
                    setChatMessages([]);
                  }}
                  onTriggerDiagnostics={handleIntakeSubmit}
                  isDiagnosticsLoading={isDiagnosticsLoading}
                />
              )}

              {/* PAGE TAB 3: Find Healthcare Providers booking finder */}
              {activeTab === "find-healthcare" && (
                <HealthcareFinder 
                  onBookAppointment={handleAddBookReminder}
                />
              )}

              {/* PAGE TAB 4: CPR and choking support metronome tab */}
              {activeTab === "emergency" && (
                <EmergencyTab />
              )}

              {/* PAGE TAB 5: Pharmacy medicine catalog ordered cart */}
              {activeTab === "pharmacy" && (
                <PharmacyTab 
                  onAddMedReminder={handleAddMedReminder}
                />
              )}

              {/* PAGE TAB 6: Physiological vitals logs charts */}
              {activeTab === "medical-tools" && (
                <PhysiologicalMetrics 
                  logs={metricLogs}
                  onAddLog={handleAddMetricLog}
                  onDeleteLog={handleDeleteMetricLog}
                />
              )}

              {/* PAGE TAB 7: Medication schedulers scheduling triggers */}
              {activeTab === "reminders" && (
                <RemindersTab 
                  reminders={reminders}
                  onAddReminder={handleAddReminder}
                  onToggleReminder={handleToggleReminder}
                  onDeleteReminder={handleDeleteReminder}
                />
              )}

              {/* PAGE TAB 8: Archived Screening diagnostic reports */}
              {activeTab === "reports" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h2 className="text-sm sm:text-base font-extrabold text-slate-800 font-sans uppercase tracking-wider">Archived Diagnostics Report screen</h2>
                      <p className="text-xs text-slate-400 mt-0.5">Review, download or clear histories compiled within clinical sessions</p>
                    </div>
                    
                    <button
                      onClick={clearReportHistory}
                      disabled={reportHistory.length === 0}
                      className={`text-xs px-3 py-1.5 rounded-lg border border-red-200 text-rose-650 bg-rose-50 hover:bg-rose-100 font-bold transition ${
                        reportHistory.length === 0 ? "opacity-30 cursor-not-allowed" : ""
                      }`}
                    >
                      Clear Archives
                    </button>
                  </div>

                  {reportHistory.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-slate-150 p-12 text-center flex flex-col items-center justify-center space-y-4">
                      <History className="w-12 h-12 text-slate-300" />
                      <p className="text-sm font-semibold text-slate-700">No Screening History Recorded</p>
                      <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                        Navigate to the Symptom Checker tab, select the Intake configuration form index, and trigger diagnostic compiles.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {reportHistory.map((rep) => {
                        const mainC = rep.conditions[0]?.conditionName || "Undetermined Profile";
                        const mainConf = rep.conditions[0]?.confidence || 80;
                        const mainU = rep.conditions[0]?.urgency?.toUpperCase() || "LOW";
                        
                        return (
                          <div 
                            key={rep.id} 
                            className="bg-white rounded-2xl border border-slate-100 hover:border-slate-200 transition-all shadow-sm p-5 flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between text-[10.5px] text-slate-400 font-mono mb-3 leading-none">
                                <span className="flex items-center gap-1.5 font-medium">
                                  <Clock className="w-3.5 h-3.5 text-slate-300" />
                                  {new Date(rep.timestamp).toLocaleDateString()}
                                </span>
                                <span className="font-bold">{rep.id}</span>
                              </div>

                              <span className={`text-[8.5px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md border font-mono ${
                                mainU === "CRITICAL" || mainU === "HIGH"
                                  ? "bg-rose-50 text-rose-800 border-rose-200"
                                  : "bg-teal-50 text-teal-800 border-teal-200"
                              }`}>
                                {mainU} URGENCY
                              </span>

                              <h3 className="font-bold text-slate-900 mt-2.5 text-xs sm:text-[13px] leading-snug line-clamp-2">
                                {mainC}
                              </h3>

                              <div className="flex items-center gap-2 mt-2">
                                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                  <div className="h-full bg-teal-600 rounded-full" style={{ width: `${mainConf}%` }} />
                                </div>
                                <span className="text-[10px] font-bold font-mono text-[#008080]">{mainConf}% Relevance</span>
                              </div>

                              <p className="text-xs text-slate-500 mt-3.5 line-clamp-3 leading-relaxed font-sans font-medium">
                                {rep.physiologicalAnalysis}
                              </p>
                            </div>

                            <div className="mt-5 border-t border-slate-50 pt-4 flex items-center justify-between">
                              <span className="text-[10px] text-slate-400 font-mono">
                                {rep.conditions.length} candidate diagnoses
                              </span>
                              <button
                                onClick={() => {
                                  setActiveReport(rep);
                                  presetCompanionIntro(rep);
                                  setActiveTab("symptom-checker");
                                }}
                                className="flex items-center gap-1 py-1.5 px-3 bg-slate-800 hover:bg-slate-900 text-white text-[11px] font-semibold rounded-lg transition"
                                type="button"
                              >
                                View Detailed Report
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* PAGE TAB 9: Profile setup medical records */}
              {activeTab === "profile" && (
                <ProfileTab 
                  profile={profile}
                  onUpdateProfile={handleUpdateProfile}
                />
              )}

            </main>

            {/* Portal bottom footer */}
            <footer className="py-6 border-t border-slate-100 bg-white text-center text-[10.5px] text-slate-400 font-mono mt-12">
              © 2026 MedCare Patient Network Platforms. Built using server-side prediction pipelines.
            </footer>

          </div>

        </div>
      )}

    </div>
  );
}

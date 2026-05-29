import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, HealthReport } from "../types";
import { 
  Bot, 
  User, 
  Clock, 
  Send, 
  AlertTriangle, 
  CheckCircle, 
  FileText, 
  Sparkles, 
  UserCheck,
  Stethoscope,
  Info,
  ShieldAlert,
  Save,
  Brain,
  Download,
  Printer,
  X,
  History
} from "lucide-react";
import ClinicalInputForm from "./ClinicalInputForm";
import ReportViewer from "./ReportViewer";

interface InteractiveSymptomCheckerProps {
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isChatLoading: boolean;
  activeReport: HealthReport | null;
  onSaveSession: () => void;
  onClearActiveReport: () => void;
  onTriggerDiagnostics: (symptomInput: any, historyInput: any) => void;
  isDiagnosticsLoading: boolean;
}

export default function InteractiveSymptomChecker({
  chatMessages,
  onSendMessage,
  isChatLoading,
  activeReport,
  onSaveSession,
  onClearActiveReport,
  onTriggerDiagnostics,
  isDiagnosticsLoading
}: InteractiveSymptomCheckerProps) {
  
  const [inputText, setInputText] = useState("");
  const [mode, setMode] = useState<"chat" | "intake">("chat");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const localQuickSymptoms = [
    "Headache", "Fever", "Cough", "Fatigue", 
    "Nausea", "Chest pain", "Difficulty breathing", "Dizziness"
  ];

  const emergencySigns = [
    "Crushing pressure or central compression in chest",
    "Extreme, sudden difficulty drawing breath",
    "Sudden weakness, facial droop, or arm drift",
    "Severe, sudden loss of vision or coordination",
    "Uncontrollable hemorrhagic blood loss"
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  const handlePulsePill = (sym: string) => {
    onSendMessage(`I am experiencing ${sym.toLowerCase()}`);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  return (
    <div className="space-y-6" id="interactive-symptom-checker-root">
      
      {/* Prominent Disclaimer Bar as shown in Screenshot 3 */}
      <div className="bg-amber-50/80 border border-amber-100 rounded-2xl p-4.5 flex gap-3 text-xs text-amber-800" id="prominent-caution-banner">
        <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold">Disclaimer:</p>
          <p className="opacity-90 leading-relaxed">
            This AI assistant provides general health information only. It does not replace professional medical advice, diagnosis, or treatment. For emergencies, call your local emergency number immediately.
          </p>
        </div>
      </div>

      {activeReport ? (
        // Active Clinical Diagnosis Report Viewer
        <div className="space-y-6 animate-fade-in" id="report-view-container">
          <div className="flex items-center justify-between bg-white px-5 py-3 border border-slate-100 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-bold text-slate-700">Differential Diagnosis Compiled Successfully</p>
            </div>
            <button
              onClick={onClearActiveReport}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-100 transition"
            >
              Close & Assessment Intake
            </button>
          </div>

          <ReportViewer 
            report={activeReport} 
            onDownloadText={() => {
              let text = `======================================================\n`;
              text += `          MEDCARE AI CLINICAL REPORT\n`;
              text += `======================================================\n`;
              text += `Report ID: ${activeReport.id}\n`;
              text += `Timestamp: ${new Date(activeReport.timestamp).toLocaleString()}\n\n`;
              text += `DIFFERENTIAL CANDIDATES:\n`;
              activeReport.conditions.forEach((c) => {
                text += `- [${c.urgency.toUpperCase()}] ${c.conditionName} (${c.confidence}% Relevance)\n`;
                text += `  Explanation: ${c.explanation}\n\n`;
              });
              text += `PATHOPHYSIOLOGICAL ANALYSIS:\n${activeReport.physiologicalAnalysis}\n\n`;
              text += `RECOMMENDED DEPARTMENTS / SPECIALISTS:\n`;
              activeReport.specialists.forEach(s => text += `- ${s}\n`);
              text += `\nRECOMMENDED SELF-CARE HOME ACTIONS:\n`;
              activeReport.recommendations.forEach((r, i) => text += `${i + 1}. ${r}\n`);
              text += `\n======================================================\n`;
              text += `DISCLAIMER:\nThis is an AI screening result. Always consult with a direct physical clinician for validating diagnostics and treatment paths.\n`;
              text += `======================================================\n`;

              const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = `medcare_assessment_${activeReport.id}.txt`;
              link.click();
              URL.revokeObjectURL(url);
            }} 
          />
        </div>
      ) : (
        // Consultation Workspace Toggle Controls (Chat vs Comprehensive Stepper Intake)
        <div className="space-y-4">
          <div className="bg-white border border-slate-100 p-2 rounded-2xl shadow-sm flex items-center justify-between gap-4">
            <div className="flex gap-1.5 p-1 bg-slate-50 border border-slate-150 rounded-xl">
              <button
                onClick={() => setMode("chat")}
                className={`text-xs px-4.5 py-2 rounded-lg font-bold transition-all ${
                  mode === "chat" 
                    ? "bg-[#008080] text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Chat Consultation
              </button>
              <button
                onClick={() => setMode("intake")}
                className={`text-xs px-4.5 py-2 rounded-lg font-bold transition-all ${
                  mode === "intake" 
                    ? "bg-[#008080] text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Comprehensive Intake Form
              </button>
            </div>
            
            <p className="hidden md:block text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider pr-4">
              {mode === "chat" ? "NLP Dialogue Mode" : "Multi-Step Profile"}
            </p>
          </div>

          {mode === "intake" ? (
            // Form intake
            <ClinicalInputForm 
              onSubmit={onTriggerDiagnostics} 
              isLoading={isDiagnosticsLoading} 
            />
          ) : (
            // Interactive Chat Workspace Column Layout
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="health-chat-workspace">
              
              {/* Left Column: Health Consultation Messages box */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col h-[520px] overflow-hidden" id="chat consultation-box">
                {/* Chatbox Header */}
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                  <div>
                    <h2 className="text-xs font-bold text-slate-800 font-sans uppercase tracking-wider">Health Consultation</h2>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-medium leading-none">Chat with MedCare AI about your symptoms</p>
                  </div>
                  
                  <button
                    onClick={onSaveSession}
                    disabled={chatMessages.length === 0}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-600 transition shadow-sm ${
                      chatMessages.length === 0 ? "opacity-30 cursor-not-allowed" : ""
                    }`}
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Session
                  </button>
                </div>

                {/* Messages Panel */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/20">
                  {chatMessages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 select-none">
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#008080] border border-teal-100 flex items-center justify-center animate-pulse">
                        <Bot className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-slate-800">Hello! I'm MedCare AI.</h4>
                        <p className="text-[11.5px] text-slate-400 max-w-[280px] leading-relaxed mx-auto font-sans font-medium">
                          Describe your symptoms in detail and I will help provide guidance, possible causes, and recommended next steps.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {chatMessages.map((msgRef) => {
                        const isAssistant = msgRef.sender === "assistant";
                        return (
                          <div 
                            key={msgRef.id}
                            className={`flex items-start gap-3 max-w-[85%] ${
                              isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"
                            }`}
                          >
                            <div className={`p-2 rounded-lg shrink-0 ${
                              isAssistant ? "bg-teal-50 text-[#008080] border border-teal-100" : "bg-slate-150 text-slate-650"
                            }`}>
                              {isAssistant ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                            </div>
                            
                            <div>
                              <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                                isAssistant 
                                  ? "bg-white text-slate-700 border border-slate-100 rounded-tl-none shadow-sm font-sans font-medium" 
                                  : "bg-[#008080] text-white rounded-tr-none"
                              }`}>
                                {msgRef.text}
                              </div>
                              <span className={`text-[8.5px] text-slate-400 font-mono mt-1 flex items-center gap-1 ${
                                isAssistant ? "justify-start" : "justify-end"
                              }`}>
                                <Clock className="w-2.5 h-2.5" />
                                {msgRef.timestamp}
                              </span>
                            </div>
                          </div>
                        );
                      })}

                      {isChatLoading && (
                        <div className="flex items-start gap-3 max-w-[80%] mr-auto">
                          <div className="p-2 rounded-lg bg-teal-50 text-[#008080] border border-teal-100 shrink-0">
                            <Bot className="w-3.5 h-3.5" />
                          </div>
                          <div className="bg-white border border-slate-100 text-slate-400 text-xs px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#008080] animate-bounce" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#008080] animate-bounce delay-100" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#008080] animate-bounce delay-200" />
                            <span className="text-[10px] font-bold text-teal-700">MedCare AI is drafting...</span>
                          </div>
                        </div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>
                  )}
                </div>

                {/* Chat input box */}
                <form onSubmit={handleSend} className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Describe your symptoms..."
                    disabled={isChatLoading}
                    className="flex-1 px-4 py-2.5 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-705 placeholder-slate-400"
                  />
                  <button
                    type="submit"
                    disabled={!inputText.trim() || isChatLoading}
                    className={`p-3 rounded-xl bg-[#008080] hover:bg-teal-600 text-white shadow-sm transition shrink-0 ${
                      !inputText.trim() || isChatLoading ? "opacity-40 cursor-not-allowed" : ""
                    }`}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Right Column: Clickable Pill buttons & Emergency list */}
              <div className="lg:col-span-4 space-y-5">
                {/* Pill symptoms checklist as shown in Screenshot 3 */}
                <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800">Quick Symptoms</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">Click to describe a symptom</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {localQuickSymptoms.map((symName) => (
                      <button
                        onClick={() => handlePulsePill(symName)}
                        key={symName}
                        className="text-[10.5px] px-3 py-1.5 border border-slate-200 hover:border-teal-200 bg-white hover:bg-teal-50/50 text-slate-650 transition rounded-lg font-medium"
                      >
                        {symName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Emergency Signs listing warning panel */}
                <div className="bg-rose-50/40 border border-rose-100 rounded-2xl p-5 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-rose-800">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <h3 className="text-xs font-extrabold uppercase tracking-wider">Emergency Signs</h3>
                  </div>
                  
                  <p className="text-[10px] text-rose-700 mt-1 leading-relaxed">
                    If you experience any of the following, do not consult AI—seek emergency medical assistance immediately:
                  </p>

                  <ul className="space-y-2">
                    {emergencySigns.map((sig, i) => (
                      <li key={i} className="text-[10.5px] text-slate-700/80 font-medium flex gap-2 items-start leading-tight">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{sig}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="border-t border-rose-150 pt-3 flex flex-col justify-center">
                    <p className="text-[9.5px] font-bold text-rose-800 tracking-tight font-mono text-center">
                      Medical helpline remains open 24/7.
                    </p>
                  </div>
                </div>

              </div>

            </div>
          )}
        </div>
      )}

    </div>
  );
}

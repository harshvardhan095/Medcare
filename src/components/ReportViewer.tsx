import React from "react";
import { HealthReport } from "../types";
import { 
  FileText, 
  Printer, 
  Download, 
  CheckCircle, 
  ShieldAlert, 
  User, 
  AlertTriangle,
  Stethoscope,
  Info,
  Brain
} from "lucide-react";

interface ReportViewerProps {
  report: HealthReport;
  onDownloadText: () => void;
}

export default function ReportViewer({ report, onDownloadText }: ReportViewerProps) {
  const getSeverityBadgeColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case "low":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "medium":
        return "bg-amber-50 text-amber-800 border-amber-200";
      case "high":
        return "bg-rose-50 text-rose-800 border-rose-200";
      case "critical":
        return "bg-purple-50 text-purple-800 border-purple-200 animate-pulse";
      default:
        return "bg-slate-50 text-slate-800 border-slate-200";
    }
  };

  const getUrgencyText = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case "low":
        return "Low Priority - Standard outpatient evaluation recommended";
      case "medium":
        return "Moderate Priority - Schedule specialist appointment soon";
      case "high":
        return "High Priority - Schedule immediate urgent provider appointment";
      case "critical":
        return "CRITICAL FLAG - Consult nearest emergency center of cardiology/critical care immediately";
      default:
        return "Outpatient Care";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="report-view-root">
      {/* Report Header */}
      <div className="bg-slate-900 text-white p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-white/10 rounded-xl mt-1">
            <FileText className="w-6 h-6 text-indigo-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight">Clinical Assessment Report</h3>
              <span className="text-xs bg-indigo-500 text-white px-2.5 py-0.5 rounded-full font-mono uppercase font-bold">
                Medcare AI Gen-3.5
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Generated on: {new Date(report.timestamp).toLocaleString()} • ID: {report.id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-white hover:bg-slate-700 text-xs font-semibold transition"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Report
          </button>
          <button
            onClick={onDownloadText}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 text-xs font-semibold transition shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Export TXT
          </button>
        </div>
      </div>

      {/* Critical Prominent Top Disclaimer */}
      <div className="px-6 py-4 bg-amber-50 border-b border-amber-100 flex gap-3 text-xs text-amber-800">
        <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Virtual Clinical Screening Disclaimer</p>
          <p className="mt-0.5 opacity-90 leading-relaxed">
            This differential list represents informational screenings powered by medical language algorithms. It does **not** equal diagnosing or prescribing from a medical professional. If you are experiencing symptoms like crushing chest compression, severe breath deprivation, or unexpected loss of balance, contact local emergency healthcare responders instantly.
          </p>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* SECTION 1: Suspected Differentials & Confidence Mapping */}
        <div>
          <h4 className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-4 flex items-center gap-1.5">
            <Stethoscope className="w-4 h-4 text-slate-400" />
            Differential Diagnostic Candidates
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {report.conditions.map((cond, idx) => (
              <div 
                key={idx} 
                className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col justify-between hover:border-slate-200 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h5 className="font-semibold text-slate-800 text-xs sm:text-sm leading-tight">
                      {cond.conditionName}
                    </h5>
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-medium uppercase font-mono ${getSeverityBadgeColor(cond.urgency)}`}>
                      {cond.urgency}
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-600 leading-relaxed min-h-[48px] mb-4">
                    {cond.explanation}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Clinical Relevance Level</span>
                    <span className="font-bold font-mono text-indigo-600">{cond.confidence}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        cond.urgency === "high" || cond.urgency === "critical"
                          ? "bg-rose-500"
                          : "bg-indigo-600"
                      }`}
                      style={{ width: `${cond.confidence}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                    <Info className="w-3 h-3 text-slate-300" />
                    {getUrgencyText(cond.urgency)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: Deep Physiological Commentary */}
        <div className="p-5 border border-slate-100 rounded-xl bg-slate-50/20">
          <h4 className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-3 flex items-center gap-1.5">
            <Brain className="w-4 h-4 text-violet-500" />
            Pathophysiological Breakdown
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-serif italic text-slate-800 bg-white p-4 border border-slate-100 rounded-xl">
            {report.physiologicalAnalysis}
          </p>
        </div>

        {/* SECTION 3: Referrals & Physical Support Adjustments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Referrals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 tracking-wider uppercase flex items-center gap-1.5">
              <User className="w-4 h-4 text-indigo-500" />
              Specialist Clinical Specialty Referrals
            </h4>
            <div className="flex flex-wrap gap-2">
              {report.specialists.map((spec, i) => (
                <div 
                  key={i} 
                  className="px-3 py-2 bg-indigo-50/50 text-indigo-900 border border-indigo-100 text-xs rounded-xl flex items-center gap-2"
                >
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  <span className="font-semibold">{spec}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Ask your general practitioner for a referral slip to target diagnostics with these clinical specialties.
            </p>
          </div>

          {/* Supportive care adjustments */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 tracking-wider uppercase flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              Evidence-Backed Home Care Actions
            </h4>
            <ul className="space-y-2">
              {report.recommendations.map((rec, i) => (
                <li key={i} className="text-xs text-slate-600 flex gap-2 items-start bg-slate-50/70 p-2 border border-slate-100 rounded-lg">
                  <span className="text-[10px] uppercase font-mono font-bold bg-slate-200 text-slate-700 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="leading-tight">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Closing Security Statement */}
        <div className="border-t border-slate-100 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <p className="flex items-center gap-1">
            <AlertTriangle className="w-4 h-4 text-slate-300" />
            Educational Screening Engine • Do not self-diagnose
          </p>
          <p className="text-slate-400">
            Medcare AI Patient Portal
          </p>
        </div>
      </div>
    </div>
  );
}

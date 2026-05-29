import React, { useState } from "react";
import { ShieldCheck, User, Sparkles, Phone, Download, Printer, Award, Heart, CheckCircle } from "lucide-react";

interface ProfileTabProps {
  profile: {
    age: number;
    gender: "male" | "female" | "other" | "";
    allergies: string;
    chronicConditions: string[];
    medications: string;
    familyHistory: string;
    emergencyContact: string;
  };
  onUpdateProfile: (updated: any) => void;
}

export default function ProfileTab({ profile, onUpdateProfile }: ProfileTabProps) {
  const [age, setAge] = useState<number | "">(profile.age || "");
  const [gender, setGender] = useState<"male" | "female" | "other" | "">(profile.gender || "");
  const [allergies, setAllergies] = useState(profile.allergies || "");
  const [medications, setMedications] = useState(profile.medications || "");
  const [familyHistory, setFamilyHistory] = useState(profile.familyHistory || "");
  const [emergencyContact, setEmergencyContact] = useState(profile.emergencyContact || "112");
  
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      age: age || 30,
      gender,
      allergies,
      medications,
      familyHistory,
      emergencyContact
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 4000);
  };

  const handleDownloadCard = () => {
    // Generates simple elegant emergency health card txt download
    let txt = `======================================================\n`;
    txt += `          MEDCARE EMERGENCY PATIENT CARD\n`;
    txt += `======================================================\n`;
    txt += `Age: ${age || "30"} | Sex: ${gender ? gender.toUpperCase() : "Unspecified"}\n`;
    txt += `CRITICAL ALLERGIES: ${allergies || "None reported"}\n`;
    txt += `ACTIVE DAILY MEDICATIONS: ${medications || "None listed"}\n`;
    txt += `CHRONIC CLINICAL HISTORIES: ${profile.chronicConditions.join(", ") || "None registered"}\n`;
    txt += `EMERGENCY CONTACT LINE: ${emergencyContact}\n`;
    txt += `======================================================\n`;
    txt += `Verified MedCare Portal Security Profile • Keep this print on your person.\n`;
    txt += `======================================================\n`;

    const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `medcare_emergency_card.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6" id="profile-tab-root">
      
      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2.5 animate-bounce shadow-sm">
          <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
          <p className="font-semibold">Health profile records captured and dynamically integrated with diagnostic forms!</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: profile parameters input */}
        <form onSubmit={handleSave} className="lg:col-span-8 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <User className="w-4.5 h-4.5 text-[#008080]" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Patient Medical Records</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block font-sans">Age (Years)</label>
              <input
                type="number"
                placeholder="e.g. 45"
                value={age}
                onChange={(e) => setAge(e.target.value ? parseInt(e.target.value) : "")}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-700 font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block font-sans">Biological Sex</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other / Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Critical Allergies</label>
            <input
              type="text"
              placeholder="e.g. Penicillin, Peanuts, Pollen or 'None'"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-705"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Active Medications</label>
            <textarea
              rows={2}
              placeholder="List drug names and daily timing frequencies..."
              value={medications}
              onChange={(e) => setMedications(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-705"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Family Clinical History</label>
              <input
                type="text"
                placeholder="e.g. Father had early myocardial infarction"
                value={familyHistory}
                onChange={(e) => setFamilyHistory(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-705"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Emergency Contact Line</label>
              <input
                type="text"
                placeholder="e.g. Spouse +91 98765 43210"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-100 focus:border-[#008080] focus:outline-none text-slate-705"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#008080] hover:bg-teal-600 text-white text-xs font-bold rounded-xl transition shadow-sm"
          >
            Update Portal Records
          </button>
        </form>

        {/* Right column: visual health care card widget mockup */}
        <div className="lg:col-span-4 space-y-5">
          
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-5 border border-slate-800 shadow-md relative overflow-hidden space-y-4 font-mono select-none">
            {/* Background watermarks */}
            <div className="absolute -bottom-10 -right-10 opacity-5">
              <Heart className="w-40 h-40" />
            </div>

            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-500" fill="none" />
                <span className="text-[10px] font-serif font-extrabold tracking-tight">MedCare</span>
              </div>
              <span className="text-[8px] bg-red-650 px-1.5 py-0.5 rounded text-white font-bold border border-red-500 animate-pulse">EMERGENCY CARD</span>
            </div>

            <div className="space-y-2 text-[10.5px]">
              <div>
                <p className="text-[8px] text-slate-500 uppercase tracking-widest font-sans">Patient Identity</p>
                <p className="font-sans font-bold text-white text-xs mt-0.5">Verified Portal User</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[9.5px]">
                <div>
                  <p className="text-[7.5px] text-slate-500 uppercase tracking-widest font-sans">Baseline Age</p>
                  <p className="font-bold text-slate-205">{age || "30"} Years</p>
                </div>
                <div>
                  <p className="text-[7.5px] text-slate-500 uppercase tracking-widest font-sans">Biological Sex</p>
                  <p className="font-bold text-slate-205 uppercase">{gender || "unspecified"}</p>
                </div>
              </div>

              <div className="border-t border-dashed border-white/10 pt-2 space-y-1">
                <p className="text-[7.5px] text-rose-455 uppercase tracking-widest font-bold">CRITICAL ALLERGY:</p>
                <p className="text-[10px] text-white font-sans font-bold truncate">{allergies || "None reported"}</p>
              </div>

              <div className="border-t border-dashed border-white/10 pt-2 flex items-center justify-between gap-1">
                <div>
                  <p className="text-[7.5px] text-slate-500 uppercase tracking-widest font-sans">Emergency Line</p>
                  <p className="text-[10px] font-bold mt-0.5">{emergencyContact || "112"}</p>
                </div>
                <Award className="w-5 h-5 text-teal-400 shrink-0" />
              </div>
            </div>
          </div>

          {/* Action triggers for premium card */}
          <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm text-center space-y-2">
            <h4 className="text-[11px] font-bold text-slate-700">Medical Wallet Slip</h4>
            <p className="text-[10px] text-slate-400">Keep a print version with you for emergency medical technicians.</p>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleDownloadCard}
                className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 text-[10.5px] font-bold rounded-lg transition flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download Card
              </button>
              <button
                onClick={() => window.print()}
                className="w-full py-2 bg-slate-550 border border-slate-205 text-slate-700 text-[10.5px] font-bold rounded-lg bg-teal-50 hover:bg-teal-100 border-teal-200 text-[#008080] transition flex items-center justify-center gap-1.5"
                type="button"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Card
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

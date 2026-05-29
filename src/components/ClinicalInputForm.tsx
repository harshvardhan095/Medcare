import React, { useState } from "react";
import { SymptomInput, MedicalHistoryInput } from "../types";
import { 
  SYMPTOM_CATEGORIES, 
  CHRONIC_CONDITIONS, 
  LIFE_SMOKING, 
  LIFE_ALCOHOL, 
  LIFE_EXERCISE 
} from "../data/symptoms";
import { 
  Activity, 
  Heart, 
  Brain, 
  Sparkles, 
  ShieldAlert, 
  User, 
  CheckCircle,
  Plus,
  Trash2,
  Stethoscope
} from "lucide-react";

interface ClinicalInputFormProps {
  onSubmit: (symptomInput: SymptomInput, historyInput: MedicalHistoryInput) => void;
  isLoading: boolean;
}

export default function ClinicalInputForm({ onSubmit, isLoading }: ClinicalInputFormProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // Symptom Inputs
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptoms, setCustomSymptoms] = useState<string>("");
  const [severity, setSeverity] = useState<"mild" | "moderate" | "severe">("moderate");
  const [duration, setDuration] = useState<number>(3);
  const [durationUnit, setDurationUnit] = useState<"hours" | "days" | "weeks" | "months">("days");
  const [onset, setOnset] = useState<"sudden" | "gradual" | "intermittent">("gradual");

  // Medical History Inputs
  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState<"male" | "female" | "other" | "">("");
  const [selectedChronic, setSelectedChronic] = useState<string[]>([]);
  const [allergies, setAllergies] = useState<string>("");
  const [medications, setMedications] = useState<string>("");
  const [familyHistory, setFamilyHistory] = useState<string>("");

  // Lifestyle Inputs
  const [smoke, setSmoke] = useState<"never" | "former" | "active">("never");
  const [alcohol, setAlcohol] = useState<"none" | "occasional" | "regular">("none");
  const [exercise, setExercise] = useState<"daily" | "regular" | "sedentary">("regular");

  const toggleSymptom = (item: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(item) 
        ? prev.filter(x => x !== item) 
        : [...prev, item]
    );
  };

  const toggleChronic = (cond: string) => {
    setSelectedChronic(prev => 
      prev.includes(cond) 
        ? prev.filter(x => x !== cond) 
        : [...prev, cond]
    );
  };

  const handleNextStep = (e: React.MouseEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = (e: React.MouseEvent) => {
    e.preventDefault();
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    
    const symptomInput: SymptomInput = {
      symptoms: selectedSymptoms,
      customSymptoms,
      severity,
      duration: duration || 1,
      durationUnit,
      onset
    };

    const historyInput: MedicalHistoryInput = {
      age: age || "",
      gender: gender || "",
      chronicConditions: selectedChronic,
      allergies,
      medications,
      familyHistory,
      lifestyle: {
        smoke,
        alcohol,
        exercise
      }
    };

    onSubmit(symptomInput, historyInput);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="clinic-input-card">
      {/* Step Header Indicator */}
      <div className="bg-slate-50 border-b border-slate-100 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2 font-sans">
            <Stethoscope className="w-5 h-5 text-indigo-500" />
            Clinical Intake Portal
          </h2>
          <p className="text-xs text-slate-500 mt-1">Complete your profile below to request a clinical differential analysis.</p>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((step) => (
            <button
              onClick={() => setCurrentStep(step)}
              key={step}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                currentStep === step 
                  ? "bg-indigo-600 text-white shadow-sm" 
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              Step {step}: {step === 1 ? "Symptoms" : step === 2 ? "Medical History" : "Lifestyle"}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmitForm} className="p-6">
        {/* STEP 1: Symptom Checklist & Timeline */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Select Presenting Symptoms <span className="font-normal text-slate-400 font-mono">(Check all that apply)</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[320px] overflow-y-auto pr-2 border border-slate-100 p-3 rounded-xl bg-slate-50/50">
                {SYMPTOM_CATEGORIES.map((cat) => (
                  <div key={cat.category} className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-1 mt-2">
                      {cat.category}
                    </h3>
                    <div className="space-y-1.5">
                      {cat.items.map((item) => {
                        const isChecked = selectedSymptoms.includes(item);
                        return (
                          <label 
                            key={item} 
                            className={`flex items-center gap-2.5 p-2 rounded-lg cursor-pointer border text-xs transition-colors ${
                              isChecked 
                                ? "bg-indigo-50/70 border-indigo-200 text-indigo-900 font-medium" 
                                : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleSymptom(item)}
                              className="accent-indigo-600 w-3.5 h-3.5 rounded"
                            />
                            {item}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">
                Additional Symptom Context / Personal Notes
              </label>
              <textarea
                value={customSymptoms}
                onChange={(e) => setCustomSymptoms(e.target.value)}
                placeholder="Describe any other symptoms, specific locations, aggravating factors, or relief methods in detail..."
                className="w-full min-h-[80px] p-3 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 text-slate-700 focus:outline-none"
              />
            </div>

            {/* Timeline settings */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Duration / Timeline
                </label>
                <div className="flex gap-1">
                  <input
                    type="number"
                    min="1"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                    className="w-16 p-2 text-xs border border-slate-200 rounded-lg text-center text-slate-700"
                  />
                  <select
                    value={durationUnit}
                    onChange={(e: any) => setDurationUnit(e.target.value)}
                    className="flex-1 p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
                  >
                    <option value="hours">Hours</option>
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                    <option value="months">Months</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Severity Level
                </label>
                <div className="grid grid-cols-3 border border-slate-200 rounded-lg overflow-hidden">
                  {(["mild", "moderate", "severe"] as const).map((level) => (
                    <button
                      type="button"
                      key={level}
                      onClick={() => setSeverity(level)}
                      className={`py-2 text-xs font-medium capitalize border-r last:border-r-0 transition-colors ${
                        severity === level 
                          ? level === "mild" 
                            ? "bg-emerald-500 text-white" 
                            : level === "moderate" 
                              ? "bg-amber-500 text-white" 
                              : "bg-red-500 text-white"
                          : "bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Symptom Onset Modulate
                </label>
                <select
                  value={onset}
                  onChange={(e: any) => setOnset(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
                >
                  <option value="sudden">Sudden / Abrupt</option>
                  <option value="gradual">Gradual / Creeping</option>
                  <option value="intermittent">Intermittent / Remitting</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Medical History & Demographic Metrics */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Age <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 45"
                  value={age}
                  onChange={(e) => setAge(e.target.value === "" ? "" : parseInt(e.target.value))}
                  className="w-full p-2.5 text-xs border border-slate-200 rounded-lg text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Biological Sex / Gender
                </label>
                <select
                  value={gender}
                  onChange={(e: any) => setGender(e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
                >
                  <option value="">Select gender...</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Chronic Diagnosed Conditions <span className="font-normal text-slate-400 font-mono">(Select all that apply)</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 border border-slate-100 p-3 rounded-lg bg-slate-50 max-h-[160px] overflow-y-auto">
                {CHRONIC_CONDITIONS.map((cond) => {
                  const isChecked = selectedChronic.includes(cond);
                  return (
                    <label 
                      key={cond}
                      className={`flex items-center gap-2 p-1.5 rounded text-xs cursor-pointer select-none transition-colors ${
                        isChecked 
                          ? "bg-indigo-50 text-indigo-900 font-semibold" 
                          : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleChronic(cond)}
                        className="accent-indigo-600 w-3.5 h-3.5 rounded"
                      />
                      <span className="truncate">{cond}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Known Allergies <span className="font-normal text-slate-400 font-mono">(medication/food)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Penicillin, Pollen, Peanuts (or 'None' if free)"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-200 rounded-lg text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Active Pharmaceuticals / Medications
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lisinopril 10mg daily, Metformin 500mg"
                  value={medications}
                  onChange={(e) => setMedications(e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-200 rounded-lg text-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Family Clinical History / Genetics
              </label>
              <textarea
                value={familyHistory}
                onChange={(e) => setFamilyHistory(e.target.value)}
                placeholder="Mention any maternal/paternal history of cardiovascular ailments, diabetes, oncological concerns..."
                className="w-full min-h-[80px] p-3 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 text-slate-700 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 3: Lifestyle Background & Submission */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-slate-700 font-medium text-xs font-bold">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  Tobacco Smoking
                </div>
                <div className="space-y-2">
                  {LIFE_SMOKING.map((item) => (
                    <label key={item.value} className="flex items-center gap-2 text-xs text-slate-600 block cursor-pointer">
                      <input
                        type="radio"
                        name="lifestyle-smoke"
                        checked={smoke === item.value}
                        onChange={() => setSmoke(item.value as any)}
                        className="accent-indigo-600"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-slate-700 font-medium text-xs font-bold">
                  <Heart className="w-4 h-4 text-purple-500" />
                  Alcohol Usage
                </div>
                <div className="space-y-2">
                  {LIFE_ALCOHOL.map((item) => (
                    <label key={item.value} className="flex items-center gap-2 text-xs text-slate-600 block cursor-pointer">
                      <input
                        type="radio"
                        name="lifestyle-alcohol"
                        checked={alcohol === item.value}
                        onChange={() => setAlcohol(item.value as any)}
                        className="accent-indigo-600"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-slate-700 font-medium text-xs font-bold">
                  <Brain className="w-4 h-4 text-sky-500" />
                  Physical Activity
                </div>
                <div className="space-y-2">
                  {LIFE_EXERCISE.map((item) => (
                    <label key={item.value} className="flex items-center gap-2 text-xs text-slate-600 block cursor-pointer">
                      <input
                        type="radio"
                        name="lifestyle-exercise"
                        checked={exercise === item.value}
                        onChange={() => setExercise(item.value as any)}
                        className="accent-indigo-600"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick validation check */}
            <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/50 flex gap-3 text-xs text-blue-800">
              <ShieldAlert className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <div>
                <p className="font-semibold">Patient Information Accuracy Consent</p>
                <p className="mt-0.5 opacity-90">By pressing Analyze, clinical metrics and symptoms will be evaluated by the Medcare AI clinical reasoning pipeline. Please verify you entered all details truthfully.</p>
              </div>
            </div>
          </div>
        )}

        {/* Stepper Buttons */}
        <div className="border-t border-slate-100 pt-6 mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevStep}
            disabled={currentStep === 1}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all ${
              currentStep === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Back
          </button>

          {currentStep < 3 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="px-6 py-2.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-900 text-white shadow-sm transition-all flex items-center gap-1"
            >
              Next Step
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading || selectedSymptoms.length === 0}
              className={`px-6 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all flex items-center gap-2 ${
                isLoading || selectedSymptoms.length === 0 ? "opacity-60 cursor-not-allowed focus:ring-0" : ""
              }`}
            >
              {isLoading ? (
                <>
                  <Activity className="w-4 h-4 animate-spin" />
                  Generating Diagnosis...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-300" />
                  Generate AI Diagnostics
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export interface SymptomInput {
  symptoms: string[];
  customSymptoms: string;
  severity: "mild" | "moderate" | "severe";
  duration: number;
  durationUnit: "hours" | "days" | "weeks" | "months";
  onset: "sudden" | "gradual" | "intermittent";
}

export interface MedicalHistoryInput {
  age: number | "";
  gender: "male" | "female" | "other" | "";
  chronicConditions: string[];
  allergies: string;
  medications: string;
  familyHistory: string;
  lifestyle: {
    smoke: "never" | "former" | "active";
    alcohol: "none" | "occasional" | "regular";
    exercise: "daily" | "regular" | "sedentary";
  };
}

export interface DiseasePrediction {
  conditionName: string;
  confidence: number; // Percentage out of 100
  explanation: string;
  urgency: "low" | "medium" | "high" | "critical";
}

export interface HealthReport {
  id: string;
  timestamp: string;
  conditions: DiseasePrediction[];
  physiologicalAnalysis: string;
  specialists: string[];
  recommendations: string[];
  disclaimer: string;
}

export interface MetricLog {
  id: string;
  timestamp: string; // ISO string or short date
  systolic: number; // mm Hg
  diastolic: number; // mm Hg
  heartRate: number; // bpm
  bloodGlucose: number; // mg/dL
  weight: number; // kg
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

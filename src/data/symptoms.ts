export interface SymptomCategory {
  category: string;
  items: string[];
}

export const SYMPTOM_CATEGORIES: SymptomCategory[] = [
  {
    category: "General & Constitutional",
    items: [
      "Fever",
      "Chills",
      "Fatigue & Lethargy",
      "Generalized Malaise",
      "Unexplained Weight Loss",
      "Night Sweats",
      "Loss of Appetite",
      "Body Aches"
    ]
  },
  {
    category: "Cardiorespiratory",
    items: [
      "Chest Pain or Pressure",
      "Heart Palpitations",
      "Shortness of Breath (Dyspnea)",
      "Dry Cough",
      "Wet/Productive Cough",
      "Wheezing",
      "Dizziness/Lightheadedness",
      "Swelling of Ankles/Feet (Edema)"
    ]
  },
  {
    category: "Neurological & Cognitive",
    items: [
      "Pulsating Headache",
      "Migraine",
      "Dizziness & Vertigo",
      "Confusion or Brain Fog",
      "Numbness/Tingling (Neuropathy)",
      "Temporary Vision Blur",
      "Insomnia or Sleep Disruptions"
    ]
  },
  {
    category: "Gastrointestinal",
    items: [
      "Nausea",
      "Vomiting",
      "Abdominal Cramps",
      "Heartburn & Acid Reflux",
      "Bloating & Gas",
      "Diarrhea",
      "Constipation"
    ]
  },
  {
    category: "Musculoskeletal & Joints",
    items: [
      "Joint Stiffness",
      "Lower Back Stiffness",
      "Muscle Soreness",
      "Neck Rigidity",
      "Swollen Joints"
    ]
  }
];

export const CHRONIC_CONDITIONS: string[] = [
  "Hypertension (High Blood Pressure)",
  "Type 2 Diabetes",
  "Asthma",
  "Chronic Obstructive Pulmonary Disease (COPD)",
  "Hypercholesterolemia (High Cholesterol)",
  "Gastroesophageal Reflux Disease (GERD)",
  "Chronic Kidney Disease (CKD)",
  "Hypothyroidism",
  "Coronary Artery Disease (CAD)",
  "Anxiety or Depression Disorder",
  "Arthritis"
];

export const LIFE_SMOKING = [
  { value: "never", label: "Never Smoked" },
  { value: "former", label: "Former Smoker" },
  { value: "active", label: "Active Smoker" }
];

export const LIFE_ALCOHOL = [
  { value: "none", label: "No Alcohol Intake" },
  { value: "occasional", label: "Occasional/Social Drinker" },
  { value: "regular", label: "Regular/Frequent Drinker" }
];

export const LIFE_EXERCISE = [
  { value: "daily", label: "Daily Physical Training" },
  { value: "regular", label: "Regular/Moderate Activity (1-3x/week)" },
  { value: "sedentary", label: "Mostly Sedentary/Minimal Exercise" }
];

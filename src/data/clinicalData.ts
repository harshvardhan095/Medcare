export interface Clinic {
  id: string;
  name: string;
  specialty: string;
  address: string;
  distance: string;
  phone: string;
  hours: string;
  rating: number;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  dosage: string;
  image: string;
}

export interface EmergencyAction {
  id: string;
  title: string;
  subtitle: string;
  steps: string[];
  tips: string[];
}

export const CLINICS: Clinic[] = [
  {
    id: "clinic_1",
    name: "MedCare Mumbai Family Clinic",
    specialty: "General Medicine / Family Care",
    address: "Bandra-Kurla Complex, Mumbai",
    distance: "1.2 km away",
    phone: "+91 22 2625 1234",
    hours: "Open Now (8:00 AM - 8:00 PM)",
    rating: 4.8
  },
  {
    id: "clinic_2",
    name: "Swasthya Heart & Vascular Institute",
    specialty: "Cardiology / Vascular Surgery",
    address: "Koramangala 5th Block, Bengaluru",
    distance: "2.4 km away",
    phone: "+91 80 2654 9876",
    hours: "Open Now (9:00 AM - 6:00 PM)",
    rating: 4.9
  },
  {
    id: "clinic_3",
    name: "Little Stars Pediatric Centre",
    specialty: "Pediatrics / Clinical Allergy",
    address: "T. Nagar, Chennai",
    distance: "3.1 km away",
    phone: "+91 44 5555 2332",
    hours: "Open Now (8:30 AM - 7:00 PM)",
    rating: 4.7
  },
  {
    id: "clinic_4",
    name: "SkinCare Dermatology Clinic",
    specialty: "Dermatology",
    address: "Santacruz East, Mumbai",
    distance: "4.5 km away",
    phone: "+91 22 8888 9900",
    hours: "Closes in 30 mins (9:00 AM - 5:00 PM)",
    rating: 4.6
  },
  {
    id: "clinic_5",
    name: "NeuroPlus Diagnostics",
    specialty: "Neurology",
    address: "Salt Lake City, Kolkata",
    distance: "5.0 km away",
    phone: "+91 33 7777 1212",
    hours: "By Appointment Only",
    rating: 4.9
  }
];

export const MEDICINES: Medicine[] = [
  {
    id: "med_1",
    name: "Acetaminophen (Paracetamol) 500mg",
    category: "Pain Relief & Fever",
    price: 8.99,
    description: "Temporarily reduces fever and relieves minor aches and pains due to headache, common cold, toothache, muscular aches, or backaches.",
    dosage: "Take 1-2 tablets every 4-6 hours as needed. Do not exceed 8 tablets in 24 hours.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med_2",
    name: "Ibuprofen 200mg (NSAID)",
    category: "Anti-Inflammatory",
    price: 9.49,
    description: "Provides fast relief for body aches, menstrual cramps, joint stiffness, and back strain. Reduces swelling and minor inflammation.",
    dosage: "Take 1 tablet every 4 to 6 hours with food. Safe limit is 6 tablets a day unless directed.",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med_3",
    name: "Cetirizine Hydrochloride 10mg",
    category: "Allergy & Antihistamine",
    price: 14.95,
    description: "24-hour relief of sneezing, runny nose, itchy or watery eyes, and itching of the nose or throat caused by indoor or outdoor allergens.",
    dosage: "Take one 10 mg tablet daily. Do not take more than one tablet in 24 hours.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med_4",
    name: "Antacid Extra-Strength Chewables",
    category: "Digestive & Acid Reflux",
    price: 6.80,
    description: "Relieves heartburn, sour stomach, acid indigestion, and associated upset stomach. Neutralizes excess stomach acid in minutes.",
    dosage: "Chew 2 to 4 tablets thoroughly as symptoms occur, or as structured by a doctor.",
    image: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med_5",
    name: "Premium Multi-purpose First Aid Box",
    category: "Emergency & First Aid",
    price: 24.99,
    description: "Comprehensive emergency kit containing sterile gauze, antiseptic wipes, medical tapes, instant cold pack, tweezers, and survival bandages.",
    dosage: "Use guidelines referenced in instructions inside the box for treating minor cuts, burns, or grazes.",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=300&auto=format&fit=crop&q=60"
  }
];

export const EMERGENCY_GUIDES: EmergencyAction[] = [
  {
    id: "guide_cpr",
    title: "Cardiopulmonary Resuscitation (CPR)",
    subtitle: "For unresponsive individuals who are not breathing normally.",
    steps: [
      "Ensure the scene is safe for you and the patient. Tap shoulders and shout loudly to assess consciousness.",
      "Call emergency services (112) immediately or ask a bystander to call and find an AED.",
      "Check breathing for no more than 10 seconds. If not breathing, start CPR setup.",
      "Place patient on a firm, flat surface. Kneel beside their neck and shoulders.",
      "Position your hands: Place the heel of one hand on the center of the chest (lower half of sternum), lock other hand on top.",
      "Push hard and fast: Compress chest 2 to 2.4 inches deep, at a rate of 100 to 120 compressions per minute.",
      "Minimize interruptions. Allow the chest to fully recoil between down-strokes."
    ],
    tips: [
      "Compress to the beat of 'Stayin' Alive' by the Bee Gees.",
      "If you are trained, perform 30 compressions followed by 2 rescue breaths. Otherwise, continue hands-only CPR until help arrives."
    ]
  },
  {
    id: "guide_choking",
    title: "Heimlich Maneuver (Choking)",
    subtitle: "For conscious adults or children over 1 year old who cannot speak or cough.",
    steps: [
      "Identify the blockage: Ask 'Are you choking?' if they cannot speak, nod, or are clutching their throat.",
      "Stand closely behind the person. Wrap your arms snugly around their waist.",
      "Make a fist with one hand. Place the thumb side of your fist slightly above the navel, well below the breastbone.",
      "Grasp your fist firmly with your other hand.",
      "Perform fast, upward thrusts into their abdomen. Continue thrusts with force as if trying to lift the person.",
      "Keep thrusting until the foreign object is dislodged or the patient becomes unresponsive."
    ],
    tips: [
      "For pregnant or obese choking patients, place your hands higher up around the breastbone rather than the abdomen."
    ]
  },
  {
    id: "guide_bleeding",
    title: "Arterial or Hemorrhagic Bleeding",
    subtitle: "Steps to arrest severe blood loss from wounds or major cuts.",
    steps: [
      "Ensure personal safety: Put on medical gloves if available.",
      "Locate the source of bleeding. Remove or rip away clothing blocking clear view of the wound.",
      "Apply direct pressure: Use a sterile gauze, clean cloth, or clean hands to press firmly directly over the source.",
      "Maintain contact: Do NOT lift gauze to peek. If blood seeps through, stack more gauze on top and press harder.",
      "Elevate the injury: If bleeding is in an arm or leg, elevate it above heart level while maintaining direct pressure.",
      "Apply pressure bandage: Wrap gauze tightly around the wound, but not tight enough to stop arterial pulse unless a tourniquet is indicated."
    ],
    tips: [
      "If a limb is bleeding uncontrollably and direct pressure fails, apply a commercial tourniquet high and tight above the wound."
    ]
  }
];

export const QUICK_SYMPTOMS: string[] = [
  "Headache",
  "Fever",
  "Cough",
  "Fatigue",
  "Nausea",
  "Chest pain",
  "Difficulty breathing",
  "Dizziness",
  "Sore throat",
  "Abdominal pain",
  "Stiff neck",
  "Loss of smell"
];

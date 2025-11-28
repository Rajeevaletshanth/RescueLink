export const SRI_LANKA_DISTRICTS = [
  "Colombo",
  "Gampaha",
  "Kalutara",
  "Kandy",
  "Matara",
  "Galle",
  "Hambantota",
  "Jaffna",
  "Mullaitivu",
  "Batticaloa",
  "Ampara",
  "Trincomalee",
  "Kurunegala",
  "Puttalam",
  "Anuradhapura",
  "Polonnaruwa",
  "Badulla",
  "Monaragala",
  "Ratnapura",
  "Kegalle",
  "Nuwara Eliya",
  "Vavuniya",
  "Mannar",
  "Kilinochchi",
  "Matrah",
] as const

export const EMERGENCY_TYPES = {
  flood: { en: "Over Flooding", si: "ගිම්හානයි", ta: "வெள்ளம்" },
  evacuation: { en: "Need Evacuation", si: "ඉවත් කිරීම අවශ්‍ය", ta: "வெளியேறுதல் தேவை" },
  food: { en: "Insufficient Food", si: "පොතුමාන ආහාර නැත", ta: "உணவு போதுமையற்றது" },
  landslide: { en: "Landslide", si: "ගල් අපිටම", ta: "நிலச்சரிவு" },
  communication: { en: "No Communication", si: "සන්නිවේදනය නැත", ta: "தொடர்பு இல்லை" },
  power: { en: "No Power", si: "බලය නැත", ta: "மின்சாரம் இல்லை" },
  trapped: { en: "Trapped/Stuck", si: "සිරවුණු", ta: "சிக்கித்தொங்கியுள்ளது" },
  reliefcamp: { en: "Need Relief Camp", si: "සහාය ගණන් ගනු ඇත", ta: "நிவாரண முகாம் தேவை" },
  medical: { en: "Medical Emergency", si: "වෛද්‍ය ඉවුරුම්", ta: "மருத்துவ அவசரநிலை" },
  other: { en: "Other", si: "වෙනත්", ta: "மற்றவை" },
} as const

export const PROFESSIONS = {
  rescuer: { en: "Rescuer", si: "ගලවා ගැනුවා", ta: "மீட்பாளர்" },
  medic: { en: "Medic/Doctor", si: "වෛද්‍ය", ta: "மருத்துவர்" },
  coordinator: { en: "Coordinator", si: "සම්බන්ධකරු", ta: "ஒருங்கிணைப்பாளர்" },
  driver: { en: "Driver", si: "රංගකරු", ta: "ஓட்டுநர்" },
  logistics: { en: "Logistics", si: "සැපයුම්", ta: "தளவாடம்" },
} as const

export const CAMP_TYPES = {
  shelter: { en: "Shelter Camp", si: "ආශ්‍රය ගණන්", ta: "தங்குமிடம் முகாம்" },
  medical: { en: "Medical Camp", si: "වෛද්‍ය ගණන්", ta: "மருத்துவ முகாம்" },
  relief: { en: "Relief Camp", si: "සහාය ගණන්", ta: "நிவාරண முகாம்" },
} as const

export type District = (typeof SRI_LANKA_DISTRICTS)[number]

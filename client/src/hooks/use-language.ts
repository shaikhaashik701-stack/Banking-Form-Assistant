import { create } from 'zustand';

type Language = 'en' | 'hi';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { en: 'Home', hi: 'मुख्य पृष्ठ' },
  'nav.features': { en: 'Features', hi: 'विशेषताएँ' },
  'nav.howItWorks': { en: 'How it Works', hi: 'यह कैसे काम करता है' },
  'nav.about': { en: 'About Us', hi: 'हमारे बारे में' },
  'nav.contact': { en: 'Contact', hi: 'संपर्क करें' },
  'nav.start': { en: 'Start Assistant', hi: 'सहायक शुरू करें' },

  // Hero
  'hero.title': { en: 'Banking Made Simple for Everyone', hi: 'बैंकिंग अब सभी के लिए सरल' },
  'hero.subtitle': { en: 'AI-powered assistant that speaks your language. Fill forms easily with your voice.', hi: 'एआई-संचालित सहायक जो आपकी भाषा बोलता है। अपनी आवाज़ से आसानी से फॉर्म भरें।' },
  'hero.cta': { en: 'Try It Now', hi: 'अभी आज़माएं' },

  // Chat
  'chat.welcome': { en: 'Namaste! I am your banking assistant. I can help you fill your KYC form. Please tell me your full name.', hi: 'नमस्ते! मैं आपका बैंकिंग सहायक हूँ। मैं आपका केवाईसी फॉर्म भरने में मदद कर सकता हूँ। कृपया मुझे अपना पूरा नाम बताएं।' },
  'chat.placeholder': { en: 'Type or speak here...', hi: 'यहाँ टाइप करें या बोलें...' },
  'chat.mic_listening': { en: 'Listening...', hi: 'सुन रहा हूँ...' },
  'chat.send': { en: 'Send', hi: 'भेजें' },

  // KYC Form
  'form.title': { en: 'KYC Application Form', hi: 'केवाईसी आवेदन फॉर्म' },
  'form.fullName': { en: 'Full Name', hi: 'पूरा नाम' },
  'form.dob': { en: 'Date of Birth', hi: 'जन्म तिथि' },
  'form.pan': { en: 'PAN Number', hi: 'पैन नंबर' },
  'form.aadhaar': { en: 'Aadhaar Number', hi: 'आधार नंबर' },
  'form.address': { en: 'Address', hi: 'पता' },
  'form.submit': { en: 'Submit Application', hi: 'आवेदन जमा करें' },
  'form.submitting': { en: 'Submitting...', hi: 'जमा किया जा रहा है...' },
  'form.success': { en: 'Application Submitted Successfully!', hi: 'आवेदन सफलतापूर्वक जमा किया गया!' },
};

export const useLanguage = create<LanguageState>((set, get) => ({
  language: 'hi', // Default to Hindi
  setLanguage: (lang) => set({ language: lang }),
  t: (key) => {
    const lang = get().language;
    return translations[key]?.[lang] || key;
  },
}));

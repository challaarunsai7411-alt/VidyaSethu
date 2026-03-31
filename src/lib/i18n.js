import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app_name": "VidyaSetu",
      "nav_students": "Students",
      "nav_match": "Mentor Match",
      "nav_resources": "Resources",
      "nav_volunteer": "My Impact",
      "nav_admin": "NGO Dashboard"
    }
  },
  hi: {
    translation: {
      "app_name": "विद्यासेतु",
      "nav_students": "छात्र",
      "nav_match": "मेंटर मैच",
      "nav_resources": "संसाधन",
      "nav_volunteer": "मेरा प्रभाव",
      "nav_admin": "NGO डैशबोर्ड"
    }
  },
  te: { translation: { "app_name": "విద్యాసేతు" } }, // Telugu Stub
  ta: { translation: { "app_name": "வித்யாசேது" } }, // Tamil Stub
  kn: { translation: { "app_name": "ವಿದ್ಯಾಸೇತು" } }, // Kannada Stub
  mr: { translation: { "app_name": "विद्यासेतू" } }, // Marathi Stub
  bn: { translation: { "app_name": "বিদ্যাসেতু" } }, // Bengali Stub
  gu: { translation: { "app_name": "વિદ્યાસેતુ" } }, // Gujarati Stub
  ml: { translation: { "app_name": "വിദ്യാസേതു" } }  // Malayalam Stub
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

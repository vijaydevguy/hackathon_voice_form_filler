import type { LanguageMeta } from '../types';

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'hi-IN', shortCode: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'en-IN', shortCode: 'en', name: 'English (India)', nativeName: 'English' },
  { code: 'bn-IN', shortCode: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te-IN', shortCode: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr-IN', shortCode: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta-IN', shortCode: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'gu-IN', shortCode: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn-IN', shortCode: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml-IN', shortCode: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa-IN', shortCode: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'or-IN', shortCode: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'ur-IN', shortCode: 'ur', name: 'Urdu', nativeName: 'اردو' },
  { code: 'as-IN', shortCode: 'as', name: 'Assamese', nativeName: 'অসমীয়া' },
];

export function getLanguageMeta(code: string): LanguageMeta {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code || l.shortCode === code) ??
    SUPPORTED_LANGUAGES[0]
  );
}

import { normalizeIndianDigits, SPOKEN_AMOUNT_WORDS } from '../lib/digitNormalizer';
import type { ConfirmationDecision, FieldKind, FormFieldId } from '../types';

const YES_PATTERNS = [
  'yes', 'yeah', 'yep', 'ok', 'okay', 'correct', 'right', 'confirm', 'sure',
  'haan', 'han', 'ha', 'ji', 'sahi', 'theek', 'thik', 'bilkul',
  'हाँ', 'हां', 'जी', 'सही', 'ठीक',
  'হ্যাঁ', 'ঠিক',
  'అవును', 'సరే',
  'हो', 'बरोबर',
  'ஆம்', 'சரி',
  'હા', 'સાચું',
  'ಹೌದು', 'ಸರಿ',
  'അതെ', 'ശരി',
  'ਹਾਂ', 'ਸਹੀ',
  'ହଁ', 'ଠିକ୍',
  'ہاں', 'جی', 'صحیح',
  'হয়', 'শুদ্ধ',
  'avunu', 'aam', 'houdu', 'athe', 'haanji', 'hoy',
];

const NO_PATTERNS = [
  'no', 'nope', 'wrong', 'change', 'retry', 'again', 'cancel', 'repeat',
  'nahi', 'na', 'nahin', 'galat', 'dobara', 'badlo',
  'नहीं', 'ना', 'गलत',
  'না', 'ভুল',
  'కాదు', 'తప్పు',
  'नाही', 'चूक',
  'இல்லை', 'தவறு',
  'ના', 'ખોટું',
  'ಇಲ್ಲ', 'ತಪ್ಪು',
  'ഇല്ല', 'തെറ്റ്',
  'ਨਹੀਂ', 'ਗਲਤ',
  'ନା', 'ଭୁଲ',
  'نہیں', 'غلط',
  'নহয়', 'ভুল',
  'illai', 'kaadu', 'alla', 'nahoy',
];

const FILLER_PREFIX =
  /^(hello|hi|hey|ok|okay|uh|um|actually|well|sir|madam|ji|namaste|नमस्ते|जी)[,\s]+/i;

const CONVERSATIONAL_PREFIXES: RegExp[] = [
  /^(my|our|the|his|her)?\s*(full\s+)?name\s+(is|:)\s*/i,
  /^(i\s+am|i'm|this\s+is|call\s+me|it\s+is|it's)\s+/i,
  /^(my\s+)?(father|father's|husband|husband's|spouse|spouse's|guardian|guardian's|mother|mother's)\s+(full\s+)?name\s+(is|:)\s*/i,
  /^(my\s+)?(nominee|nominee's)\s+(full\s+)?name\s+(is|:)\s*/i,
  /^(my\s+)?(date\s+of\s+birth|dob|birthday|birth\s+date)\s+(is|:)\s*/i,
  /^(i\s+was\s+born\s+on|born\s+on)\s+/i,
  /^(my\s+)?(address|village|location|house\s+address)\s+(is|:)\s*/i,
  /^(i\s+live\s+in|i\s+stay\s+at|i\s+am\s+from)\s+/i,
  /^(my\s+)?(mobile|phone|contact)\s*(number)?\s*(is|:)\s*/i,
  /^(my\s+)?(pin\s*code|pincode|postal\s+code)\s+(is|:)\s*/i,
  /^(my\s+)?(aadhaar|aadhar)\s*(number|card)?\s*(is|:)\s*/i,
  /^(i\s+want\s+to\s+deposit|deposit\s+amount\s+is|amount\s+is)\s*/i,
  /^(mera|hamara|mere|meri)\s+(poora\s+)?(naam|pata|mobile\s+number|pita\s+ka\s+naam|pati\s+ka\s+naam|nominee\s+ka\s+naam)\s+(hai\s+)?/i,
  /^(naam|pata|tarikh)\s+(hai\s+)?/i,
  /^(मेरा|हमारे|मेरे|मेरी)\s+(पूरा\s+)?(नाम|पता|पिता\s+का\s+नाम|पति\s+का\s+नाम|मोबाइल\s+नंबर)\s*/i,
];

const SUFFIX_PATTERNS: RegExp[] = [
  /[,.\s]+(hai|hoon|hu|ji|please|thank\s+you|thanks|rupees|rupaye|rupaiye|only)$/i,
  /[,.\s]+(है|हूँ|जी|रुपये|रुपए)$/i,
];

function toTitleCaseIfLatin(text: string): string {
  if (!/^[a-zA-Z\s.'-]+$/.test(text)) return text;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

export const nluService = {
  parseConfirmation(transcript: string): ConfirmationDecision {
    const cleaned = transcript.toLowerCase().trim();
    if (!cleaned) return null;

    const tokens = cleaned.split(/[\s,।.!?]+/).filter(Boolean);
    for (const token of tokens) {
      if (NO_PATTERNS.includes(token)) return 'no';
    }
    for (const token of tokens) {
      if (YES_PATTERNS.includes(token)) return 'yes';
    }
    for (const phrase of NO_PATTERNS) {
      if (cleaned.includes(phrase)) return 'no';
    }
    for (const phrase of YES_PATTERNS) {
      if (cleaned.includes(phrase)) return 'yes';
    }
    return null;
  },

  extractFieldValue(rawTranscript: string, kind: FieldKind, fieldId?: FormFieldId): string {
    const normalized = normalizeIndianDigits(rawTranscript).trim();
    if (!normalized) return '';

    if (kind === 'phone') {
      const digits = normalized.replace(/\D/g, '');
      return digits.length >= 10 ? digits.slice(-10) : digits || normalized;
    }

    if (kind === 'pincode') {
      const digits = normalized.replace(/\D/g, '');
      return digits.length >= 6 ? digits.slice(0, 6) : digits || normalized;
    }

    if (kind === 'aadhaar') {
      const digits = normalized.replace(/\D/g, '');
      if (digits.length >= 12) {
        const d = digits.slice(0, 12);
        return `${d.slice(0, 4)} ${d.slice(4, 8)} ${d.slice(8, 12)}`;
      }
      return digits || normalized;
    }

    if (kind === 'amount') {
      const lower = normalized.toLowerCase();
      for (const [phrase, val] of Object.entries(SPOKEN_AMOUNT_WORDS)) {
        if (lower.includes(phrase)) return String(val);
      }
      const digits = normalized.replace(/\D/g, '');
      return digits || normalized;
    }

    let cleaned = normalized.replace(/^[,.\s]+|[,.\s]+$/g, '');
    // Strip multiple conversational layers (e.g., "Hello, my name is bob")
    for (let pass = 0; pass < 3; pass++) {
      cleaned = cleaned.replace(FILLER_PREFIX, '').trim();
      for (const rx of CONVERSATIONAL_PREFIXES) {
        cleaned = cleaned.replace(rx, '').trim();
      }
    }
    for (const rx of SUFFIX_PATTERNS) {
      cleaned = cleaned.replace(rx, '').trim();
    }

    if (
      fieldId === 'fullName' ||
      fieldId === 'guardianName' ||
      fieldId === 'nomineeName'
    ) {
      return toTitleCaseIfLatin(cleaned);
    }

    return cleaned;
  },
};

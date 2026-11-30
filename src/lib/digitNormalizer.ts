const UNICODE_DIGIT_BLOCKS: Array<[number, number]> = [
  [0x0966, 0x096f], // Devanagari (Hindi, Marathi)
  [0x09e6, 0x09ef], // Bengali & Assamese
  [0x0a66, 0x0a6f], // Gurmukhi (Punjabi)
  [0x0ae6, 0x0aef], // Gujarati
  [0x0b66, 0x0b6f], // Odia
  [0x0be6, 0x0bef], // Tamil
  [0x0c66, 0x0c6f], // Telugu
  [0x0ce6, 0x0cef], // Kannada
  [0x0d66, 0x0d6f], // Malayalam
  [0x0660, 0x0669], // Arabic-Indic
  [0x06f0, 0x06f9], // Extended Arabic-Indic (Urdu)
];

/**
 * Normalizes digits from all major Indian Unicode scripts into ASCII 0-9.
 */
export function normalizeIndianDigits(input: string): string {
  let out = '';
  for (const ch of input) {
    const code = ch.charCodeAt(0);
    let replaced = ch;
    for (const [start, end] of UNICODE_DIGIT_BLOCKS) {
      if (code >= start && code <= end) {
        replaced = String(code - start);
        break;
      }
    }
    out += replaced;
  }
  return out;
}

export const SPOKEN_AMOUNT_WORDS: Record<string, number> = {
  'panch sau': 500,
  'paanch sau': 500,
  'five hundred': 500,
  'ek hazaar': 1000,
  'ek hazar': 1000,
  'one thousand': 1000,
  'do hazaar': 2000,
  'two thousand': 2000,
  'paanch hazaar': 5000,
  'panch hazaar': 5000,
  'five thousand': 5000,
  sau: 100,
  hundred: 100,
  hazaar: 1000,
  hazar: 1000,
  thousand: 1000,
};

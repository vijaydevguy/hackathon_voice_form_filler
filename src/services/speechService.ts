export interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

export interface SpeechRecognitionErrorEventLike {
  error: string;
}

export interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
}

export type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function scoreVoiceQuality(voice: SpeechSynthesisVoice, targetLang: string): number {
  const vLang = voice.lang.toLowerCase();
  const target = targetLang.toLowerCase();
  const shortTarget = target.split('-')[0];
  const name = voice.name.toLowerCase();

  let score = 0;
  if (vLang === target) score += 100;
  else if (vLang.startsWith(shortTarget)) score += 60;
  else if (vLang === 'hi-in' || vLang === 'en-in') score += 20;
  else return -1;

  // Strongly prefer Google and Microsoft Natural/Online voices over robotic local SAPI voices
  if (name.includes('natural')) score += 50;
  if (name.includes('google')) score += 45;
  if (name.includes('online')) score += 30;
  if (!voice.localService) score += 15;

  return score;
}

export const speechService = {
  getRecognitionConstructor(): SpeechRecognitionCtor | null {
    if (typeof window === 'undefined') return null;
    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
  },

  resolveBestVoice(
    voices: SpeechSynthesisVoice[],
    langCode: string,
    preferredVoiceURI?: string
  ): SpeechSynthesisVoice | null {
    if (preferredVoiceURI) {
      const explicit = voices.find((v) => v.voiceURI === preferredVoiceURI);
      if (explicit) return explicit;
    }

    let best: SpeechSynthesisVoice | null = null;
    let bestScore = -1;

    for (const v of voices) {
      const s = scoreVoiceQuality(v, langCode);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  },
};

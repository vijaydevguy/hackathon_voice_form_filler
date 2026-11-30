import { useCallback, useEffect, useRef, useState } from 'react';
import { speechService, type SpeechRecognitionInstance } from '../services/speechService';

export function useSpeechRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const isSupported = Boolean(speechService.getRecognitionConstructor());

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore if already stopped
      }
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(
    (langCode: string, onFinalResult: (transcript: string) => void) => {
      const Ctor = speechService.getRecognitionConstructor();
      if (!Ctor) {
        setError('Voice input requires Chrome or Edge. You can type below.');
        return;
      }

      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }

      setError(null);
      setInterimText('');

      const recognition = new Ctor();
      recognition.lang = langCode;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      let finalTranscript = '';

      recognition.onstart = () => setIsListening(true);

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = 0; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalTranscript += result[0].transcript + ' ';
          } else {
            interim += result[0].transcript;
          }
        }
        setInterimText((finalTranscript + interim).trim());
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setError('Microphone permission denied. Please allow mic access or type below.');
        } else if (event.error === 'no-speech') {
          setError('No speech detected. Tap the mic and speak clearly.');
        } else if (event.error !== 'aborted') {
          setError(`Voice error (${event.error}). Try again or type below.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        const trimmed = finalTranscript.trim();
        if (trimmed) {
          onFinalResult(trimmed);
        }
      };

      recognitionRef.current = recognition;
      try {
        recognition.start();
      } catch {
        setIsListening(false);
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return {
    isSupported,
    isListening,
    interimText,
    error,
    startListening,
    stopListening,
    clearError: () => setError(null),
  };
}

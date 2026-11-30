import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getLanguageMeta } from '../config/languages';
import { EMPTY_FORM_VALUES, POST_OFFICE_FORM_FIELDS } from '../config/postOfficeFormSchema';
import {
  aiRagService,
  DEFAULT_AI_RAG_CONFIG,
  type AiRagConfig,
} from '../services/aiRagService';
import { nluService } from '../services/nluService';
import type { AppStage, DeliveryTab, FormFieldId, FormValues } from '../types';
import { useSpeechRecognition } from './useSpeechRecognition';
import { useSpeechSynthesis } from './useSpeechSynthesis';

export function useVoiceFormFlow() {
  const { t, i18n } = useTranslation();
  const [langCode, setLangCode] = useState<string>('hi-IN');
  const [stage, setStage] = useState<AppStage>('welcome');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [values, setValues] = useState<FormValues>(EMPTY_FORM_VALUES);
  const [pendingValue, setPendingValue] = useState<string | null>(null);
  const [faqAnswer, setFaqAnswer] = useState<string | null>(null);
  const [deliveryTab, setDeliveryTab] = useState<DeliveryTab>('online');
  const [aiConfig, setAiConfig] = useState<AiRagConfig>(DEFAULT_AI_RAG_CONFIG);

  const language = getLanguageMeta(langCode);
  const currentField = POST_OFFICE_FORM_FIELDS[stepIndex];

  const {
    speak,
    stopSpeaking,
    isSpeaking,
    isMuted,
    setIsMuted,
    availableVoices,
    preferredVoiceURI,
    setPreferredVoiceURI,
  } = useSpeechSynthesis();

  const {
    isListening,
    interimText,
    error: voiceError,
    startListening,
    stopListening,
    clearError,
  } = useSpeechRecognition();

  const speakCurrentQuestion = useCallback(
    (idx: number, targetLangCode = langCode) => {
      const field = POST_OFFICE_FORM_FIELDS[idx];
      const meta = getLanguageMeta(targetLangCode);
      const tf = i18n.getFixedT(meta.shortCode);
      speak(tf(`fields.${field.id}.question`), meta.code);
    },
    [i18n, langCode, speak]
  );

  const startWithLanguage = useCallback(
    async (code: string) => {
      const meta = getLanguageMeta(code);
      setLangCode(meta.code);
      await i18n.changeLanguage(meta.shortCode);
      setStage('filling');
      setStepIndex(0);
      setPendingValue(null);
      setFaqAnswer(null);
      clearError();

      const tf = i18n.getFixedT(meta.shortCode);
      const greeting = tf('voice.greeting');
      const firstQ = tf(`fields.${POST_OFFICE_FORM_FIELDS[0].id}.question`);
      speak(`${greeting} ${firstQ}`, meta.code);
    },
    [clearError, i18n, speak]
  );

  const changeLanguage = useCallback(
    async (code: string) => {
      const meta = getLanguageMeta(code);
      setLangCode(meta.code);
      await i18n.changeLanguage(meta.shortCode);
      stopListening();
      stopSpeaking();
      clearError();

      if (stage === 'filling') {
        const tf = i18n.getFixedT(meta.shortCode);
        speak(tf(`fields.${currentField.id}.question`), meta.code);
      }
    },
    [clearError, currentField.id, i18n, speak, stage, stopListening, stopSpeaking]
  );

  const advanceToNextStep = useCallback(
    (updatedValues: FormValues) => {
      setPendingValue(null);
      setFaqAnswer(null);
      if (stepIndex + 1 < POST_OFFICE_FORM_FIELDS.length) {
        const nextIdx = stepIndex + 1;
        setStepIndex(nextIdx);
        speakCurrentQuestion(nextIdx);
      } else {
        setStage('complete');
        setValues(updatedValues);
        speak(t('voice.completionSpeech'), language.code);
      }
    },
    [language.code, speak, speakCurrentQuestion, stepIndex, t]
  );

  const confirmYes = useCallback(() => {
    if (pendingValue === null) return;
    const updated = { ...values, [currentField.id]: pendingValue };
    setValues(updated);
    advanceToNextStep(updated);
  }, [advanceToNextStep, currentField.id, pendingValue, values]);

  const confirmNo = useCallback(() => {
    setPendingValue(null);
    speak(t('voice.speakAgainHint'), language.code);
  }, [language.code, speak, t]);

  const repeatPendingValue = useCallback(() => {
    if (pendingValue === null) return;
    speak(pendingValue, language.code);
  }, [language.code, pendingValue, speak]);

  const processSpokenAnswer = useCallback(
    async (transcript: string) => {
      setFaqAnswer(null);
      const result = await aiRagService.processSpeechWithRag(
        transcript,
        currentField,
        language.shortCode,
        aiConfig
      );

      if (result.type === 'faq_answer') {
        setFaqAnswer(result.value);
        speak(result.value, language.code);
        return;
      }

      const extracted = result.value;
      if (!extracted) return;
      setPendingValue(extracted);

      const confirmText = t('voice.confirmPrompt', { value: extracted });
      speak(confirmText, language.code, () => {
        startListening(language.code, (confirmTranscript) => {
          const decision = nluService.parseConfirmation(confirmTranscript);
          if (decision === 'yes') {
            const updated = { ...values, [currentField.id]: extracted };
            setValues(updated);
            advanceToNextStep(updated);
          } else if (decision === 'no') {
            setPendingValue(null);
            speak(t('voice.speakAgainHint'), language.code);
          }
        });
      });
    },
    [
      advanceToNextStep,
      aiConfig,
      currentField,
      language.code,
      language.shortCode,
      speak,
      startListening,
      t,
      values,
    ]
  );

  const tapMic = useCallback(() => {
    stopSpeaking();
    startListening(language.code, (transcript) => {
      void processSpokenAnswer(transcript);
    });
  }, [language.code, processSpokenAnswer, startListening, stopSpeaking]);

  const goToStep = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= POST_OFFICE_FORM_FIELDS.length) return;
      setPendingValue(null);
      setFaqAnswer(null);
      setStepIndex(idx);
      speakCurrentQuestion(idx);
    },
    [speakCurrentQuestion]
  );

  const updateField = useCallback((id: FormFieldId, value: string) => {
    setValues((prev) => ({ ...prev, [id]: value }));
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      if (!prev) stopSpeaking();
      return !prev;
    });
  }, [setIsMuted, stopSpeaking]);

  const resetAll = useCallback(() => {
    stopListening();
    stopSpeaking();
    setValues(EMPTY_FORM_VALUES);
    setStepIndex(0);
    setPendingValue(null);
    setFaqAnswer(null);
    setStage('welcome');
  }, [stopListening, stopSpeaking]);

  return {
    language,
    stage,
    setStage,
    stepIndex,
    currentField,
    values,
    pendingValue,
    faqAnswer,
    deliveryTab,
    setDeliveryTab,
    isListening,
    isSpeaking,
    isMuted,
    interimText,
    voiceError,
    availableVoices,
    preferredVoiceURI,
    setPreferredVoiceURI,
    aiConfig,
    setAiConfig,
    startWithLanguage,
    changeLanguage,
    speakCurrentQuestion,
    speakText: (text: string) => speak(text, language.code),
    tapMic,
    stopListening,
    confirmYes,
    confirmNo,
    repeatPendingValue,
    processSpokenAnswer: (txt: string) => void processSpokenAnswer(txt),
    goToStep,
    updateField,
    toggleMute,
    resetAll,
  };
}

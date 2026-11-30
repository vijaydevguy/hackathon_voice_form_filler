import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Calendar,
  Check,
  CreditCard,
  Heart,
  HelpCircle,
  Home,
  IndianRupee,
  MapPin,
  Mic,
  MicOff,
  Phone,
  RotateCcw,
  User,
  Users,
  Volume2,
} from 'lucide-react';
import type { FieldIconName, FormFieldDef } from '../types';

interface VoiceAssistantPanelProps {
  field: FormFieldDef;
  stepIndex: number;
  totalSteps: number;
  pendingValue: string | null;
  faqAnswer: string | null;
  isListening: boolean;
  isSpeaking: boolean;
  interimText: string;
  voiceError: string | null;
  onTapMic: () => void;
  onStopMic: () => void;
  onSpeakQuestion: () => void;
  onRepeatPendingValue: () => void;
  onConfirmYes: () => void;
  onConfirmNo: () => void;
  onManualSubmit: (val: string) => void;
  onPrevStep: () => void;
}

function FieldIcon({ icon }: { icon: FieldIconName }) {
  const cls = 'w-8 h-8 text-orange-600';
  switch (icon) {
    case 'user':
      return <User className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'calendar':
      return <Calendar className={cls} />;
    case 'phone':
      return <Phone className={cls} />;
    case 'home':
      return <Home className={cls} />;
    case 'mapPin':
      return <MapPin className={cls} />;
    case 'id':
      return <CreditCard className={cls} />;
    case 'heart':
      return <Heart className={cls} />;
    case 'rupee':
      return <IndianRupee className={cls} />;
  }
}

export const VoiceAssistantPanel: React.FC<VoiceAssistantPanelProps> = ({
  field,
  stepIndex,
  totalSteps,
  pendingValue,
  faqAnswer,
  isListening,
  isSpeaking,
  interimText,
  voiceError,
  onTapMic,
  onStopMic,
  onSpeakQuestion,
  onRepeatPendingValue,
  onConfirmYes,
  onConfirmNo,
  onManualSubmit,
  onPrevStep,
}) => {
  const { t } = useTranslation();
  const [manualText, setManualText] = useState('');

  const handleManualFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualText.trim()) return;
    onManualSubmit(manualText.trim());
    setManualText('');
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 md:p-8 flex flex-col items-center text-center">
      <div className="w-full flex items-center justify-between text-sm font-medium text-slate-500 mb-3">
        <button
          type="button"
          onClick={onPrevStep}
          disabled={stepIndex === 0}
          className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          {t('voice.back')}
        </button>
        <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full font-semibold">
          {t('voice.stepCounter', { current: stepIndex + 1, total: totalSteps })}
        </span>
      </div>

      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-green-600 transition-all duration-300"
          style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
        />
      </div>

      <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center mb-4 shadow-sm">
        <FieldIcon icon={field.icon} />
      </div>

      <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">
        {t(`fields.${field.id}.label`)}
      </p>

      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 max-w-xl leading-snug">
        {t(`fields.${field.id}.question`)}
      </h2>

      <button
        type="button"
        onClick={onSpeakQuestion}
        className="inline-flex items-center gap-2 text-sm font-medium text-orange-700 bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-full mb-5 transition"
      >
        <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
        {isSpeaking ? t('voice.speaking') : t('voice.hearAgain')}
      </button>

      {/* Civic RAG Answer Banner (when user asks a help question) */}
      {faqAnswer && (
        <div className="w-full max-w-md bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4 text-left flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <p className="text-sm font-medium text-blue-900">{faqAnswer}</p>
        </div>
      )}

      {pendingValue !== null ? (
        <div className="w-full max-w-md bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 mb-4">
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm font-medium text-amber-800">{t('voice.heardLabel')}</p>
            <button
              type="button"
              onClick={onRepeatPendingValue}
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-900 bg-amber-200/70 hover:bg-amber-200 px-2.5 py-1 rounded-full transition"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Repeat Word
            </button>
          </div>
          <p className="text-2xl font-bold text-slate-900 break-words mb-5">{pendingValue}</p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onConfirmYes}
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-4 rounded-2xl text-lg shadow-md active:scale-95 transition"
            >
              <Check className="w-6 h-6" />
              {t('voice.yesLabel')}
            </button>
            <button
              type="button"
              onClick={onConfirmNo}
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-4 rounded-2xl text-lg shadow-md active:scale-95 transition"
            >
              <RotateCcw className="w-5 h-5" />
              {t('voice.noLabel')}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center my-2">
          <button
            type="button"
            onClick={isListening ? onStopMic : onTapMic}
            aria-label={isListening ? t('voice.listening') : t('voice.tapMic')}
            className={`relative w-28 h-28 rounded-full flex items-center justify-center shadow-xl transition-transform active:scale-95 ${
              isListening
                ? 'bg-red-600 text-white ring-8 ring-red-200 animate-pulse'
                : 'bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white ring-8 ring-orange-100'
            }`}
          >
            {isListening ? <MicOff className="w-12 h-12" /> : <Mic className="w-12 h-12" />}
          </button>

          <p className="mt-4 text-base font-semibold text-slate-700">
            {isListening ? t('voice.listening') : t('voice.tapMic')}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {t('voice.exampleLabel')} {field.example}
          </p>
        </div>
      )}

      {interimText && (
        <div className="mt-3 px-4 py-2 bg-slate-100 rounded-xl text-slate-700 text-sm font-medium max-w-md">
          “{interimText}”
        </div>
      )}

      {voiceError && (
        <div className="mt-3 px-4 py-2 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm max-w-md">
          {voiceError}
        </div>
      )}

      {pendingValue === null && (
        <form
          onSubmit={handleManualFormSubmit}
          className="w-full max-w-md mt-6 pt-5 border-t border-slate-100"
        >
          <label className="block text-xs text-slate-400 mb-2">{t('voice.orTypeHint')}</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder={field.example}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold transition"
            >
              {t('voice.nextBtn')}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

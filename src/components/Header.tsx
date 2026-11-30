import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages, Mic, RotateCcw, Settings, Volume2, VolumeX } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../config/languages';
import type { AppStage } from '../types';

interface HeaderProps {
  langCode: string;
  stage: AppStage;
  isMuted: boolean;
  onChangeLanguage: (code: string) => void;
  onToggleMute: () => void;
  onOpenSettings: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  langCode,
  stage,
  isMuted,
  onChangeLanguage,
  onToggleMute,
  onOpenSettings,
  onReset,
}) => {
  const { t } = useTranslation();

  return (
    <header className="bg-white/90 backdrop-blur border-b border-orange-100 sticky top-0 z-20 no-print">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-green-600 text-white flex items-center justify-center shadow-sm">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900 leading-tight">
              VaaniForm <span className="text-orange-600">India</span>
            </h1>
            <p className="text-[11px] text-slate-500 font-medium">{t('app.subtitle')}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl px-2.5 py-1.5">
            <Languages className="w-4 h-4 text-slate-600" />
            <select
              aria-label="Select Language"
              value={langCode}
              onChange={(e) => onChangeLanguage(e.target.value)}
              className="bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            title={isMuted ? 'Unmute Voice' : 'Mute Voice'}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title="Voice & AI/RAG Settings"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
          >
            <Settings className="w-5 h-5" />
          </button>

          {stage !== 'welcome' && (
            <button
              type="button"
              onClick={onReset}
              title="Start Over"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

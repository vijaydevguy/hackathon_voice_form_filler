import React from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../config/languages';

interface WelcomeLanguagePickerProps {
  selectedLangCode: string;
  onSelectLanguage: (code: string) => void;
}

export const WelcomeLanguagePicker: React.FC<WelcomeLanguagePickerProps> = ({
  selectedLangCode,
  onSelectLanguage,
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8 flex items-center justify-center h-full w-full">
      {/* <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
          {t('welcome.badge')}
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
          {t('welcome.title')}
        </h2>
        <p className="text-slate-600 text-base md:text-lg">{t('welcome.subtitle')}</p>
      </div> */}

      <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6 md:p-8">
        <p className="text-center text-sm font-bold uppercase tracking-wider text-slate-500 mb-5">
          {t('welcome.chooseLanguage')}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {SUPPORTED_LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => onSelectLanguage(l.code)}
              className={`p-4 rounded-2xl border-2 text-left transition hover:border-orange-500 hover:bg-orange-50/60 active:scale-95 ${
                l.code === selectedLangCode
                  ? 'border-orange-500 bg-orange-50/50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <p className="text-xl font-bold text-slate-900">{l.nativeName}</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{l.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

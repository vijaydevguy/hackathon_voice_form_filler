import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import { POST_OFFICE_FORM_FIELDS } from '../config/postOfficeFormSchema';
import type { FormValues } from '../types';

interface LiveFormPreviewProps {
  values: FormValues;
  stepIndex: number;
  onSelectStep: (idx: number) => void;
  onSkipToOutput: () => void;
}

export const LiveFormPreview: React.FC<LiveFormPreviewProps> = ({
  values,
  stepIndex,
  onSelectStep,
  onSkipToOutput,
}) => {
  const { t } = useTranslation();

  return (
    <div className="lg:col-span-5 bg-white rounded-3xl shadow-md border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
          {t('voice.livePreview')}
        </h3>
        <button
          type="button"
          onClick={onSkipToOutput}
          className="text-xs font-semibold text-orange-600 hover:underline"
        >
          {t('voice.skipToOutput')}
        </button>
      </div>
      <div className="space-y-2.5">
        {POST_OFFICE_FORM_FIELDS.map((f, idx) => {
          const val = values[f.id];
          const isActive = idx === stepIndex;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`w-full text-left p-2.5 rounded-xl border transition flex items-center justify-between gap-2 ${
                isActive
                  ? 'border-orange-400 bg-orange-50'
                  : val
                  ? 'border-green-200 bg-green-50/40'
                  : 'border-slate-100 bg-slate-50/60'
              }`}
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-slate-500 truncate">
                  {t(`fields.${f.id}.label`)}
                </p>
                <p className="text-sm font-bold text-slate-900 truncate">{val || '—'}</p>
              </div>
              {val && <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};

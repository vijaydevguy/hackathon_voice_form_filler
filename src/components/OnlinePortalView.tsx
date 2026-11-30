import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Globe, Send, Volume2 } from 'lucide-react';
import { POST_OFFICE_FORM_FIELDS } from '../config/postOfficeFormSchema';
import { portalService } from '../services/portalService';
import type { FormFieldId, FormValues, PortalSubmissionReceipt } from '../types';

interface OnlinePortalViewProps {
  values: FormValues;
  onUpdateField: (id: FormFieldId, value: string) => void;
  onSpeak: (text: string) => void;
}

export const OnlinePortalView: React.FC<OnlinePortalViewProps> = ({
  values,
  onUpdateField,
  onSpeak,
}) => {
  const { t } = useTranslation();
  const [receipt, setReceipt] = useState<PortalSubmissionReceipt | null>(null);

  const handleReadSummary = () => {
    const summary = `${values.fullName}, ${values.mobile}, ${values.address}, ${values.pincode}, ₹${values.initialDeposit || '500'}.`;
    onSpeak(summary);
  };

  const handleSubmitOnline = (e: React.FormEvent) => {
    e.preventDefault();
    const res = portalService.submitPostOfficeApplication(values);
    setReceipt(res);
    onSpeak(t('online.submittedSpeech', { refId: res.referenceId }));
  };

  if (receipt) {
    return (
      <div className="bg-white rounded-3xl shadow-lg border border-green-200 p-8 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">{t('online.submittedTitle')}</h3>
        <p className="text-slate-600 mb-6">{t('online.submittedDesc')}</p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 max-w-md mx-auto mb-6 text-left space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">{t('online.refId')}</span>
            <span className="font-mono font-bold text-green-700">{receipt.referenceId}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">{t('online.applicant')}</span>
            <span className="font-semibold text-slate-900">{receipt.applicantName}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">{t('online.mobile')}</span>
            <span className="font-semibold text-slate-900">{receipt.mobile}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">{t('online.deposit')}</span>
            <span className="font-semibold text-slate-900">₹{receipt.initialDeposit}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setReceipt(null)}
          className="px-6 py-3 rounded-xl bg-slate-800 text-white font-semibold hover:bg-slate-900 transition"
        >
          {t('online.editPortalBtn')}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-red-700 to-orange-600 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Globe className="w-6 h-6" />
          <div>
            <p className="text-xs uppercase tracking-wider opacity-90">
              {t('online.portalSubtitle')}
            </p>
            <h3 className="text-lg font-bold">{t('online.portalTitle')}</h3>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReadSummary}
          className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full text-sm font-semibold transition"
        >
          <Volume2 className="w-4 h-4" />
          {t('online.hearSummary')}
        </button>
      </div>

      <form onSubmit={handleSubmitOnline} className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {POST_OFFICE_FORM_FIELDS.map((f) => (
            <div key={f.id} className={f.id === 'address' ? 'md:col-span-2' : ''}>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {t(`fields.${f.id}.label`)}
              </label>
              <input
                type="text"
                value={values[f.id]}
                onChange={(e) => onUpdateField(f.id, e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 text-slate-900 font-medium"
              />
            </div>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
          <p className="text-xs text-slate-500">{t('online.helperText')}</p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-md transition active:scale-95"
          >
            <Send className="w-5 h-5" />
            {t('online.submitOnline')}
          </button>
        </div>
      </form>
    </div>
  );
};

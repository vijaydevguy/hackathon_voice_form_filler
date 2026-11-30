import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  Camera,
  Download,
  FileCheck2,
  IndianRupee,
  Printer,
  Volume2,
} from 'lucide-react';
import { POST_OFFICE_FORM_FIELDS } from '../config/postOfficeFormSchema';
import { pdfService } from '../services/pdfService';
import type { FormValues, LanguageMeta } from '../types';

interface OfflineGuideViewProps {
  language: LanguageMeta;
  values: FormValues;
  onSpeak: (text: string) => void;
}

export const OfflineGuideView: React.FC<OfflineGuideViewProps> = ({
  language,
  values,
  onSpeak,
}) => {
  const { t } = useTranslation();
  const formRef = useRef<HTMLDivElement | null>(null);
  const [downloading, setDownloading] = useState(false);

  const amount = values.initialDeposit || '500';

  const handleDownloadPdf = async () => {
    if (!formRef.current) return;
    setDownloading(true);
    try {
      await pdfService.downloadElementAsPdf(formRef.current, values.fullName);
    } finally {
      setDownloading(false);
    }
  };

  const handleSpeakOfflineSteps = () => {
    onSpeak(t('offline.spokenSteps', { amount }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{t('offline.guideTitle')}</h3>
            <p className="text-sm text-slate-600">{t('offline.guideDesc')}</p>
          </div>
          <button
            type="button"
            onClick={handleSpeakOfflineSteps}
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-4 py-2.5 rounded-full shadow-sm transition"
          >
            <Volume2 className="w-4 h-4" />
            {t('offline.listenSteps')}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-amber-100 flex items-start gap-3">
            <Camera className="w-7 h-7 text-orange-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-900 text-sm">{t('offline.step1Title')}</p>
              <p className="text-xs text-slate-500">{t('offline.step1Desc')}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-amber-100 flex items-start gap-3">
            <FileCheck2 className="w-7 h-7 text-orange-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-900 text-sm">{t('offline.step2Title')}</p>
              <p className="text-xs text-slate-500">{t('offline.step2Desc')}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-amber-100 flex items-start gap-3">
            <IndianRupee className="w-7 h-7 text-green-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-900 text-sm">
                {t('offline.step3Title', { amount })}
              </p>
              <p className="text-xs text-slate-500">{t('offline.step3Desc')}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-amber-100 flex items-start gap-3">
            <Building2 className="w-7 h-7 text-blue-600 shrink-0" />
            <div>
              <p className="font-bold text-slate-900 text-sm">{t('offline.step4Title')}</p>
              <p className="text-xs text-slate-500">{t('offline.step4Desc')}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-md transition active:scale-95 disabled:opacity-60"
          >
            <Download className="w-5 h-5" />
            {downloading ? t('offline.generatingPdf') : t('offline.downloadPdf')}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold px-5 py-3.5 rounded-2xl transition"
          >
            <Printer className="w-5 h-5" />
            {t('offline.printForm')}
          </button>
        </div>
      </div>

      {/* Printable Official Form Preview */}
      <div
        ref={formRef}
        className="bg-white border-2 border-slate-800 rounded-xl p-6 md:p-8 shadow-sm text-slate-900"
      >
        <div className="border-b-2 border-slate-800 pb-4 mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-700">
              Department of Posts • India Post
            </p>
            <h4 className="text-xl font-extrabold mt-0.5">
              POST OFFICE SAVINGS ACCOUNT (POSA) — APPLICATION FORM
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Generated via VaaniForm Voice Assistant • Language: {language.name} (
              {language.nativeName})
            </p>
          </div>
          <div className="w-24 h-28 border-2 border-dashed border-slate-400 flex items-center justify-center text-center text-[11px] text-slate-400 p-2 shrink-0">
            Affix Passport Photo
          </div>
        </div>

        <table className="w-full border-collapse text-sm">
          <tbody>
            {POST_OFFICE_FORM_FIELDS.map((f) => (
              <tr key={f.id} className="border-b border-slate-300">
                <td className="py-2.5 pr-4 font-semibold text-slate-700 w-2/5 align-top">
                  {f.officialLabel}
                </td>
                <td className="py-2.5 pl-3 font-bold text-slate-900 border-l border-slate-300">
                  {values[f.id] || '____________________________'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 pt-6 border-t border-slate-300 flex items-end justify-between text-xs text-slate-600">
          <div>
            <p className="font-semibold">Documents Attached:</p>
            <p>[ ] Aadhaar Card Copy &nbsp;&nbsp; [ ] 2 Passport Photos</p>
          </div>
          <div className="text-right">
            <div className="w-44 border-b border-slate-700 mb-1 h-8" />
            <p className="font-semibold">Signature / Thumb Impression</p>
          </div>
        </div>
      </div>
    </div>
  );
};

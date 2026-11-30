import React from 'react';
import { Bot, Volume2, X } from 'lucide-react';
import type { AiBackendMode, AiRagConfig } from '../services/aiRagService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableVoices: SpeechSynthesisVoice[];
  preferredVoiceURI: string;
  onChangeVoice: (uri: string) => void;
  onTestVoice: () => void;
  aiConfig: AiRagConfig;
  onChangeAiConfig: (cfg: AiRagConfig) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  availableVoices,
  preferredVoiceURI,
  onChangeVoice,
  onTestVoice,
  aiConfig,
  onChangeAiConfig,
}) => {
  if (!isOpen) return null;

  const setMode = (mode: AiBackendMode) => onChangeAiConfig({ ...aiConfig, mode });

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-bold text-slate-900">Voice & AI + RAG Settings</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Voice Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            Browser Voice (Pick Natural / Google Voice for Clarity)
          </label>
          <div className="flex gap-2">
            <select
              value={preferredVoiceURI}
              onChange={(e) => onChangeVoice(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm bg-slate-50"
            >
              <option value="">Auto (Best Natural/Google Voice)</option>
              {availableVoices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={onTestVoice}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-100 text-orange-800 text-sm font-semibold hover:bg-orange-200"
            >
              <Volume2 className="w-4 h-4" />
              Test
            </button>
          </div>
        </div>

        {/* AI + RAG Mode */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            AI + RAG Extraction Mode
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'local-rag', label: 'Zero-Key RAG' },
                { id: 'ollama', label: 'Local Ollama' },
                { id: 'gemini', label: 'Gemini (Key)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  aiConfig.mode === opt.id
                    ? 'border-orange-500 bg-orange-50 text-orange-800'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {aiConfig.mode === 'ollama' && (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <input
                type="text"
                value={aiConfig.ollamaUrl}
                onChange={(e) => onChangeAiConfig({ ...aiConfig, ollamaUrl: e.target.value })}
                placeholder="http://localhost:11434"
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <input
                type="text"
                value={aiConfig.ollamaModel}
                onChange={(e) => onChangeAiConfig({ ...aiConfig, ollamaModel: e.target.value })}
                placeholder="llama3.2"
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          )}

          {aiConfig.mode === 'gemini' && (
            <div className="pt-2">
              <input
                type="password"
                value={aiConfig.geminiApiKey}
                onChange={(e) => onChangeAiConfig({ ...aiConfig, geminiApiKey: e.target.value })}
                placeholder="Optional Gemini API Key (stored in memory only)"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          )}

          <p className="text-[11px] text-slate-500">
            Default <strong>Zero-Key RAG</strong> runs 100% locally with no API keys.
          </p>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

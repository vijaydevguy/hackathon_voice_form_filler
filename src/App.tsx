import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Globe } from 'lucide-react';
import { POST_OFFICE_FORM_FIELDS } from './config/postOfficeFormSchema';
import { useVoiceFormFlow } from './hooks/useVoiceFormFlow';
import { Header } from './components/Header';
import { WelcomeLanguagePicker } from './components/WelcomeLanguagePicker';
import { VoiceAssistantPanel } from './components/VoiceAssistantPanel';
import { LiveFormPreview } from './components/LiveFormPreview';
import { OnlinePortalView } from './components/OnlinePortalView';
import { OfflineGuideView } from './components/OfflineGuideView';
import { SettingsModal } from './components/SettingsModal';

export function App() {
  const { t } = useTranslation();
  const flow = useVoiceFormFlow();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50/70 via-white to-green-50/50">
      <Header
        langCode={flow.language.code}
        stage={flow.stage}
        isMuted={flow.isMuted}
        onChangeLanguage={flow.changeLanguage}
        onToggleMute={flow.toggleMute}
        onOpenSettings={() => setSettingsOpen(true)}
        onReset={flow.resetAll}
      />

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        availableVoices={flow.availableVoices}
        preferredVoiceURI={flow.preferredVoiceURI}
        onChangeVoice={flow.setPreferredVoiceURI}
        onTestVoice={() => flow.speakText(t('voice.greeting'))}
        aiConfig={flow.aiConfig}
        onChangeAiConfig={flow.setAiConfig}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 md:py-10">
        {flow.stage === 'welcome' && (
          <WelcomeLanguagePicker
            selectedLangCode={flow.language.code}
            onSelectLanguage={flow.startWithLanguage}
          />
        )}

        {flow.stage === 'filling' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <VoiceAssistantPanel
                field={flow.currentField}
                stepIndex={flow.stepIndex}
                totalSteps={POST_OFFICE_FORM_FIELDS.length}
                pendingValue={flow.pendingValue}
                faqAnswer={flow.faqAnswer}
                isListening={flow.isListening}
                isSpeaking={flow.isSpeaking}
                interimText={flow.interimText}
                voiceError={flow.voiceError}
                onTapMic={flow.tapMic}
                onStopMic={flow.stopListening}
                onSpeakQuestion={() => flow.speakCurrentQuestion(flow.stepIndex)}
                onRepeatPendingValue={flow.repeatPendingValue}
                onConfirmYes={flow.confirmYes}
                onConfirmNo={flow.confirmNo}
                onManualSubmit={flow.processSpokenAnswer}
                onPrevStep={() => flow.goToStep(flow.stepIndex - 1)}
              />
            </div>

            <LiveFormPreview
              values={flow.values}
              stepIndex={flow.stepIndex}
              onSelectStep={flow.goToStep}
              onSkipToOutput={() => flow.setStage('complete')}
            />
          </div>
        )}

        {flow.stage === 'complete' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-200 flex flex-wrap gap-2 justify-between items-center no-print">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => flow.setDeliveryTab('online')}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition ${
                    flow.deliveryTab === 'online'
                      ? 'bg-orange-600 text-white shadow'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  {t('modes.onlineTitle')}
                </button>
                <button
                  type="button"
                  onClick={() => flow.setDeliveryTab('offline')}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition ${
                    flow.deliveryTab === 'offline'
                      ? 'bg-orange-600 text-white shadow'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  {t('modes.offlineTitle')}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  flow.setStage('filling');
                  flow.goToStep(0);
                }}
                className="text-sm font-semibold text-slate-600 hover:text-orange-600 px-3 py-2"
              >
                {t('voice.editByVoice')}
              </button>
            </div>

            {flow.deliveryTab === 'online' ? (
              <OnlinePortalView
                values={flow.values}
                onUpdateField={flow.updateField}
                onSpeak={flow.speakText}
              />
            ) : (
              <OfflineGuideView
                language={flow.language}
                values={flow.values}
                onSpeak={flow.speakText}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

import { CIVIC_KNOWLEDGE_BASE, type CivicKnowledgeDoc } from '../config/civicKnowledgeBase';
import type { FormFieldDef } from '../types';
import { nluService } from './nluService';

export type AiBackendMode = 'local-rag' | 'ollama' | 'gemini';

export interface AiRagConfig {
  mode: AiBackendMode;
  ollamaUrl: string;
  ollamaModel: string;
  geminiApiKey: string;
}

export const DEFAULT_AI_RAG_CONFIG: AiRagConfig = {
  mode: 'local-rag',
  ollamaUrl: 'http://localhost:11434',
  ollamaModel: 'llama3.2',
  geminiApiKey: '',
};

export interface RagExtractionResult {
  type: 'field_value' | 'faq_answer';
  value: string;
  matchedDocs: CivicKnowledgeDoc[];
}

const QUESTION_MARKERS = [
  '?', 'what is', 'how much', 'which document', 'where to', 'when is', 'why',
  'kya', 'kitna', 'kitne', 'kahan', 'kab', 'kaun', 'chahiye', 'lagta',
  'क्या', 'कितना', 'कितने', 'कहां', 'कब', 'चाहिए',
];

export const aiRagService = {
  retrieveCivicContext(query: string, topK = 2): CivicKnowledgeDoc[] {
    const lower = query.toLowerCase();
    const scored = CIVIC_KNOWLEDGE_BASE.map((doc) => {
      let score = 0;
      for (const kw of doc.keywords) {
        if (lower.includes(kw)) score += 1;
      }
      return { doc, score };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    return scored.map((s) => s.doc);
  },

  isHelpQuestion(transcript: string): boolean {
    const lower = transcript.toLowerCase().trim();
    return QUESTION_MARKERS.some((m) => lower.includes(m));
  },

  async processSpeechWithRag(
    transcript: string,
    field: FormFieldDef,
    shortLang: string,
    config: AiRagConfig
  ): Promise<RagExtractionResult> {
    const matchedDocs = this.retrieveCivicContext(transcript);

    // 1. If user asked a civic/form question, answer directly from RAG knowledge base
    if (this.isHelpQuestion(transcript) && matchedDocs.length > 0) {
      const answer =
        shortLang === 'hi' ? matchedDocs[0].contentHi : matchedDocs[0].contentEn;
      return { type: 'faq_answer', value: answer, matchedDocs };
    }

    // 2. Optional Local Ollama AI + RAG extraction (Zero secret keys)
    if (config.mode === 'ollama' && config.ollamaUrl) {
      try {
        const ragContext = matchedDocs.map((d) => `${d.title}: ${d.contentEn}`).join('\n');
        const prompt = `Extract ONLY the clean value for the form field "${field.id}" (${field.officialLabel}) from the user's speech: "${transcript}".
Context:
${ragContext}
Rules:
- If the user says "my name is bob", return ONLY "Bob".
- If phone, return 10 digits only.
- If pincode, return 6 digits only.
- If amount, return digits only.
- Return ONLY the extracted value with no quotes or explanation.`;

        const res = await fetch(`${config.ollamaUrl.replace(/\/$/, '')}/api/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: config.ollamaModel || 'llama3.2',
            prompt,
            stream: false,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as { response?: string };
          const cleaned = (data.response || '').trim().replace(/^["']|["']$/g, '');
          if (cleaned) {
            return { type: 'field_value', value: cleaned, matchedDocs };
          }
        }
      } catch {
        // Fallback seamlessly to local NLU
      }
    }

    // 3. Optional Gemini Free-Tier AI + RAG extraction (only if user enters their own key)
    if (config.mode === 'gemini' && config.geminiApiKey.trim()) {
      try {
        const ragContext = matchedDocs.map((d) => `${d.title}: ${d.contentEn}`).join('\n');
        const prompt = `Extract ONLY the clean value for form field "${field.id}" (${field.officialLabel}) from: "${transcript}".
Context: ${ragContext}
Return ONLY the clean value (e.g. "my name is bob" -> "Bob"). No extra words.`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
            config.geminiApiKey.trim()
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          }
        );
        if (res.ok) {
          const data = (await res.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
          };
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (text) {
            return {
              type: 'field_value',
              value: text.replace(/^["']|["']$/g, ''),
              matchedDocs,
            };
          }
        }
      } catch {
        // Fallback seamlessly to local NLU
      }
    }

    // 4. Default Zero-Key Local NLU Engine
    const extracted = nluService.extractFieldValue(transcript, field.kind, field.id);
    return { type: 'field_value', value: extracted, matchedDocs };
  },
};

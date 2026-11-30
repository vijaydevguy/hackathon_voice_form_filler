# RAG Implementation Plan for VaaniForm India

## 1. Is Implementing RAG Right for This Project?

**Yes — RAG (Retrieval-Augmented Generation) is the right architecture for the *knowledge & guidance* layer, when combined with Voice + Slot Extraction.**

### Where RAG IS the Right Choice
1. **Answering Citizen Questions Grounded in Official Rules:**
   - Uneducated / first-time users don't just answer form questions — they ask questions mid-flow:
     - *"Khata kholne mein kitna paisa lagega?"* (How much money is needed?)
     - *"Aadhaar nahi hai toh kya le jaayein?"* (What if I don't have Aadhaar?)
     - *"Post office kab khulta hai?"* (When does the post office open?)
   - Without RAG, an LLM can **hallucinate** wrong fees, wrong documents, or outdated rules. With RAG, answers are strictly grounded in verified India Post / Bank circulars.
2. **Supporting Multiple Forms (Scaling Beyond 1 Flow):**
   - When a user says *"Mujhe pension wala form bharna hai"* or *"Post office mein khata kholna hai"*, RAG retrieves the exact matching form schema, required documents, and offline counter steps.
3. **Zero-Hallucination Offline Guidance:**
   - Generates accurate checklists (exact photo count, self-attestation rules, counter numbers, timings) directly from retrieved official documents.

### Where RAG Alone is NOT Enough
1. **Extracting Personal Entities (`"my name is bob"` → `"Bob"`):**
   - That is **Slot/Entity Extraction (NLU)**, not document retrieval. However, RAG *helps* extraction by injecting field-specific rules and few-shot examples into the LLM prompt.
2. **Voice Clarity (Robotic TTS / Accent STT):**
   - RAG improves *what* the assistant knows, not *how* the voice sounds. Voice clarity comes from choosing **Natural/Google TTS voices** or dedicated Indian-language speech models (e.g., AI4Bharat / Bhashini / Whisper).

---

## 2. Target RAG Architecture

```mermaid
flowchart LR
    U["User Speech (13 Indian Languages)"] --> STT["Speech-to-Text (Web Speech / Whisper)"]
    STT --> Router{"Intent Router"}
    Router -->|"Form Answer"| Extractor["Slot Extractor (NLU / LLM)"]
    Router -->|"Citizen Question"| Retriever["RAG Retriever (BM25 / Embeddings)"]
    KB[("Civic Knowledge Base\n(India Post, Bank, KYC PDFs)")] --> Retriever
    Retriever -->|"Top-K Verified Chunks"| Generator["Grounded Answer Generator\n(Local Template / Ollama / Gemini)"]
    Extractor --> FormState["Live Form State"]
    Generator --> TTS["Text-to-Speech (Spoken Reply)"]
    FormState --> Outputs["Online Portal + Offline Printable PDF"]
```

---

## 3. Two-Tier Implementation Strategy (Hackathon Safe)

Because the hackathon requires the repo to **start without any secret keys**, RAG should be implemented in two layers:

| Layer | Mode | Secret Keys? | How It Works |
| :--- | :--- | :--- | :--- |
| **Tier 1 (Default)** | **Client-Side Hybrid RAG** | **0 keys** | Curated JSON/Markdown civic chunks + BM25/TF-IDF keyword + synonym scoring in the browser. Answers citizen FAQs directly from retrieved chunks. |
| **Tier 2 (Optional AI)** | **Local LLM (Ollama) or Free-Tier API** | **0 keys (Ollama)** / Optional user key | Sends the Top-K retrieved chunks + user transcript to an LLM to generate natural multilingual answers and clean slot extraction. |

---

## 4. Step-by-Step Implementation Plan (`plan.md`)

### Step 1: Curate & Chunk Civic Knowledge Documents
- **Sources:** Official India Post Savings Account (POSA) guidelines, RBI/PMJDY KYC norms, Aadhaar/PAN/Form-60 rules, and local Post Office counter procedures.
- **Chunking Strategy:**
  - Split documents into small, self-contained **topic chunks** (100–200 words each) with metadata:
    - `id`, `scheme` (`posa`, `pmjdy`), `topic` (`deposit`, `kyc`, `nominee`, `timings`), `keywords` (multilingual synonyms in Hindi, English, Hinglish, and regional scripts), `content` (verified facts).

### Step 2: Build the Retriever (`src/services/ragRetriever.ts`)
- **Zero-Key Lexical + Synonym Retriever (BM25 / TF-IDF):**
  - Tokenize the user's spoken query (normalize Unicode Indic digits and lowercase).
  - Score each chunk using term frequency + multilingual keyword weights.
  - Return the **Top 2–3 chunks** above a confidence threshold.
- *(Future/Optional Semantic Upgrade)*: Use `@huggingface/transformers` (`all-MiniLM-L6-v2` or `multilingual-e5-small`) in-browser to compute vector cosine similarity with zero API keys.

### Step 3: Intent Classification (Answer vs. Question)
- Before filling a form field, classify the user's utterance:
  - **Question / Doubt** (contains question words like *what, how much, which, kitna, kya, kahan, kab*, or `?`) → Route to **RAG Pipeline**.
  - **Form Value** (e.g., `"my name is bob"`, `"9876543210"`) → Route to **Slot Extraction Pipeline** and ask for Yes/No confirmation.

### Step 4: Grounded Generation (`src/services/ragGenerator.ts`)
- **Zero-Key Mode:** Return the localized verified snippet from the top retrieved chunk and speak it aloud via TTS, then re-prompt the current form question.
- **AI Mode (Ollama / Optional LLM):** Build a strict grounded prompt:
  ```text
  You are a helpful Indian civic assistant. Answer the user's question in {language}
  using ONLY the verified context below. Keep it under 2 short sentences for voice readback.
  If the answer is not in the context, say you don't know and advise visiting the nearest Post Office.
  Context: {top_k_chunks}
  User Question: {transcript}
  ```

### Step 5: Voice UX Integration
- Speak the RAG answer clearly at `rate = 0.9`.
- Display a clean **"Verified Rule" card** in the UI showing the retrieved source title (e.g., *Source: India Post POSA Minimum Deposit Rule*) so judges and users can trust the answer.
- Automatically return to the active form step so the user never loses their place.

### Step 6: Evaluation Checklist for Demo
- Test 5 citizen questions in Hindi & English (e.g., *"kitna paisa chahiye?"*, *"kya documents lagte hain?"*, *"post office timing kya hai?"*).
- Test 5 conversational slot inputs (e.g., `"my name is bob"` → `"Bob"`, `"mera mobile 9876543210 hai"` → `"9876543210"`).
- Verify startup with **zero `.env` / secret keys**.

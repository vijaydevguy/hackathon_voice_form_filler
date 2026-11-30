# VaaniForm India — Voice-First Civic Form Assistant

**Theme:** Public Infrastructure & Civic Services  
**Zero Secret Keys:** Runs 100% locally in the browser with no API keys or `.env` secrets required.

## What It Does
VaaniForm India helps low-literacy and non-typing citizens fill government and civic forms (demonstrated end-to-end with **India Post Savings Account Opening**) simply by **speaking in their own language**.

- **13 Indian Languages Supported:** Hindi, English (India), Bengali, Telugu, Marathi, Tamil, Gujarati, Kannada, Malayalam, Punjabi, Odia, Urdu, and Assamese.
- **Voice-First Guided Q&A:** Speaks each question aloud, listens via the browser's Web Speech API, normalizes Indian script numerals & spoken numbers, and asks for voice confirmation (*"Haan / Yes"* vs *"Nahi / No"*).
- **Dual Delivery (Online + Offline):**
  1. **Online Application Mode:** Auto-fills an interactive e-Civic portal form live and generates a digital Reference ID on submission.
  2. **Offline Application Mode:** Generates a crisp, print-ready **PDF Application Form** (supporting all Indian Unicode scripts) + a **voice-guided checklist** of documents to carry and which Post Office counter to visit.

## Quick Start (No Secret Keys Required)

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal in **Google Chrome** or **Microsoft Edge** (for full Web Speech API microphone support).

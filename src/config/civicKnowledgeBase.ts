export interface CivicKnowledgeDoc {
  id: string;
  title: string;
  keywords: string[];
  contentEn: string;
  contentHi: string;
}

export const CIVIC_KNOWLEDGE_BASE: CivicKnowledgeDoc[] = [
  {
    id: 'posa-deposit',
    title: 'Minimum Opening Deposit',
    keywords: ['deposit', 'money', 'rupees', 'amount', 'minimum', 'cash', 'paisa', 'kitna', 'rupaye', 'जमा', 'रुपये', 'कितना'],
    contentEn: 'Minimum initial deposit for an India Post Savings Account is 500 rupees.',
    contentHi: 'पोस्ट ऑफिस बचत खाता खोलने के लिए कम से कम 500 रुपये जमा करने होते हैं।',
  },
  {
    id: 'posa-documents',
    title: 'Required KYC Documents',
    keywords: ['document', 'documents', 'aadhaar', 'photo', 'kyc', 'id', 'carry', 'kagaz', 'कागज', 'दस्तावेज', 'आधार', 'फोटो'],
    contentEn: 'You need your Aadhaar card original plus 1 self-attested photocopy and 2 recent passport-size colour photos.',
    contentHi: 'आपको मूल आधार कार्ड, उसकी 1 फोटोकॉपी और 2 हाल की पासपोर्ट साइज फोटो की जरूरत होगी।',
  },
  {
    id: 'posa-timings',
    title: 'Post Office Counter & Timings',
    keywords: ['where', 'office', 'counter', 'time', 'timing', 'when', 'submit', 'kahan', 'kab', 'कहां', 'कब', 'काउंटर'],
    contentEn: 'Submit the printed form at your nearest Post Office Counter 1 between 10 AM and 2 PM, Monday to Saturday.',
    contentHi: 'प्रिंट किया हुआ फॉर्म सोमवार से शनिवार, सुबह 10 से दोपहर 2 बजे के बीच नजदीकी पोस्ट ऑफिस काउंटर 1 पर जमा करें।',
  },
  {
    id: 'posa-nominee',
    title: 'Nominee Rules',
    keywords: ['nominee', 'relation', 'family', 'wife', 'husband', 'son', 'daughter', 'varis', 'नॉमिनी', 'वारिस'],
    contentEn: 'A nominee is a family member (like spouse, parent, or child) who receives the account balance in an emergency.',
    contentHi: 'नॉमिनी परिवार का सदस्य होता है (जैसे पति, पत्नी, माता-पिता या बच्चे) जिसे जरूरत पड़ने पर खाते का पैसा मिलता है।',
  },
  {
    id: 'posa-aadhaar-mobile',
    title: 'Mobile & Aadhaar Verification',
    keywords: ['mobile', 'phone', 'otp', 'sms', '10', '12', 'number', 'नंबर', 'मोबाइल'],
    contentEn: 'Provide an active 10-digit mobile number for SMS alerts and your 12-digit Aadhaar number for KYC.',
    contentHi: 'एसएमएस अलर्ट के लिए अपना चालू 10 अंकों का मोबाइल नंबर और केवाईसी के लिए 12 अंकों का आधार नंबर दें।',
  },
];

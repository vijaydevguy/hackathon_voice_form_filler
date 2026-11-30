export type FieldKind = 'text' | 'phone' | 'pincode' | 'aadhaar' | 'amount' | 'date';

export type FieldIconName =
  | 'user'
  | 'users'
  | 'calendar'
  | 'phone'
  | 'home'
  | 'mapPin'
  | 'id'
  | 'heart'
  | 'rupee';

export type FormFieldId =
  | 'fullName'
  | 'guardianName'
  | 'dob'
  | 'mobile'
  | 'address'
  | 'pincode'
  | 'aadhaar'
  | 'nomineeName'
  | 'initialDeposit';

export interface FormFieldDef {
  id: FormFieldId;
  kind: FieldKind;
  icon: FieldIconName;
  officialLabel: string;
  example: string;
}

export type FormValues = Record<FormFieldId, string>;

export interface LanguageMeta {
  code: string;      // BCP-47 locale for Web Speech API (e.g. 'hi-IN')
  shortCode: string; // i18next language key (e.g. 'hi')
  name: string;      // English display name
  nativeName: string;
}

export type AppStage = 'welcome' | 'filling' | 'complete';
export type DeliveryTab = 'online' | 'offline';
export type ConfirmationDecision = 'yes' | 'no' | null;

export interface PortalSubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  applicantName: string;
  mobile: string;
  initialDeposit: string;
}

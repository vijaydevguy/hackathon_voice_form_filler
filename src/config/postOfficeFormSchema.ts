import type { FormFieldDef, FormValues } from '../types';

export const POST_OFFICE_FORM_FIELDS: FormFieldDef[] = [
  {
    id: 'fullName',
    kind: 'text',
    icon: 'user',
    officialLabel: '1. Applicant Full Name (आवेदक का पूरा नाम)',
    example: 'Ramesh Kumar / रमेश कुमार',
  },
  {
    id: 'guardianName',
    kind: 'text',
    icon: 'users',
    officialLabel: '2. Father / Spouse Name (पिता / पति / पत्नी का नाम)',
    example: 'Suresh Kumar / सुरेश कुमार',
  },
  {
    id: 'dob',
    kind: 'date',
    icon: 'calendar',
    officialLabel: '3. Date of Birth (जन्म तिथि)',
    example: '15 August 1985 / 15-08-1985',
  },
  {
    id: 'mobile',
    kind: 'phone',
    icon: 'phone',
    officialLabel: '4. Mobile Number (मोबाइल नंबर)',
    example: '9876543210',
  },
  {
    id: 'address',
    kind: 'text',
    icon: 'home',
    officialLabel: '5. Village / Street & District (गांव / पता व जिला)',
    example: 'Gram Rampur, District Bilaspur',
  },
  {
    id: 'pincode',
    kind: 'pincode',
    icon: 'mapPin',
    officialLabel: '6. Area PIN Code (पिन कोड)',
    example: '495001',
  },
  {
    id: 'aadhaar',
    kind: 'aadhaar',
    icon: 'id',
    officialLabel: '7. Aadhaar / ID Number (आधार / पहचान संख्या)',
    example: '1234 5678 9012',
  },
  {
    id: 'nomineeName',
    kind: 'text',
    icon: 'heart',
    officialLabel: '8. Nominee Name & Relation (नामित व्यक्ति का नाम व संबंध)',
    example: 'Sunita Devi (Wife)',
  },
  {
    id: 'initialDeposit',
    kind: 'amount',
    icon: 'rupee',
    officialLabel: '9. Initial Deposit Amount in ₹ (प्रारंभिक जमा राशि)',
    example: '500',
  },
];

export const EMPTY_FORM_VALUES: FormValues = {
  fullName: '',
  guardianName: '',
  dob: '',
  mobile: '',
  address: '',
  pincode: '',
  aadhaar: '',
  nomineeName: '',
  initialDeposit: '',
};

import type { FormValues, PortalSubmissionReceipt } from '../types';

export const portalService = {
  /**
   * Simulates an e-Civic Portal submission with zero backend secrets.
   */
  submitPostOfficeApplication(values: FormValues): PortalSubmissionReceipt {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return {
      referenceId: `DOP-SB-2026-${randomNum}`,
      submittedAt: new Date().toISOString(),
      applicantName: values.fullName || '—',
      mobile: values.mobile || '—',
      initialDeposit: values.initialDeposit || '500',
    };
  },
};

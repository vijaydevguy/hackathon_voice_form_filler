import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const pdfService = {
  /**
   * Captures a rendered HTML form element (preserving all Indian Unicode scripts)
   * and downloads it as an A4 PDF.
   */
  async downloadElementAsPdf(element: HTMLElement, applicantName: string): Promise<void> {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 8;
    const usableWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height * usableWidth) / canvas.width;
    const finalHeight = Math.min(imgHeight, pageHeight - margin * 2);

    pdf.addImage(imgData, 'PNG', margin, margin, usableWidth, finalHeight);

    const safeName = (applicantName || 'applicant')
      .replace(/[^a-zA-Z0-9\u0900-\u0D7F]+/g, '_')
      .slice(0, 30);

    pdf.save(`IndiaPost_Savings_Form_${safeName}.pdf`);
  },
};

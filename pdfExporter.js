/**
 * Dynamically loads html2canvas + jsPDF only when the guest clicks Download PDF,
 * keeping initial mobile bundle size ultra-fast over WhatsApp connections.
 */
export async function downloadInvitationPdf(
  elementId = 'pdf-invitation-sheet',
  filename = 'Raj-Vaidhahi-Wedding-Invitation.pdf'
) {
  const target = document.getElementById(elementId);
  if (!target) {
    throw new Error('Invitation PDF template not found.');
  }

  const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
    import('jspdf'),
    import('html2canvas'),
  ]);

  const prevDisplay = target.style.display;
  target.style.display = 'block';

  try {
    const canvas = await html2canvas(target, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#FCF9F2',
      logging: false,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.94);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 2) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
  } finally {
    target.style.display = prevDisplay;
  }
}

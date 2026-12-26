// Zone pages: destination details plus real PDF and Word-compatible DOC downloads.
const modal = document.getElementById('detailModal');
let currentBeach = null;

document.querySelectorAll('[data-beach]').forEach((button) => {
  button.addEventListener('click', () => {
    const [name, place, description] = button.dataset.beach.split('|');
    currentBeach = { name, place, description };
    document.getElementById('modalTitle').textContent = name;
    document.getElementById('modalPlace').textContent = place;
    document.getElementById('modalDescription').textContent = description;
    modal.hidden = false;
  });
});
function closeModal() { modal.hidden = true; }
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = filename; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function beachText() {
  if (!currentBeach) return '';
  return `${currentBeach.name}\n${currentBeach.place}\n\n${currentBeach.description}\n\nTravel thoughtfully. Leave only footprints.\nBeautyOfBeaches`;
}
function downloadDoc() {
  const b = currentBeach;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${b.name}</title></head><body><h1>${b.name}</h1><h3>${b.place}</h3><p>${b.description}</p><hr><p>BeautyOfBeaches — Travel thoughtfully. Leave only footprints.</p></body></html>`;
  saveBlob(new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' }), `${b.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-beach-details.doc`);
}
function downloadPdf() {
  const b = currentBeach;
  if (window.jspdf?.jsPDF) {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(22); pdf.text('BeautyOfBeaches', 18, 22);
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(11); pdf.text('BEACH DESTINATION GUIDE', 18, 31);
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(18); pdf.text(b.name, 18, 49);
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(12); pdf.text(`Location: ${b.place}`, 18, 61);
    const lines = pdf.splitTextToSize(b.description, 174); pdf.text(lines, 18, 76);
    pdf.setFontSize(10); pdf.text('Travel thoughtfully. Leave only footprints.', 18, 275);
    pdf.save(`${b.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-beach-details.pdf`);
  } else {
    const printable = window.open('', '_blank');
    if (!printable) { alert('Please allow pop-ups to print or save this beach guide as PDF.'); return; }
    printable.document.write(`<title>${b.name} — BeautyOfBeaches</title><h1>${b.name}</h1><h3>${b.place}</h3><p>${b.description}</p><p>BeautyOfBeaches — Travel thoughtfully.</p>`);
    printable.document.close(); printable.focus(); printable.print();
  }
}
document.getElementById('downloadDetails').addEventListener('click', () => {
  if (!currentBeach) { alert('Please open a beach destination first.'); return; }
  downloadPdf();
});
document.getElementById('downloadDoc').addEventListener('click', () => {
  if (!currentBeach) { alert('Please open a beach destination first.'); return; }
  downloadDoc();
});

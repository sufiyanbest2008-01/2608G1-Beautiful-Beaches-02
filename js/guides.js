// guides.js — travel-guides.html only
// Remembers the packing checklist and the beach pledge in this browser (localStorage).

const gq = (selector, root = document) => root.querySelector(selector);
const gqa = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadSaved(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch (error) { return []; }
}
function saveList(key, list) {
  try { localStorage.setItem(key, JSON.stringify(list)); } catch (error) { /* storage blocked — still works for this visit */ }
}

/* ---------- Packing checklist ---------- */
const packBoxes = gqa('#packGroups input[type="checkbox"]');
const packBar = gq('#packBar');
const packText = gq('#packText');
const packPercent = gq('#packPercent');

const savedPack = loadSaved('bob-packing');
packBoxes.forEach((box) => { box.checked = savedPack.includes(box.value); });

function updatePack() {
  const done = packBoxes.filter((box) => box.checked);
  const percent = Math.round((done.length / packBoxes.length) * 100);
  packBar.style.width = `${percent}%`;
  packText.textContent = `${done.length} of ${packBoxes.length} packed`;
  packPercent.textContent = `${percent}%`;
  saveList('bob-packing', done.map((box) => box.value));
}

packBoxes.forEach((box) => box.addEventListener('change', updatePack));
gq('#packReset').addEventListener('click', () => {
  packBoxes.forEach((box) => { box.checked = false; });
  updatePack();
});

gq('#packPrint').addEventListener('click', () => {
  const lines = ['BeautyOfBeaches — beach packing list', ''];
  gqa('.pack-group').forEach((group) => {
    lines.push(gq('h3', group).textContent.trim().toUpperCase());
    gqa('input', group).forEach((box) => lines.push(`${box.checked ? '[x]' : '[ ]'} ${box.value}`));
    lines.push('');
  });
  const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'beach-packing-list.txt';
  link.click();
  URL.revokeObjectURL(url);
});

updatePack();

/* ---------- Beach-smart pledge ---------- */
const pledgeBoxes = gqa('#pledgeList input[type="checkbox"]');
const pledgeBadge = gq('#pledgeBadge');
const pledgeStatus = gq('#pledgeStatus');

const savedPledge = loadSaved('bob-pledge');
pledgeBoxes.forEach((box) => { box.checked = savedPledge.includes(box.value); });

function updatePledge() {
  const done = pledgeBoxes.filter((box) => box.checked);
  const complete = done.length === pledgeBoxes.length;
  pledgeBadge.classList.toggle('earned', complete);
  pledgeStatus.textContent = complete
    ? 'Pledge complete — thank you for looking after our shores!'
    : `${done.length} of ${pledgeBoxes.length} promises made — tick them all to earn your badge.`;
  saveList('bob-pledge', done.map((box) => box.value));
}

pledgeBoxes.forEach((box) => box.addEventListener('change', updatePledge));
updatePledge();

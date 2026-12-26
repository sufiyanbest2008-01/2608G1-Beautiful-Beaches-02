// gallery.js — gallery page only
// Category filter, and a lightbox with previous / next (arrow keys work too).

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const figures = [...document.querySelectorAll('.gallery-grid figure')];
const filterChips = [...document.querySelectorAll('#galleryFilters .chip')];
const galleryCount = document.getElementById('galleryCount');

let currentIndex = 0;

/* ---------- Filters ---------- */
function applyFilter(category) {
  let shown = 0;
  figures.forEach((figure) => {
    const match = category === 'all' || figure.dataset.cat === category;
    figure.hidden = !match;
    if (match) shown += 1;
  });
  galleryCount.textContent = `${shown} PHOTOS · TAP TO ENLARGE`;
}

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    filterChips.forEach((other) => other.setAttribute('aria-pressed', String(other === chip)));
    applyFilter(chip.dataset.cat);
  });
});

/* ---------- Lightbox ---------- */
const visibleFigures = () => figures.filter((figure) => !figure.hidden);

function showPhoto(figure) {
  const photo = figure.querySelector('img');
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.alt;
  lightboxCaption.textContent = figure.querySelector('figcaption').textContent;
  currentIndex = visibleFigures().indexOf(figure);
  lightbox.hidden = false;
}

function step(direction) {
  const list = visibleFigures();
  if (!list.length) return;
  showPhoto(list[(currentIndex + direction + list.length) % list.length]);
}

function closeLightbox() {
  lightbox.hidden = true;
}

figures.forEach((figure) => {
  figure.tabIndex = 0;
  figure.setAttribute('role', 'button');
  figure.addEventListener('click', () => showPhoto(figure));
  figure.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showPhoto(figure); }
  });
});

document.getElementById('lightboxPrev').addEventListener('click', (event) => { event.stopPropagation(); step(-1); });
document.getElementById('lightboxNext').addEventListener('click', (event) => { event.stopPropagation(); step(1); });
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);

// clicking the dark area (but not the photo or arrows) closes it
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});

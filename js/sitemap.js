// sitemap.js — sitemap.html only
// Type to filter the list of pages.

const mapSearch = document.getElementById('mapSearch');
const mapItems = [...document.querySelectorAll('.map-group li')];
const mapGroups = [...document.querySelectorAll('.map-group')];
const mapEmpty = document.getElementById('mapEmpty');

mapSearch.addEventListener('input', () => {
  const term = mapSearch.value.trim().toLowerCase();

  mapItems.forEach((item) => {
    item.hidden = term !== '' && !item.textContent.toLowerCase().includes(term);
  });
  mapGroups.forEach((group) => {
    group.hidden = [...group.querySelectorAll('li')].every((item) => item.hidden);
  });
  mapEmpty.hidden = mapGroups.some((group) => !group.hidden);
});

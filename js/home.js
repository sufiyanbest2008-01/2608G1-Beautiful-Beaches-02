// home.js — homepage only
// Animated counters, beach matchmaker, best-time planner, beach of the day,
// "did you know" facts and the newsletter form.

const hq = (selector, root = document) => root.querySelector(selector);
const hqa = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ---------- Animated stat counters ---------- */
function runCounter(el) {
  const target = Number(el.dataset.count);
  if (reduceMotion) { el.textContent = target; return; }

  const start = performance.now();
  const duration = 1200;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counters = hqa('[data-count]');
if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => counterObserver.observe(el));
} else {
  counters.forEach((el) => { el.textContent = el.dataset.count; });
}


/* ---------- Beach matchmaker ---------- */
const matchChips = hqa('#moodChips .chip');
const matchCards = hqa('.match-card');
const matchCount = hq('#matchCount');
const matchEmpty = hq('#matchEmpty');

function filterBeaches(mood) {
  let shown = 0;
  matchCards.forEach((card) => {
    const isMatch = mood === 'all' || card.dataset.tags.split(' ').includes(mood);
    card.hidden = !isMatch;
    if (isMatch) shown += 1;
  });
  matchCount.textContent = `${shown} ${shown === 1 ? 'BEACH' : 'BEACHES'}`;
  matchEmpty.hidden = shown !== 0;
}

matchChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    matchChips.forEach((other) => other.setAttribute('aria-pressed', String(other === chip)));
    filterBeaches(chip.dataset.mood);
  });
});


/* ---------- Best time to visit ----------
   A general seasonal guide: peak / good / quiet for each zone, by month. */
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 2 = peak, 1 = good, 0 = quiet — one value per month
const seasons = {
  north: { label: 'North', places: 'Iceland · Scotland · Norway', accent: '#2b7bb5',
           score: [0, 0, 0, 0, 1, 2, 2, 2, 1, 0, 0, 0],
           notes: { 2: 'Long daylight and the mildest weather — the best window for coastal walks.',
                    1: 'Shoulder season: fewer visitors, changeable weather. Pack layers.',
                    0: 'Cold, short days and stormy seas. Beautiful for dramatic scenery, not for swimming.' } },
  south: { label: 'South', places: 'Australia · South Africa · New Zealand', accent: '#d98a1f',
           score: [2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 1, 2],
           notes: { 2: 'Southern-hemisphere summer: warm, sunny and ideal for beach days.',
                    1: 'Pleasant weather with thinner crowds at the start or end of summer.',
                    0: 'Cooler, wetter months. Quiet shores, but fewer swimming days.' } },
  east: { label: 'East', places: 'Thailand · Philippines · Japan', accent: '#168b84',
          score: [2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 1, 2],
          notes: { 2: 'Drier, sunnier season for much of South-East Asia — great for islands and reefs.',
                   1: 'Mixed conditions as the seasons change. Check local forecasts.',
                   0: 'Monsoon and typhoon season in many areas. Boats and flights can be disrupted.' } },
  west: { label: 'West', places: 'California · Italy · Portugal', accent: '#d9604a',
          score: [0, 0, 0, 1, 1, 2, 2, 2, 2, 1, 0, 0],
          notes: { 2: 'Warm, settled summer weather. Book coastal stays early.',
                   1: 'Mild days and softer light with fewer crowds.',
                   0: 'Cooler and wetter. Some coastal roads, ferries and seasonal venues may be limited.' } },
};

const badgeText = { 2: 'PEAK SEASON', 1: 'GOOD TIME', 0: 'QUIET SEASON' };
const badgeClass = { 2: 'peak', 1: 'good', 0: 'quiet' };

const monthTabs = hq('#monthTabs');
const plannerPanel = hq('#plannerPanel');
const plannerMonthLabel = hq('#plannerMonthLabel');

function renderMonth(index) {
  plannerMonthLabel.textContent = new Date(2025, index, 1).toLocaleString('en', { month: 'long' });

  plannerPanel.innerHTML = Object.entries(seasons).map(([key, zone]) => {
    const score = zone.score[index];
    return `
      <article class="season-card" style="--accent:${zone.accent}">
        <h3>${zone.label}</h3>
        <small>${zone.places.toUpperCase()}</small>
        <span class="season-badge ${badgeClass[score]}">${badgeText[score]}</span>
        <p>${zone.notes[score]}</p>
      </article>`;
  }).join('');

  hqa('.chip', monthTabs).forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
}

months.forEach((name, index) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'chip';
  tab.textContent = name;
  tab.setAttribute('aria-pressed', 'false');
  tab.addEventListener('click', () => renderMonth(index));
  monthTabs.appendChild(tab);
});

renderMonth(new Date().getMonth());


/* ---------- Beach of the day (changes every day) ---------- */
const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
const todaysCard = matchCards[dayOfYear % matchCards.length];

if (todaysCard) {
  const botd = hq('#beachOfDay');
  botd.style.backgroundImage = `url("${hq('img', todaysCard).src}")`;
  hq('#botdName').textContent = hq('h3', todaysCard).textContent;
  hq('#botdPlace').textContent = hq('.match-body > span', todaysCard).textContent;
  hq('#botdText').textContent = hq('.match-body p', todaysCard).textContent;
  hq('#botdLink').href = hq('.match-body a', todaysCard).href;
}


/* ---------- Did you know? ---------- */
const facts = [
  'The ocean covers about 71% of Earth\u2019s surface, and every shoreline is a doorway to it.',
  'Black-sand beaches such as Reynisfjara in Iceland get their colour from crushed volcanic basalt.',
  'Much of the fine white sand on tropical beaches is partly made by parrotfish, which grind up coral as they feed.',
  'Coral reefs cover well under 1% of the ocean floor, yet they support around a quarter of all marine species.',
  'Tides are driven mainly by the Moon\u2019s gravity, so a beach can look completely different within a few hours.',
  'Sand dunes behind a beach act as a natural sea wall and a home for coastal plants. Stay on the marked paths.',
];

let factIndex = 0;
const factText = hq('#factText');
const factCounter = hq('#factCounter');

function showFact(step) {
  factIndex = (factIndex + step + facts.length) % facts.length;
  factText.textContent = facts[factIndex];
  factCounter.textContent = `${factIndex + 1} / ${facts.length}`;
}

hq('#factPrev').addEventListener('click', () => showFact(-1));
hq('#factNext').addEventListener('click', () => showFact(1));
showFact(dayOfYear % facts.length);


/* ---------- Newsletter ----------
   No backend, so (like the contact form) this opens the visitor's email app. */
hq('#newsletterForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = new FormData(event.currentTarget).get('email');
  const subject = encodeURIComponent('BeautyOfBeaches — keep me posted');
  const body = encodeURIComponent(`Please add this address to the BeautyOfBeaches travel updates list:\n\n${email}`);
  hq('#newsletterStatus').textContent = 'Opening your email app to confirm your request…';
  window.location.href = `mailto:sufiyan.best2008@gmail.com?subject=${subject}&body=${body}`;
});

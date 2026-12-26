// main.js — loaded on every page
// Mobile menu, footer year, visitor counter, ticker, chat assistant, scroll reveal.

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];


/* ---------- Mobile menu ---------- */
const nav = $('#mainNav');
const menuToggle = $('#menuToggle');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}


/* ---------- Footer year ---------- */
$('#year').textContent = new Date().getFullYear();


/* ---------- Visitor counter ----------
   Only counts visits from this browser (localStorage); it is not a real analytics number. */
try {
  const storageKey = 'bob-visits';
  const visits = Number(localStorage.getItem(storageKey) || '1283') + 1;
  localStorage.setItem(storageKey, String(visits));
  $('#visitorCount').textContent = visits.toLocaleString();
  $('#visitorCount').setAttribute('title', 'Demo counter: visits from this browser only; not a global visitor total.');
} catch (error) {
  $('#visitorCount').textContent = '—';
  $('#visitorCount').setAttribute('title', 'Visitor count unavailable in this browser.');
}


/* ---------- Bottom ticker: date, time and (if allowed) location ---------- */
const ticker = $('#tickerText');
let locationText = 'Location permission not yet granted';

function updateTicker() {
  const now = new Date();
  const date = now.toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  const time = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  ticker.textContent = `TODAY ${date} · LOCAL TIME ${time} · ${locationText} · BEAUTY OF BEACHES · DISCOVER · EXPLORE · PROTECT OUR OCEANS · `;
}

updateTicker();
setInterval(updateTicker, 1000);

if ('geolocation' in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      locationText = `Coordinates ${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
      updateTicker();
      // Convert coordinates to a readable place name using OpenStreetMap's public reverse-geocoding endpoint.
      fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`)
        .then((response) => { if (!response.ok) throw new Error('Geocoding unavailable'); return response.json(); })
        .then((data) => {
          const a = data.address || {};
          const city = a.city || a.town || a.village || a.county || a.state;
          locationText = [city, a.country].filter(Boolean).join(', ') || locationText;
          updateTicker();
        })
        .catch(() => { locationText = `Coordinates ${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`; updateTicker(); });
    },
    () => { locationText = 'Location permission not granted'; },
    { timeout: 7000 }
  );
}


/* ---------- Chat assistant ----------
   A tiny keyword-based bot — no server or API key needed. */
const chatFab = $('#chatFab');
const chatWidget = $('#chatWidget');
const chatBody = $('#chatBody');
const chatInput = $('#chatMessage');

function toggleChat(open) {
  chatWidget.hidden = !open;
  chatFab.setAttribute('aria-expanded', String(open));
  if (open) chatInput.focus();
}

chatFab.addEventListener('click', () => toggleChat(chatWidget.hidden));
$('#chatClose').addEventListener('click', () => toggleChat(false));

function addBubble(text, who) {
  const bubble = document.createElement('div');
  bubble.className = who === 'user' ? 'user-bubble' : 'bot-bubble';
  bubble.textContent = text;
  chatBody.appendChild(bubble);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Each rule: if the message matches the pattern, send back the reply.
const chatReplies = [
  { pattern: /north|south|east|west|zone|region/,
    reply: 'Explore our four coastal zones from the menu: North, South, East and West. Each zone page has destination cards with highlights and downloadable details.' },
  { pattern: /travel|tip|safe|safety|visit/,
    reply: 'A few beach-smart tips: check local weather and tide notices, swim only where it is safe, use reef-safe sun protection, respect wildlife, take your rubbish with you and support local businesses.' },
  { pattern: /feedback|query|contact|email|phone/,
    reply: 'Head to the Contact page to send feedback or a question. The form opens your email app with your message ready to send.' },
  { pattern: /gallery|photo|image/,
    reply: 'The Gallery page has a collection of beach photographs — tap any photo to see it larger.' },
  { pattern: /pdf|download|document|doc/,
    reply: 'Open a beach destination, select View details, then choose Download PDF or Download DOC to save its guide.' },
  { pattern: /hello|hi\b|hey/,
    reply: 'Hello! 🌊 What kind of coastline are you dreaming about — tropical islands, rugged northern shores or sunset beaches?' },
  { pattern: /about|website|beautyofbeaches/,
    reply: 'BeautyOfBeaches is a beach discovery guide. We organize famous beaches into four global zones and encourage responsible coastal tourism.' },
];

const fallbackReply = 'I can help with beach zones, destination highlights, travel tips, the photo gallery, downloads or feedback. Try asking "Show me beach zones" or "Travel tips".';

function findReply(message) {
  const text = message.toLowerCase();
  const match = chatReplies.find((rule) => rule.pattern.test(text));
  return match ? match.reply : fallbackReply;
}

function sendMessage(message) {
  const text = message.trim();
  if (!text) return;
  addBubble(text, 'user');
  setTimeout(() => addBubble(findReply(text), 'bot'), 250);
}

$('#chatForm').addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(chatInput.value);
  chatInput.value = '';
});

$$('.quick-questions button').forEach((button) => {
  button.addEventListener('click', () => sendMessage(button.textContent));
});


/* ---------- Scroll reveal ---------- */
const revealItems = $$('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}


/* ---------- Scroll to top ---------- */
const scrollTopButton = document.createElement('button');
scrollTopButton.type = 'button';
scrollTopButton.className = 'scroll-top-btn';
scrollTopButton.setAttribute('aria-label', 'Scroll to top');
scrollTopButton.setAttribute('title', 'Scroll to top');
scrollTopButton.textContent = '\u2191';
document.body.appendChild(scrollTopButton);

function updateScrollTopButton() {
  scrollTopButton.classList.toggle('is-visible', window.scrollY > 300);
}

window.addEventListener('scroll', updateScrollTopButton, { passive: true });
scrollTopButton.addEventListener('click', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});
updateScrollTopButton();


/* ---------- Navigation fade transition ---------- */
document.documentElement.classList.add('page-ready');
document.querySelectorAll('a[href]').forEach((link) => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;
  const destination = new URL(href, window.location.href);
  if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.body.classList.add('page-leaving');
    window.setTimeout(() => { window.location.href = destination.href; }, 140);
  });
});

// if the visitor comes back with the browser's back button, undo the fade
window.addEventListener('pageshow', () => document.body.classList.remove('page-leaving'));

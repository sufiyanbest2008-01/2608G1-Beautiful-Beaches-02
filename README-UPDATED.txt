BeautyOfBeaches - Updated Project
=================================

WHAT WAS IMPROVED
1. Added PDF download for the selected beach (jsPDF CDN; browser print-to-PDF fallback if the CDN is unavailable).
2. Added Word-compatible DOC download for the selected beach.
3. Added a transport promotion section on the home page with flight, bus and regional transport links.
4. Improved the bottom ticker: date/time refresh every second; when the visitor grants location permission, the site attempts to show a readable city/country using OpenStreetMap Nominatim reverse geocoding. If unavailable, it shows coordinates or a permission status.
5. Clarified the visitor counter tooltip: it is a local browser demo counter, not a global visitor count.
6. Added Sitemap links to the footer and a stable sitemap anchor on the About page.
7. Improved feedback handling: stores a local draft where browser storage is available and prepares an email via the visitor's email application.
8. Added a subtle page navigation fade transition and retained existing responsive design, chatbot and scroll-to-top control.

ADDED IN THIS VERSION (logo, footer and new sections)
9. New logo (images/logo-mark.svg, logo.svg, favicon + app icons) shown in the header of every page.
10. New footer on every page: Explore (About Us, Gallery, Travel Guides, Site Map) and Zones (East, North, West, South, Contact Us).
    Chat button is bottom-left, scroll-to-top button bottom-right.
11. New pages: travel-guides.html (packing checklist, beach flags, zone cheat-sheet, pledge, FAQ) and sitemap.html (searchable).
    The About page keeps its #site-map section.
12. Home: beach mood picker, best-time-to-visit planner, beach of the day, ocean facts, why-us, gallery preview, FAQ, email sign-up.
    The "Getting to the shore" transport section now sits after the planner.
13. Zone pages: at-a-glance facts, planning tips and other-zone links. Gallery: filters, captions and a photo viewer with arrows.
    About and Contact: principles, process, FAQs and call-to-action bands.

IMPORTANT LIMITATIONS / BEFORE PUBLICATION
- This project still uses separate HTML pages. The fade transition improves navigation but does NOT turn it into a true Single-Page Application. A true SPA requires client-side routing and shared content loading or a framework/router.
- A genuine website-wide visitor counter requires a backend/database or analytics service. The included counter is intentionally labelled as a local demo counter.
- Feedback is not submitted to a server. It is saved locally as a draft and handed off to the visitor's email application. To collect feedback centrally, connect a backend or trusted form service.
- Geolocation requires visitor permission and generally HTTPS (localhost is also allowed). City lookup requires internet access to OpenStreetMap's public Nominatim service.
- PDF generation uses the jsPDF CDN. If the CDN cannot load, the browser print dialog is opened so the visitor can choose Save as PDF.
- Replace the demo project email, phone and address in contact.html with your approved organization contact details before publishing.

HOW TO RUN
Extract the ZIP and open beauty-of-beaches/index.html in a browser. For best results, run it from a local development server (for example VS Code Live Server) so browser security and geolocation behave consistently.

// Broken Mug Studio – shared analytics
// Used by the studio page (/) and the founder portfolio (/HosniAmmar/).
//
// - Google Analytics 4 is loaded directly (gtag.js), so page views and the
//   custom events below reach GA4 with no Tag Manager setup needed.
//   Do NOT also add a GA4 "Google tag" inside Tag Manager, or every visit
//   would be counted twice.
// - Google Tag Manager is loaded too, for any other tags you add later.
// On localhost nothing is loaded; events are only logged to the console.
const GA_MEASUREMENT_ID = 'G-4K8WS0LC7L';
const GTM_CONTAINER_ID = 'GTM-N7WGX8VH';

(function () {
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const page = location.pathname.includes('/HosniAmmar') ? 'portfolio' : 'studio';

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  function load(src) {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  if (!isLocal) {
    // GA4
    load('https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID);
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, { site_section: page });
    // Tag Manager
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    load('https://www.googletagmanager.com/gtm.js?id=' + GTM_CONTAINER_ID);
  }

  // Public helper: track('event_name', { key: value })
  window.track = function (name, params) {
    const data = Object.assign({ site_section: page }, params || {});
    if (isLocal) { console.debug('[analytics]', name, data); return; }
    gtag('event', name, data);
  };

  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  onReady(function () {
    // 1. Which sections people actually scrolled to (once per page view)
    const seen = new Set();
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        const id = en.target.id;
        if (en.isIntersecting && !seen.has(id)) {
          seen.add(id);
          track('section_view', { section: id });
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('header[id], section[id]').forEach(el => io.observe(el));

    // 2. Clicks on contact, social and outbound links, plus anything tagged data-track
    document.addEventListener('click', e => {
      const el = e.target.closest('a, button');
      if (!el) return;
      const label = (el.dataset.track || el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);
      const href = el.getAttribute('href') || '';

      if (el.dataset.track) track('cta_click', { label });
      else if (href.startsWith('mailto:')) track('contact_click', { method: 'email' });
      else if (href.startsWith('tel:')) track('contact_click', { method: 'phone' });
      else if (/^https?:\/\//.test(href) && !href.includes(location.hostname)) {
        let domain = '';
        try { domain = new URL(href).hostname.replace(/^www\./, ''); } catch (_) {}
        track('outbound_click', { domain, label, url: href });
      }
    }, { capture: true });

    // 3. How far down the page people got
    const marks = [25, 50, 75, 100];
    const hit = new Set();
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max <= 0) return;
      const pct = (scrollY / max) * 100;
      marks.forEach(m => {
        if (pct >= m - 1 && !hit.has(m)) { hit.add(m); track('scroll_depth', { percent: m }); }
      });
    }, { passive: true });
  });
})();

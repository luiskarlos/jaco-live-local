/* ===========================================================
   Local 1A — Live Jacó
   Vanilla JS for: language toggle persistence, gallery lightbox,
   m²↔ft² conversion, smooth-scroll anchor preservation.
   =========================================================== */
(function () {
  'use strict';

  // ---------- Analytics helper (safe if gtag missing) ----------
  function track(eventName, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params || {});
      }
    } catch (e) { /* no-op */ }
  }

  // ---------- Language toggle ----------
  // The toggle is a plain <a> link to the other-language URL.
  // On click we save the user's choice in localStorage so the
  // auto-redirect script in <head> stops redirecting them.
  document.querySelectorAll('[data-lang-link]').forEach(function (a) {
    a.addEventListener('click', function () {
      var to = a.getAttribute('data-lang-link');
      try { localStorage.setItem('lang', to); } catch (e) {}
      track('language_switch', {
        to: to,
        from: document.documentElement.lang || 'es'
      });
    });
    // Make sure the toggle preserves the current hash so the user lands in the same section.
    a.addEventListener('mousedown', function () {
      var base = a.getAttribute('href');
      a.setAttribute('href', base + (location.hash || ''));
    });
  });

  // ---------- Contact click tracking (WhatsApp / phone / email) ----------
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var channel = null;
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(href)) channel = 'whatsapp';
    else if (/^tel:/i.test(href)) channel = 'phone';
    else if (/^mailto:/i.test(href)) channel = 'email';
    if (!channel) return;
    track('contact_click', {
      channel: channel,
      link_text: (a.textContent || '').trim().slice(0, 60),
      link_url: href,
      page_language: document.documentElement.lang || 'es'
    });
  });

  // Stamp the user's current language so a future visit to "/" with saved=es
  // doesn't get redirected away. Only set if not already saved.
  try {
    if (!localStorage.getItem('lang')) {
      localStorage.setItem('lang', document.documentElement.lang || 'es');
    }
  } catch (e) {}

  // ---------- Smooth-scroll for header nav (respect prefers-reduced-motion) ----------
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      history.pushState(null, '', id);
    });
  });

  // ---------- m² ↔ ft² toggle ----------
  var unitBtn = document.getElementById('js-unit-toggle');
  if (unitBtn) {
    var spans = document.querySelectorAll('#js-areas [data-m2]');
    var lang = (document.documentElement.lang || 'es').slice(0, 2);
    var labels = {
      es: { toFt: 'Cambiar a pies²', toM2: 'Cambiar a m²' },
      en: { toFt: 'Switch to ft²',   toM2: 'Switch to m²' }
    };
    var L = labels[lang] || labels.es;

    unitBtn.addEventListener('click', function () {
      var mode = unitBtn.getAttribute('data-mode');
      track('unit_toggle', {
        to: mode === 'm2' ? 'ft2' : 'm2',
        page_language: lang
      });
      if (mode === 'm2') {
        spans.forEach(function (s) {
          var m2 = parseFloat(s.getAttribute('data-m2'));
          var ft2 = Math.round(m2 * 10.7639);
          var prefix = s.textContent.trim().startsWith('~') ? '~' : '';
          s.textContent = prefix + ft2.toLocaleString(lang === 'en' ? 'en-US' : 'es-CR') + ' ft²';
        });
        unitBtn.setAttribute('data-mode', 'ft2');
        unitBtn.textContent = L.toM2;
      } else {
        spans.forEach(function (s) {
          var m2 = parseFloat(s.getAttribute('data-m2'));
          var prefix = s.textContent.trim().startsWith('~') ? '~' : '';
          // Keep one decimal for non-integers; integer for the .0 case
          var formatted = (m2 % 1 === 0) ? m2.toFixed(1) : m2.toFixed(1);
          s.textContent = prefix + formatted + ' m²';
        });
        unitBtn.setAttribute('data-mode', 'm2');
        unitBtn.textContent = L.toFt;
      }
    });
  }

  // ---------- Gallery lightbox ----------
  // Supports the main gallery (#js-gallery) and the inspiration grid
  // (#js-inspiration) — each is treated as its own set so the
  // prev/next arrows loop within the originating section.
  var lb = document.getElementById('js-lightbox');
  var gallery = document.getElementById('js-gallery');
  var inspiration = document.getElementById('js-inspiration');
  if ((gallery || inspiration) && lb) {
    var galleryItems = gallery ? Array.prototype.slice.call(gallery.querySelectorAll('.gallery__item')) : [];
    var inspItems = inspiration ? Array.prototype.slice.call(inspiration.querySelectorAll('.insp-card__media[data-img]')) : [];
    var items = galleryItems;
    var lbImg = document.getElementById('js-lightbox-img');
    var lbSource = document.getElementById('js-lightbox-source');
    var lbCaption = document.getElementById('js-lightbox-caption');
    var btnClose = document.getElementById('js-lightbox-close');
    var btnPrev = document.getElementById('js-lightbox-prev');
    var btnNext = document.getElementById('js-lightbox-next');
    var current = 0;
    var lastFocus = null;

    function show(idx) {
      current = (idx + items.length) % items.length;
      var btn = items[current];
      var base = btn.getAttribute('data-img'); // e.g. /images/gallery/terraza-lateral-1600
      var alt = btn.getAttribute('data-alt') || '';
      lbSource.setAttribute('srcset', base + '.webp');
      lbImg.setAttribute('src', base + '.jpg');
      lbImg.setAttribute('alt', alt);
      lbCaption.textContent = alt;
    }

    function open(idx) {
      lastFocus = document.activeElement;
      show(idx);
      lb.hidden = false;
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      btnClose.focus();
      document.addEventListener('keydown', onKey);
      var btn = items[current];
      track('gallery_open', {
        image: btn ? (btn.getAttribute('data-img') || '') : '',
        source: items === inspItems ? 'inspiration' : 'gallery',
        page_language: document.documentElement.lang || 'es'
      });
    }

    function close() {
      lb.classList.remove('is-open');
      lb.hidden = true;
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(current - 1);
      else if (e.key === 'ArrowRight') show(current + 1);
    }

    galleryItems.forEach(function (btn, i) {
      btn.addEventListener('click', function () { items = galleryItems; open(i); });
    });
    inspItems.forEach(function (btn, i) {
      btn.addEventListener('click', function () { items = inspItems; open(i); });
    });
    btnClose.addEventListener('click', close);
    btnPrev.addEventListener('click', function () { show(current - 1); });
    btnNext.addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) {
      // Click on dim background closes lightbox; click on image or controls does not
      if (e.target === lb) close();
    });

    // Touch swipe
    var startX = null;
    lb.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) startX = e.touches[0].clientX;
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : startX;
      var dx = endX - startX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) show(current + 1);
        else show(current - 1);
      }
      startX = null;
    });
  }

})();

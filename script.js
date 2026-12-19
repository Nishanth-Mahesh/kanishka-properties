/* Kanishka Properties — script.js (vanilla JS)
   Edit the CONFIG block below to change contact details. */
(function () {
  'use strict';

  var CONFIG = {
    whatsappNumber: '917406351328',
    defaultMessage: 'Hello Kanishka Properties Pvt. Ltd., I would like to enquire about your real estate and construction services. Please share more information and assist me with the next steps.',
    // Destination built from the verified Plus Code and address (no coordinates invented)
    mapsQuery: '8H9P+8J Bhogadi, Karnataka'
  };

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function waUrl(text) {
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }
  var mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONFIG.mapsQuery);

  // Wire every WhatsApp and Maps link
  $$('.wa-link').forEach(function (a) { a.href = waUrl(CONFIG.defaultMessage); });
  $$('.maps-link').forEach(function (a) { a.href = mapsUrl; });

  // Year
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  // Header scroll state
  var header = $('#header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  var burger = $('#burger'), menu = $('#navMenu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); closeLb(); } });
  window.addEventListener('resize', function () { if (window.innerWidth >= 900) setMenu(false); });

  // Scroll reveal
  var items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Service "Enquire Now" pre-selects the form
  $$('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      var sel = $('#fService'); if (sel) sel.value = a.getAttribute('data-service').replace('&amp;', '&');
    });
  });

  // Contact form -> WhatsApp
  var form = $('#enquiryForm');
  function setErr(id, msg) {
    var el = $('#' + id), out = $('.err[data-for="' + id + '"]');
    if (out) out.textContent = msg || '';
    if (el) el.classList.toggle('invalid', !!msg);
    return !msg;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#fName').value.trim();
    var phone = $('#fPhone').value.trim();
    var service = $('#fService').value;
    var location = $('#fLocation').value.trim();
    var message = $('#fMessage').value.trim();
    var digits = phone.replace(/\D/g, '');

    var ok = true;
    ok = setErr('fName', name.length < 2 ? 'Please enter your name.' : '') && ok;
    ok = setErr('fPhone', (digits.length < 10 || digits.length > 13 || !/^[+\d\s\-()]+$/.test(phone)) ? 'Please enter a valid phone number.' : '') && ok;
    ok = setErr('fService', !service ? 'Please select a service.' : '') && ok;
    ok = setErr('fLocation', '') && ok;
    if (!ok) { var bad = $('.invalid', form); if (bad) bad.focus(); return; }

    var text = 'Hello Kanishka Properties Pvt. Ltd., I would like to make an enquiry.\n\n' +
      'Name: ' + name + '\n' +
      'Phone: ' + phone + '\n' +
      'Service Required: ' + service + '\n' +
      (location ? 'Location: ' + location + '\n' : '') +
      (message ? 'Message: ' + message + '\n' : '') +
      '\nPlease share more information and assist me with the next steps.';
    window.open(waUrl(text), '_blank', 'noopener');
  });

  // Lightbox gallery
  var tiles = $$('.tile');
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  var current = 0, lastFocus = null;
  function show(i) {
    current = (i + tiles.length) % tiles.length;
    var img = $('img', tiles[current]);
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt');
    lbCap.textContent = $('span', tiles[current]).textContent + ' (design reference)';
  }
  function openLb(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
  function closeLb() { if (lb.hidden) return; lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  tiles.forEach(function (t, i) { t.addEventListener('click', function () { openLb(i); }); });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { show(current - 1); });
  $('#lbNext').addEventListener('click', function () { show(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  var sx = 0;
  lb.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();

/* ============================================================
   DEPILLAND — main.js
   Mobile nav, scroll reveal, active link, form, year
   ============================================================ */
(function () {
  'use strict';

  // ---- Mobile menu toggle ----
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // ---- Active nav link based on current file ----
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ---- Scroll reveal ----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Contact / booking form ----
  var form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('#name') || {}).value || '';
      var phone = (form.querySelector('#phone') || {}).value || '';
      var msg = (form.querySelector('#message') || {}).value || '';
      var service = (form.querySelector('#service') || {}).value || '';
      // Build a mailto fallback (no backend). Replace with Formspree/Netlify later.
      var subject = encodeURIComponent('Depilland — upit za zakazivanje');
      var body = encodeURIComponent(
        'Ime: ' + name + '\nTelefon: ' + phone + '\nUsluga: ' + service + '\nPoruka: ' + msg
      );
      var success = document.getElementById('formSuccess');
      if (success) { success.style.display = 'block'; }
      form.reset();
      // Attempt to open mail client (graceful; user can also call).
      window.location.href = 'mailto:depilland.ns@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  // ---- Current year in footer ----
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
})();

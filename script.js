/* River City Auto Detail — nav + mobile bar */
(function () {
  'use strict';

  // --- Mobile menu toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // --- Dropdown toggles (click to open, click outside to close) ---
  const dropdowns = document.querySelectorAll('.has-dropdown');
  dropdowns.forEach(function (dd) {
    const btn = dd.querySelector('.dropdown-btn');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = dd.classList.contains('open');
      // Close all others first
      dropdowns.forEach(function (other) { other.classList.remove('open'); });
      if (!isOpen) {
        dd.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Click outside closes dropdowns
  document.addEventListener('click', function () {
    dropdowns.forEach(function (dd) {
      dd.classList.remove('open');
      const btn = dd.querySelector('.dropdown-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Escape key closes dropdowns
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      dropdowns.forEach(function (dd) { dd.classList.remove('open'); });
    }
  });

  // --- Footer year ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

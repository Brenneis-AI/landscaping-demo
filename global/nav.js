/* ═══════════════════════════════════════════
   Nav.js — Landscaping Demo Business
   Shared across all pages
   Handles: mobile nav toggle, overlay injection, copyright year
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Copyright Year ──
  var yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ── Mobile Nav Overlay — dynamically injected ──
  var toggle = document.querySelector('.nav-toggle');
  var toggleIcon = document.querySelector('.nav-toggle-icon');
  if (!toggle) return;

  // Build overlay from nav-links
  var navLinks = document.querySelectorAll('.nav-links a');
  var overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Mobile navigation');

  navLinks.forEach(function (link) {
    var clone = link.cloneNode(true);
    overlay.appendChild(clone);
  });

  // Add CTA to overlay
  var navCta = document.querySelector('.nav-cta');
  if (navCta) {
    var ctaClone = navCta.cloneNode(true);
    ctaClone.className = 'nav-overlay-cta';
    ctaClone.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;background-color:var(--color-primary);color:var(--color-on-primary);font-family:var(--font-body);font-weight:700;font-size:var(--text-label);padding:var(--space-sm) var(--space-lg);border-radius:var(--radius-xl);margin-top:var(--space-lg);min-height:44px;transition:background-color 300ms ease;';
    overlay.appendChild(ctaClone);
  }

  document.body.appendChild(overlay);

  function openNav() {
    document.body.classList.add('nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    if (toggleIcon) toggleIcon.textContent = 'close';
  }

  function closeNav() {
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (toggleIcon) toggleIcon.textContent = 'menu';
  }

  toggle.addEventListener('click', function () {
    if (document.body.classList.contains('nav-open')) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Close nav when a link is clicked
  overlay.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      closeNav();
      toggle.focus();
    }
  });
})();

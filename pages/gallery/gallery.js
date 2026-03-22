// Gallery Page — Category filter chip interaction
// Landscaping Demo Business website

'use strict';

// ─── Category Filter Chips ──────────────────────────────
// Toggles active state on filter chips and shows/hides
// project cards based on data-category matching

document.addEventListener('DOMContentLoaded', () => {
  const chips = document.querySelectorAll('.chip[data-filter]');
  const cards = document.querySelectorAll('.project-card[data-category]');

  if (!chips.length || !cards.length) return;

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.getAttribute('data-filter');

      // Update active chip
      chips.forEach((c) => {
        c.classList.remove('chip--active');
        c.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('chip--active');
      chip.setAttribute('aria-selected', 'true');

      // Filter cards
      cards.forEach((card) => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('project-card--hidden');
        } else {
          card.classList.add('project-card--hidden');
        }
      });
    });
  });
});

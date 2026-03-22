// Before/After Slider — Landscaping Demo Business
// Shared interactive slider for before/after image comparisons

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // ─── Selector Constants ──────────────────────────────
  // Home page: .before-after-section__pair > .before-after-section__item
  // Gallery page: .before-after__frame > .before-after__side
  const SLIDER_CONFIGS = [
    {
      container: '.before-after-section__pair',
      beforeChild: '.before-after-section__item:first-child',
      afterChild: '.before-after-section__item:last-child'
    },
    {
      container: '.before-after__frame',
      beforeChild: '.before-after__side--before',
      afterChild: '.before-after__side--after'
    }
  ];

  // ─── Initialize All Sliders ──────────────────────────────
  SLIDER_CONFIGS.forEach((config) => {
    const containers = document.querySelectorAll(config.container);
    containers.forEach((container) => {
      initSlider(container, config);
    });
  });

  function initSlider(container, config) {
    const beforeSide = container.querySelector(config.beforeChild);
    const afterSide = container.querySelector(config.afterChild);

    if (!beforeSide || !afterSide) return;

    // Skip if only placeholders (no real images) — slider still initializes
    // so structure is ready when client provides photos

    // ─── Convert to Overlay Layout ──────────────────────────────
    // The slider works by overlaying both images and clipping the "before" image
    container.classList.add('ba-slider');
    beforeSide.classList.add('ba-slider__before');
    afterSide.classList.add('ba-slider__after');

    // Create the drag handle
    const handle = document.createElement('div');
    handle.className = 'ba-slider__handle';
    handle.setAttribute('role', 'slider');
    handle.setAttribute('aria-label', 'Drag to compare before and after');
    handle.setAttribute('aria-valuemin', '0');
    handle.setAttribute('aria-valuemax', '100');
    handle.setAttribute('aria-valuenow', '50');
    handle.setAttribute('tabindex', '0');

    // Handle inner line and drag icon
    const handleLine = document.createElement('div');
    handleLine.className = 'ba-slider__handle-line';

    const handleGrip = document.createElement('div');
    handleGrip.className = 'ba-slider__handle-grip';
    handleGrip.innerHTML = '<span class="material-symbols-outlined">drag_handle</span>';

    handle.appendChild(handleLine);
    handle.appendChild(handleGrip);
    container.appendChild(handle);

    // ─── State ──────────────────────────────
    let isDragging = false;
    let sliderPosition = 50; // percentage

    // Set initial position
    updateSlider(sliderPosition);

    // ─── Pointer Events (mouse + touch) ──────────────────────────────
    handle.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      isDragging = true;
      handle.setPointerCapture(e.pointerId);
      container.classList.add('ba-slider--active');
    });

    handle.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      updateSlider(percent);
    });

    handle.addEventListener('pointerup', () => {
      isDragging = false;
      container.classList.remove('ba-slider--active');
    });

    handle.addEventListener('pointercancel', () => {
      isDragging = false;
      container.classList.remove('ba-slider--active');
    });

    // Allow clicking anywhere on the container to move the slider
    container.addEventListener('pointerdown', (e) => {
      if (e.target === handle || handle.contains(e.target)) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      updateSlider(percent);
    });

    // ─── Keyboard Support ──────────────────────────────
    handle.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        updateSlider(Math.max(0, sliderPosition - step));
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        updateSlider(Math.min(100, sliderPosition + step));
      } else if (e.key === 'Home') {
        e.preventDefault();
        updateSlider(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        updateSlider(100);
      }
    });

    // ─── Update Function ──────────────────────────────
    function updateSlider(percent) {
      sliderPosition = percent;
      beforeSide.style.clipPath = 'inset(0 ' + (100 - percent) + '% 0 0)';
      handle.style.left = percent + '%';
      handle.setAttribute('aria-valuenow', String(Math.round(percent)));
    }
  }
});

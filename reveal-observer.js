/**
 * HUGINN — Reveal Observer
 * IntersectionObserver setup for:
 *   - Scroll reveals ([data-reveal], [data-reveal-stagger])
 *   - Halftone image reveals (.halftone-container)
 *   - Scan line fires (.scan-target → .scan-line)
 *   - Stat counters ([data-count])
 *   - Chapter bar updates ([data-chapter])
 */

/* --------------------------------------------------------------------------
   Scroll Reveal
   Adds .is-visible to [data-reveal] elements on entry.
-------------------------------------------------------------------------- */

function initReveal() {
  const targets = document.querySelectorAll('[data-reveal], [data-reveal-stagger]');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -10% 0px',
    }
  );

  targets.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Halftone Reveal
   Adds .is-visible to .halftone-container on entry.
-------------------------------------------------------------------------- */

function initHalftoneReveal() {
  const targets = document.querySelectorAll('.halftone-container');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  targets.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Scan Line
   Fires .is-scanning on .scan-line inside .scan-target on entry.
-------------------------------------------------------------------------- */

function initScanLines() {
  const targets = document.querySelectorAll('.scan-target');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const scanLine = entry.target.querySelector('.scan-line');
          if (scanLine) {
            scanLine.classList.add('is-scanning');
          }
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  targets.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Stat Counters
   [data-count="1500"] animates from 0 to value over 1200ms on entry.
   [data-count-prefix="< "] optional prefix
   [data-count-suffix="cm"] optional suffix
-------------------------------------------------------------------------- */

function animateCounter(el) {
  const target   = parseFloat(el.dataset.count);
  const prefix   = el.dataset.countPrefix || '';
  const suffix   = el.dataset.countSuffix || '';
  const duration = 1200;
  const start    = performance.now();
  const isFloat  = String(target).includes('.');
  const decimals = isFloat ? (String(target).split('.')[1] || '').length : 0;

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out: decelerate towards end
    const eased   = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;

    el.textContent = prefix + current.toFixed(decimals) + suffix;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = prefix + target.toFixed(decimals) + suffix;
    }
  }

  requestAnimationFrame(step);
}

function initCounters() {
  const targets = document.querySelectorAll('[data-count]');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  targets.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Chapter Bar
   Each section has data-chapter="§ 05" data-chapter-name="DISCIPLINES".
   Updates .chapter-bar__number and .chapter-bar__name on IO entry.
-------------------------------------------------------------------------- */

function initChapterBar() {
  const sections     = document.querySelectorAll('[data-chapter]');
  const barNumber    = document.querySelector('.chapter-bar__number');
  const barName      = document.querySelector('.chapter-bar__name');

  if (!sections.length || !barNumber) return;

  const observer = new IntersectionObserver(
    (entries) => {
      // Find the topmost intersecting section
      let topEntry = null;
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!topEntry || entry.boundingClientRect.top < topEntry.boundingClientRect.top) {
            topEntry = entry;
          }
        }
      });

      if (topEntry) {
        const number = topEntry.target.dataset.chapter;
        const name   = topEntry.target.dataset.chapterName || '';
        if (barNumber) barNumber.textContent = number;
        if (barName)   barName.textContent   = name;
      }
    },
    {
      threshold: 0.3,
      rootMargin: '-10% 0px -60% 0px',
    }
  );

  sections.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   ASCII Frame Cycling
   Cycles through [data-ascii-frames] (JSON array of ASCII art strings)
   every 200ms while hovered.
-------------------------------------------------------------------------- */

function initAsciiCycle() {
  const cards = document.querySelectorAll('[data-ascii-frames]');

  cards.forEach(card => {
    const overlay = card.querySelector('.ascii-overlay');
    if (!overlay) return;

    let frames;
    try {
      frames = JSON.parse(card.dataset.asciiFrames);
    } catch {
      return;
    }

    if (!frames.length) return;

    let frameIndex = 0;
    let interval   = null;

    card.addEventListener('mouseenter', () => {
      overlay.textContent = frames[0];
      interval = setInterval(() => {
        frameIndex = (frameIndex + 1) % frames.length;
        overlay.textContent = frames[frameIndex];
      }, 200);
    });

    card.addEventListener('mouseleave', () => {
      clearInterval(interval);
      frameIndex = 0;
    });
  });
}

/* --------------------------------------------------------------------------
   Splash Gate
   Hides splash on click/key if localStorage flag not set.
-------------------------------------------------------------------------- */

function initSplash() {
  const splash = document.querySelector('.splash-gate');
  if (!splash) return;

  // Skip if already visited
  if (localStorage.getItem('h-visit')) {
    splash.remove();
    return;
  }

  const enter = splash.querySelector('.splash-gate__enter');

  function dismiss() {
    splash.classList.add('is-exiting');
    localStorage.setItem('h-visit', '1');
    setTimeout(() => splash.remove(), 450);
  }

  if (enter) enter.addEventListener('click', dismiss);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') dismiss();
  });
}

/* --------------------------------------------------------------------------
   Accordion (FAQ + Insights)
-------------------------------------------------------------------------- */

function initAccordions() {
  // FAQ
  document.querySelectorAll('.faq__trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq__item');
      item.classList.toggle('is-open');
      trigger.querySelector('.faq__icon').textContent =
        item.classList.contains('is-open') ? '−' : '+';
    });
  });

  // Insights
  document.querySelectorAll('.insight-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.insight-item');
      item.classList.toggle('is-open');
      trigger.querySelector('.insight-trigger__icon').textContent =
        item.classList.contains('is-open') ? '−' : '+';
    });
  });
}

/* --------------------------------------------------------------------------
   Init all
-------------------------------------------------------------------------- */

function initAll() {
  initReveal();
  initHalftoneReveal();
  initScanLines();
  initCounters();
  initChapterBar();
  initAsciiCycle();
  initSplash();
  initAccordions();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}

window.Huginn = { initAll, initReveal, initCounters, initChapterBar, initAsciiCycle };

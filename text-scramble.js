/**
 * HUGINN — TextScramble
 * RAF-driven character replacement animation for H1/H2 elements.
 * Flash colour: #F3FF44 (yellow) on dark sections, #FF5A0E (orange) on cream.
 *
 * Usage:
 *   Add data-scramble to any heading element.
 *   Fires once on IntersectionObserver entry.
 *
 * HTML:
 *   <h1 data-scramble>Fly once.</h1>
 */

class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-+';
    // Detect surface: yellow on dark, orange on cream
    this.flashColor = el.closest('.cream-section') ? '#FF5A0E' : '#F3FF44';
    this.frameRequest = null;
    this.resolve = null;
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise(resolve => {
      this.resolve = resolve;
    });

    this.queue = [];

    for (let i = 0; i < length; i++) {
      const from  = oldText[i] || '';
      const to    = newText[i] || '';
      const start = Math.floor(Math.random() * 16);
      const end   = start + Math.floor(Math.random() * 16);
      this.queue.push({ from, to, start, end, char: '' });
    }

    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output   = '';
    let complete = 0;

    for (let i = 0, n = this.queue.length; i < n; i++) {
      const item = this.queue[i];
      const { to, start, end } = item;
      let { from, char } = item;

      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += `<span style="color:${this.flashColor};opacity:0.9">${char}</span>`;
      } else {
        output += from;
      }
    }

    this.el.innerHTML = output;

    if (complete === this.queue.length) {
      // Restore clean text (no spans)
      this.el.textContent = this.el.innerText;
      if (this.resolve) this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }

  cancel() {
    cancelAnimationFrame(this.frameRequest);
  }
}

/* --------------------------------------------------------------------------
   Auto-init on data-scramble elements via IntersectionObserver
-------------------------------------------------------------------------- */

function initTextScramble() {
  const elements = document.querySelectorAll('[data-scramble]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const originalText = el.dataset.scrambleText || el.innerText;

        // Store original text before scrambling
        if (!el.dataset.scrambleText) {
          el.dataset.scrambleText = originalText;
        }

        // Set aria-label for screen readers (static text)
        el.setAttribute('aria-label', originalText);

        const scramble = new TextScramble(el);
        scramble.setText(originalText);

        // Only fire once
        observer.unobserve(el);
      });
    },
    {
      threshold: 0.3,
      rootMargin: '0px 0px -5% 0px',
    }
  );

  elements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Export + auto-init
-------------------------------------------------------------------------- */

// Auto-init when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTextScramble);
} else {
  initTextScramble();
}

// Export for manual use
window.TextScramble = TextScramble;
window.initTextScramble = initTextScramble;

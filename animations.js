/* ============================================================
   P&O INTERNATIONAL LEARNING ACADEMY — ANIMATIONS.JS
   Motion-powered micro-interactions & scroll reveals
   ============================================================ */

(function () {
  if (typeof window.Motion === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const { animate, inView, hover, scroll } = window.Motion;

  // ─── EASING PRESETS ──────────────────────────────────────────
  const EASE_OUT  = [0.25, 1, 0.5, 1];
  const EASE_BACK = [0.34, 1.56, 0.64, 1]; // spring-like overshoot
  const EASE_SNAP = [0.22, 1, 0.36, 1];

  // ─── UTIL: safe animate (skip if el missing) ─────────────────
  const anim = (el, kf, opts) => el && animate(el, kf, opts);

  // ─── UTIL: run scroll reveal once via Motion inView ──────────
  // (replaces main.js initReveal — CSS transitions do the actual animation)
  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (el.classList.contains('is-visible')) return; // already visible
    inView(el, () => {
      el.classList.add('is-visible');
    }, { amount: 0.12, margin: '0px 0px -40px 0px' });
  });

  document.querySelectorAll('[data-stagger]').forEach(el => {
    if (el.classList.contains('is-visible')) return;
    inView(el, () => {
      el.classList.add('is-visible');
    }, { amount: 0.1, margin: '0px 0px -40px 0px' });
  });

  // ─── HERO ENTRANCE SEQUENCE ──────────────────────────────────
  // Hero elements have no data-reveal, so Motion drives them directly
  const hero = document.querySelector('.hero__content');
  if (hero) {
    const items = [
      { sel: '.hero__logo-wrap', y: 28, delay: 0.1,  dur: 0.65 },
      { sel: '.hero__eyebrow',   y: 32, delay: 0.28, dur: 0.6  },
      { sel: '.hero__headline',  y: 55, delay: 0.44, dur: 0.85, ease: EASE_BACK },
      { sel: '.hero__motto',     y: 28, delay: 0.62, dur: 0.55 },
      { sel: '.hero__sub',       y: 28, delay: 0.76, dur: 0.6  },
      { sel: '.hero__ctas',      y: 28, delay: 0.92, dur: 0.6  },
    ];
    items.forEach(({ sel, y, delay, dur, ease = EASE_OUT }) => {
      const el = hero.querySelector(sel);
      if (!el) return;
      animate(el, { opacity: 0, y }, { duration: 0 });
      animate(el, { opacity: 1, y: 0 }, { duration: dur, delay, easing: ease });
    });

    // Hero image: start slightly zoomed, settle to natural
    const heroImg = document.querySelector('.hero__image');
    anim(heroImg, { scale: [1.10, 1.0] }, { duration: 2.6, easing: EASE_OUT });

    // Scroll indicator gentle float
    const scrollEl = document.querySelector('.hero__scroll');
    if (scrollEl) {
      setTimeout(() => {
        animate(scrollEl, { y: [0, 8, 0] }, {
          duration: 2.2, repeat: Infinity, easing: 'ease-in-out'
        });
      }, 1800);
    }
  }

  // ─── PAGE HERO CONTENT (inner pages) ─────────────────────────
  const pageHero = document.querySelector('.page-hero__content');
  if (pageHero) {
    Array.from(pageHero.children).forEach((child, i) => {
      animate(child, { opacity: 0, y: 40 }, { duration: 0 });
      animate(child, { opacity: 1, y: 0 }, {
        duration: 0.7, delay: 0.18 + i * 0.14, easing: EASE_BACK
      });
    });
  }

  // ─── STATS BAND ──────────────────────────────────────────────
  // Not using data-stagger, so Motion handles it
  const statsBand = document.querySelector('.stats-band, .stats-band__grid');
  if (statsBand) {
    inView(statsBand, () => {
      document.querySelectorAll('.stat').forEach((stat, i) => {
        animate(stat,
          { opacity: [0, 1], y: [36, 0], scale: [0.92, 1] },
          { duration: 0.62, delay: i * 0.1, easing: EASE_BACK }
        );
      });
    }, { amount: 0.3 });
  }

  // ─── INFO BAND (inner pages) ──────────────────────────────────
  const infoBand = document.querySelector('.info-band__grid');
  if (infoBand) {
    inView(infoBand, () => {
      document.querySelectorAll('.info-item').forEach((item, i) => {
        animate(item,
          { opacity: [0, 1], y: [20, 0] },
          { duration: 0.5, delay: i * 0.08, easing: EASE_OUT }
        );
      });
    }, { amount: 0.4 });
  }

  // ─── FEATURE CARDS ────────────────────────────────────────────
  document.querySelectorAll('.feature-card').forEach((card, i) => {
    inView(card, () => {
      animate(card,
        { opacity: [0, 1], y: [48, 0] },
        { duration: 0.65, delay: i * 0.08, easing: EASE_SNAP }
      );
    }, { amount: 0.2 });

    // Skip shadow/lift hover for cards using the borderless gradient layout
    if (card.closest('.feature-grid')) return;

    hover(card, () => {
      animate(card,
        { y: -12, boxShadow: '0 24px 56px rgba(26,92,50,0.22), 0 8px 16px rgba(26,92,50,0.12)' },
        { duration: 0.25, easing: EASE_OUT }
      );
      return () => animate(card,
        { y: 0, boxShadow: '0 6px 24px rgba(0,0,0,0.08)' },
        { duration: 0.3 }
      );
    });
  });

  // ─── PILLAR CARDS ─────────────────────────────────────────────
  // (hover/shadow handled in CSS — no JS shadow animation)

  // ─── PROGRAMME BADGES ─────────────────────────────────────────
  document.querySelectorAll('.program-badge').forEach(badge => {
    hover(badge, () => {
      animate(badge, { scale: 1.07, y: -5 }, { duration: 0.2, easing: EASE_BACK });
      return () => animate(badge, { scale: 1, y: 0 }, { duration: 0.25 });
    });
  });

  // ─── NEWS CARDS ───────────────────────────────────────────────
  document.querySelectorAll('.news-card').forEach(card => {
    hover(card, () => {
      const img = card.querySelector('.news-card__img');
      anim(img, { scale: 1.09 }, { duration: 0.5, easing: EASE_OUT });
      animate(card, { y: -10, boxShadow: '0 20px 48px rgba(26,92,50,0.18)' }, { duration: 0.22, easing: EASE_OUT });
      return () => {
        anim(img, { scale: 1 }, { duration: 0.45, easing: EASE_OUT });
        animate(card, { y: 0, boxShadow: '0 6px 24px rgba(0,0,0,0.08)' }, { duration: 0.28 });
      };
    });
  });

  // ─── ABOUT SECTION IMAGE ──────────────────────────────────────
  document.querySelectorAll('.about__img--main').forEach(img => {
    inView(img, () => {
      animate(img,
        { opacity: [0, 1], x: [-24, 0] },
        { duration: 0.75, easing: EASE_OUT }
      );
    }, { amount: 0.2 });
  });

  // ─── STEPS (admissions page) ──────────────────────────────────
  document.querySelectorAll('.step').forEach((step, i) => {
    inView(step, () => {
      animate(step,
        { opacity: [0, 1], x: [-28, 0] },
        { duration: 0.55, delay: i * 0.09, easing: EASE_OUT }
      );
    }, { amount: 0.3 });
  });

  // ─── EVENT ITEMS ──────────────────────────────────────────────
  document.querySelectorAll('.event-item').forEach((item, i) => {
    inView(item, () => {
      animate(item,
        { opacity: [0, 1], x: [-20, 0] },
        { duration: 0.5, delay: i * 0.07, easing: EASE_OUT }
      );
    }, { amount: 0.35 });
  });

  // ─── FOOTER COLUMNS ───────────────────────────────────────────
  document.querySelectorAll('.footer__col').forEach((col, i) => {
    inView(col, () => {
      animate(col,
        { opacity: [0, 1], y: [36, 0] },
        { duration: 0.65, delay: i * 0.1, easing: EASE_OUT }
      );
    }, { amount: 0.2 });
  });

  // ─── CONTACT FORM GROUPS ──────────────────────────────────────
  document.querySelectorAll('.form-group').forEach((group, i) => {
    inView(group, () => {
      animate(group,
        { opacity: [0, 1], y: [18, 0] },
        { duration: 0.5, delay: i * 0.06, easing: EASE_OUT }
      );
    }, { amount: 0.5 });
  });

  // ─── SUMMER / EXTRACURRICULAR SECTION ─────────────────────────
  const summerContent = document.querySelector('.summer__content');
  if (summerContent) {
    inView(summerContent, () => {
      Array.from(summerContent.children).forEach((child, i) => {
        animate(child,
          { opacity: [0, 1], y: [28, 0] },
          { duration: 0.6, delay: i * 0.13, easing: EASE_OUT }
        );
      });
    }, { amount: 0.25 });
  }

  // ─── BUTTONS — hover lift + spring ───────────────────────────
  document.querySelectorAll('.btn').forEach(btn => {
    hover(btn, () => {
      animate(btn, { y: -5, scale: 1.04 }, { duration: 0.18, easing: EASE_BACK });
      return () => animate(btn, { y: 0, scale: 1 }, { duration: 0.22 });
    });
  });

  // ─── NAV LINKS — underline scale ─────────────────────────────
  document.querySelectorAll('.main-nav__link:not([aria-haspopup])').forEach(link => {
    hover(link, () => {
      animate(link, { scale: 1.03 }, { duration: 0.18, easing: EASE_OUT });
      return () => animate(link, { scale: 1 }, { duration: 0.2 });
    });
  });

  // ─── LANG TOGGLE ─────────────────────────────────────────────
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    hover(langToggle, () => {
      animate(langToggle, { scale: 1.06 }, { duration: 0.18, easing: EASE_BACK });
      return () => animate(langToggle, { scale: 1 }, { duration: 0.2 });
    });
  }

  // ─── CHAT FAB — entrance bounce + hover ──────────────────────
  const fab = document.getElementById('chat-fab');
  if (fab) {
    animate(fab,
      { scale: [0, 1.28, 0.92, 1.04, 1], opacity: [0, 1, 1, 1, 1] },
      { duration: 0.85, delay: 1.4, easing: EASE_BACK }
    );
    hover(fab, () => {
      animate(fab, { scale: 1.14 }, { duration: 0.18, easing: EASE_BACK });
      return () => animate(fab, { scale: 1 }, { duration: 0.22 });
    });
  }

  // ─── FAQ ITEMS ────────────────────────────────────────────────
  document.querySelectorAll('.faq__item').forEach((item, i) => {
    inView(item, () => {
      animate(item,
        { opacity: [0, 1], x: [18, 0] },
        { duration: 0.5, delay: i * 0.07, easing: EASE_OUT }
      );
    }, { amount: 0.4 });
  });

  // ─── LOGO (footer + header) hover spin ───────────────────────
  document.querySelectorAll('.footer__logo img, .header__logo img').forEach(logo => {
    hover(logo, () => {
      animate(logo, { rotate: 8, scale: 1.08 }, { duration: 0.22, easing: EASE_BACK });
      return () => animate(logo, { rotate: 0, scale: 1 }, { duration: 0.25 });
    });
  });

  // ─── ADMISSIONS CTA — stagger text content ───────────────────
  const ctaInner = document.querySelector('.admissions-cta__inner');
  if (ctaInner) {
    inView(ctaInner, () => {
      Array.from(ctaInner.children).forEach((child, i) => {
        animate(child,
          { opacity: [0, 1], y: [24, 0] },
          { duration: 0.6, delay: i * 0.15, easing: EASE_OUT }
        );
      });
    }, { amount: 0.25 });
  }

  // ─── HERO PARALLAX (enhanced, replaces main.js version) ──────
  // main.js still handles this — no conflict since Motion doesn't touch it

  // ─── SCROLL-LINKED HEADER ELEVATION ──────────────────────────
  // Enhance header shadow smoothly as user scrolls
  const header = document.querySelector('.header');
  if (header) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrolled = window.scrollY > 10;
        animate(header,
          { boxShadow: scrolled
              ? '0 4px 32px rgba(0,0,0,0.18), 0 1px 4px rgba(0,0,0,0.08)'
              : '0 0 0 rgba(0,0,0,0)'
          },
          { duration: 0.3 }
        );
        ticking = false;
      });
    }, { passive: true });
  }

})();

/* ============================================================
   SHUFFLE CARDS — testimonial deck (vanilla, no Motion dep)
   ============================================================ */
(function () {
  const containers = document.querySelectorAll('[data-shuffle]');
  if (!containers.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  containers.forEach((container) => {
    const stack  = container.querySelector('.shuffle__stack');
    const cards  = Array.from(container.querySelectorAll('.shuffle-card'));
    const dots   = Array.from(container.querySelectorAll('.shuffle__dot'));
    const prev   = container.querySelector('[data-shuffle-prev]');
    const next   = container.querySelector('[data-shuffle-next]');
    if (!stack || cards.length < 2) return;

    // order[i] = index of card currently in stack position i (0 = front)
    let order = cards.map((_, i) => i);
    let timer = null;
    const AUTO_MS = 7000;

    function render() {
      order.forEach((cardIdx, position) => {
        const card = cards[cardIdx];
        card.dataset.position = position;
        card.setAttribute('tabindex', position === 0 ? '0' : '-1');
        card.setAttribute('aria-hidden', position === 0 ? 'false' : 'true');
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === order[0]);
        dot.setAttribute('aria-selected', i === order[0] ? 'true' : 'false');
      });
    }

    function shiftForward() {
      // Front card leaves, then cycles to back
      const frontIdx = order[0];
      const frontCard = cards[frontIdx];

      if (reduced) {
        order.push(order.shift());
        render();
        return;
      }

      frontCard.classList.add('is-leaving');

      // After exit animation, move it to the back and re-render
      window.setTimeout(() => {
        order.push(order.shift());
        // Move offscreen instantly to position 2 before becoming visible
        frontCard.dataset.position = '2';
        // Force reflow so the transition from leaving → position 2 doesn't blend
        void frontCard.offsetWidth;
        frontCard.classList.remove('is-leaving');
        render();
      }, 520);
    }

    function shiftBackward() {
      // Last card comes forward
      const lastIdx = order[order.length - 1];
      order.unshift(order.pop());
      // Briefly position the new front card from the side for a reverse feel
      cards[lastIdx].classList.add('is-leaving');
      void cards[lastIdx].offsetWidth;
      cards[lastIdx].classList.remove('is-leaving');
      render();
    }

    function goTo(targetCardIdx) {
      if (order[0] === targetCardIdx) return;
      // Rotate order until targetCardIdx is at front
      let guard = 0;
      while (order[0] !== targetCardIdx && guard++ < cards.length) {
        order.push(order.shift());
      }
      // Smooth-render without exit animation for direct jumps
      render();
    }

    function startTimer() {
      stopTimer();
      if (reduced) return;
      timer = window.setInterval(shiftForward, AUTO_MS);
    }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

    // — interactions
    stack.addEventListener('click', (e) => {
      // Only advance if the click was on the visible top card
      const card = e.target.closest('.shuffle-card');
      if (card && card.dataset.position === '0') {
        shiftForward();
        startTimer();
      }
    });

    // Hover-to-shuffle: entering the top card advances the deck.
    // Cooldown prevents the next card from triggering again while the cursor still hovers.
    let hoverLockUntil = 0;
    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        if (card.dataset.position !== '0') return;
        const now = Date.now();
        if (now < hoverLockUntil) return;
        hoverLockUntil = now + 900;
        shiftForward();
      });
    });

    if (next) next.addEventListener('click', () => { shiftForward(); startTimer(); });
    if (prev) prev.addEventListener('click', () => { shiftBackward(); startTimer(); });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.shuffleGo, 10);
        if (!Number.isNaN(idx)) { goTo(idx); startTimer(); }
      });
    });

    // Keyboard support: ArrowLeft / ArrowRight on the stack
    stack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault(); shiftForward(); startTimer();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault(); shiftBackward(); startTimer();
      }
    });

    // Pause on hover / focus
    container.addEventListener('mouseenter', stopTimer);
    container.addEventListener('mouseleave', startTimer);
    container.addEventListener('focusin',  stopTimer);
    container.addEventListener('focusout', startTimer);

    // Pause when out of view, resume when back
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.isIntersecting ? startTimer() : stopTimer());
      }, { threshold: 0.25 });
      io.observe(container);
    } else {
      startTimer();
    }

    render();
  });
})();

/* ============================================================
   SHUFFLE GRID — 4x4 photo mosaic that periodically reshuffles
   ============================================================ */
(function () {
  const grids = document.querySelectorAll('[data-shuffle-grid]');
  if (!grids.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SHUFFLE_MS = 3000;
  const COLS = 4;

  function fisherYates(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  grids.forEach((grid) => {
    const cells = Array.from(grid.querySelectorAll('.shuffle-grid__cell'));
    if (!cells.length) return;

    // slots[i] is the grid index where cells[i] currently sits.
    let slots = cells.map((_, i) => i);

    function apply() {
      cells.forEach((cell, i) => {
        const slot = slots[i];
        cell.style.setProperty('--c', slot % COLS);
        cell.style.setProperty('--r', Math.floor(slot / COLS));
      });
    }

    apply();
    if (reduced) return;

    let timer = null;
    function start() {
      stop();
      timer = window.setInterval(() => {
        slots = fisherYates(slots.slice());
        apply();
      }, SHUFFLE_MS);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    // Only animate when the grid is visible — saves work off-screen.
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.isIntersecting ? start() : stop());
      }, { threshold: 0.2 });
      io.observe(grid);
    } else {
      start();
    }
  });
})();

/* ============================================================
   STATS-VISUAL 3D TILT — cursor-driven parallax on hover
   ============================================================ */
(function () {
  const visuals = document.querySelectorAll('.stats-band__visual');
  if (!visuals.length) return;
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  visuals.forEach((visual) => {
    let raf = 0;
    let pendingX = 0, pendingY = 0;

    function onMove(e) {
      const rect = visual.getBoundingClientRect();
      pendingX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;   // -1 .. 1
      pendingY = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;  // -1 .. 1
      if (!raf) {
        raf = requestAnimationFrame(() => {
          visual.style.setProperty('--tx', pendingX.toFixed(3));
          visual.style.setProperty('--ty', pendingY.toFixed(3));
          raf = 0;
        });
      }
    }
    function onLeave() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      visual.style.setProperty('--tx', 0);
      visual.style.setProperty('--ty', 0);
    }

    visual.addEventListener('mousemove', onMove);
    visual.addEventListener('mouseleave', onLeave);
  });
})();

/* ============================================================
   BUBBLE TEXT — wrap each character so it pops on hover
   ============================================================ */
(function () {
  const targets = document.querySelectorAll('[data-bubble-text]');
  if (!targets.length) return;

  function isWrapped(el) {
    const first = el.firstElementChild;
    return !!(first && first.classList && first.classList.contains('bubble-text__char'));
  }

  function wrap(el) {
    const text = el.textContent;
    el.textContent = '';
    for (const ch of text) {
      const span = document.createElement('span');
      span.className = 'bubble-text__char';
      if (ch === ' ') {
        span.classList.add('bubble-text__char--space');
        span.innerHTML = '&nbsp;';
      } else {
        span.textContent = ch;
      }
      el.appendChild(span);
    }
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WAVE_MS = 5000;     // run a wave every 5s
  const STEP_MS = 70;       // delay between each character popping
  const POP_MS = 360;       // how long each character stays popped

  targets.forEach((el) => {
    let pending = false;
    let waveTimer = null;
    let visible = false;

    function ensure() {
      if (pending || isWrapped(el)) return;
      pending = true;
      queueMicrotask(() => { wrap(el); pending = false; });
    }

    function runWave() {
      const chars = el.querySelectorAll('.bubble-text__char:not(.bubble-text__char--space)');
      chars.forEach((ch, i) => {
        window.setTimeout(() => {
          ch.classList.add('is-popping');
          window.setTimeout(() => ch.classList.remove('is-popping'), POP_MS);
        }, i * STEP_MS);
      });
    }

    function startWave() {
      stopWave();
      if (reduced || !visible) return;
      waveTimer = window.setInterval(runWave, WAVE_MS);
    }
    function stopWave() {
      if (waveTimer) { clearInterval(waveTimer); waveTimer = null; }
    }

    ensure();
    const observer = new MutationObserver(ensure);
    observer.observe(el, { childList: true, characterData: true, subtree: true });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (visible) startWave();
          else stopWave();
        });
      }, { threshold: 0.4 });
      io.observe(el);
    } else {
      visible = true;
      startWave();
    }
  });
})();

/* ============================================================
   CARD STACK — auto-cycle which card is at the front of the deck,
   plus manual click/wheel sliding so users can read each card
   ============================================================ */
(function () {
  const stacks = document.querySelectorAll('.card-stack');
  if (!stacks.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CYCLE_MS = 1500;

  stacks.forEach((stack) => {
    const cards = Array.from(stack.querySelectorAll('.card-stack__card'));
    if (cards.length < 2) return;

    const container = stack.closest('.values-intro__visual') || stack;
    let current = 0;
    let timer = null;
    let hovering = false;
    let visible = false;
    let wheelLock = 0;

    function setActive(idx) {
      current = ((idx % cards.length) + cards.length) % cards.length;
      cards.forEach((card, i) => card.classList.toggle('is-active', i === current));
    }
    function clearActive() {
      cards.forEach((card) => card.classList.remove('is-active'));
    }

    function advance() {
      if (hovering) return;
      setActive(current + 1);
    }

    function restartTimer() {
      if (timer) { clearInterval(timer); timer = null; }
      if (!reduced && visible && !hovering) {
        timer = window.setInterval(advance, CYCLE_MS);
      }
    }

    function start() {
      if (!visible) return;
      if (!hovering) setActive(current);
      restartTimer();
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    // Hover / focus: pause auto-cycle and clear the active flag so the
    // hovered card is the only one forward.
    container.addEventListener('mouseenter', () => { hovering = true; stop(); clearActive(); });
    container.addEventListener('mouseleave', () => { hovering = false; if (visible) start(); });
    container.addEventListener('focusin', () => { hovering = true; stop(); clearActive(); });
    container.addEventListener('focusout', () => { hovering = false; if (visible) start(); });

    // Click any card to jump straight to it.
    cards.forEach((card, idx) => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        setActive(idx);
        restartTimer();
      });
    });

    // Mouse-wheel over the stack slides through cards — feels like a real deck.
    stack.addEventListener('wheel', (e) => {
      const now = Date.now();
      if (now < wheelLock) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 6) return;
      wheelLock = now + 350;
      setActive(current + (delta > 0 ? 1 : -1));
      restartTimer();
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (visible) { start(); }
          else { stop(); clearActive(); }
        });
      }, { threshold: 0.3 });
      io.observe(stack);
    } else {
      visible = true;
      start();
    }
  });
})();

/* ============================================================
   STEP-PROGRESS — auto-cycle through stepped progress markers
   ============================================================ */
(function () {
  const progressLists = document.querySelectorAll('[data-step-progress]');
  if (!progressLists.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEP_MS = 2800;
  const HOLD_END_MS = 2200;

  progressLists.forEach((list) => {
    const items = Array.from(list.querySelectorAll('.step-progress__item'));
    if (items.length < 2) return;

    let current = -1;
    let timer = null;

    function setStep(idx) {
      current = idx;
      const frac = idx / (items.length - 1);
      list.style.setProperty('--step-progress', frac.toFixed(4));
      items.forEach((item, i) => {
        item.classList.toggle('is-active', i === idx);
        item.classList.toggle('is-completed', i < idx);
      });
    }

    function nextDelay() {
      // Hold a little longer once the last step is reached before restarting.
      return current === items.length - 1 ? HOLD_END_MS : STEP_MS;
    }

    function advance() {
      const next = (current + 1) % items.length;
      setStep(next);
      timer = window.setTimeout(advance, nextDelay());
    }

    function start() {
      stop();
      if (current < 0) setStep(0);
      if (reduced) { setStep(items.length - 1); return; }
      timer = window.setTimeout(advance, STEP_MS);
    }
    function stop() {
      if (timer) { clearTimeout(timer); timer = null; }
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.isIntersecting ? start() : stop());
      }, { threshold: 0.3 });
      io.observe(list);
    } else {
      start();
    }
  });
})();

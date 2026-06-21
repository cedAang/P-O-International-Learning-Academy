/* ============================================================
   P&O INTERNATIONAL LEARNING ACADEMY — MAIN.JS
   ============================================================ */

// ─── ACTIVE NAV PAGE ─────────────────────────────────────────
(function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav__link, .mobile-menu__link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    if (!href) return;
    const linkPage = href.split('/').pop();
    if (linkPage === page || (page === '' && linkPage === 'index.html')) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();

// ─── BACK TO TOP (bottom-right floating scroll-up button) ────
(function initBackToTop() {
  if (document.querySelector('.back-to-top')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `
    <span class="back-to-top__ring" aria-hidden="true">
      <svg class="back-to-top__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="6" y1="4" x2="18" y2="4"/>
        <polyline points="7 12 12 7 17 12"/>
        <line x1="12" y1="7" x2="12" y2="20"/>
      </svg>
    </span>
    <span class="back-to-top__label" data-i18n="backtotop.label" aria-hidden="true">Back to top</span>
  `;
  document.body.appendChild(btn);

  const SHOW_AFTER = 480;
  let ticking = false;

  const update = () => {
    btn.classList.toggle('is-visible', window.scrollY > SHOW_AFTER);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: reduced ? 'auto' : 'smooth'
    });
  });

  update();
})();

// ─── SHARE FAB (bottom-left floating share button) ───────────
(function initShareFab() {
  if (document.querySelector('.share-fab')) return;

  const FB_URL = 'https://www.facebook.com/pointernationallearningacademy';
  const shareUrl = window.location.href;
  const shareTitle = document.title || 'P&O International Learning Academy';
  const shareText = encodeURIComponent(shareTitle);
  const u = encodeURIComponent(shareUrl);

  const options = [
    {
      key: 'facebook', label: 'Share on Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
    },
    {
      key: 'whatsapp', label: 'Share on WhatsApp',
      href: `https://api.whatsapp.com/send?text=${shareText}%20${u}`,
      svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1s-.5-.2-.7.2c-.2.3-.8 1-1 1.2-.2.2-.4.2-.7 0-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5C9.8 9 9.2 7.6 9 7c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6 0 1.5 1.1 3 1.3 3.2.2.2 2.2 3.3 5.3 4.6 2.5 1 3 .8 3.6.8.5 0 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4M12.1 2A10 10 0 0 0 2.1 12c0 1.7.5 3.4 1.3 4.9L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2A10 10 0 0 0 22 11.8 10 10 0 0 0 12.1 2"/></svg>'
    },
    {
      key: 'twitter', label: 'Share on X (Twitter)',
      href: `https://twitter.com/intent/tweet?url=${u}&text=${shareText}`,
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
    },
    {
      key: 'email', label: 'Share via Email',
      href: `mailto:?subject=${shareText}&body=${shareText}%0A%0A${u}`,
      svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
    },
    {
      key: 'copy', label: 'Copy link',
      href: '#', isCopy: true,
      svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
    }
  ];

  const fab = document.createElement('div');
  fab.className = 'share-fab';
  fab.setAttribute('data-share-fab', '');
  fab.innerHTML = `
    <div class="share-fab__menu" role="menu" aria-label="Share this page">
      ${options.map(o => `
        <a class="share-fab__option" data-share="${o.key}" role="menuitem"
           href="${o.href}" aria-label="${o.label}"
           ${o.isCopy ? '' : 'target="_blank" rel="noopener noreferrer"'}>
          ${o.svg}
        </a>
      `).join('')}
    </div>
    <button class="share-fab__btn" type="button" aria-label="Share this page" aria-expanded="false">
      <svg class="share-fab__svg share-fab__svg--share" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 18C4 10 9 5 19 4"/>
        <polyline points="13 2 19 4 17 10"/>
      </svg>
      <svg class="share-fab__svg share-fab__svg--close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
    <span class="share-fab__label" aria-hidden="true">SHARE</span>
  `;
  document.body.appendChild(fab);

  const btn = fab.querySelector('.share-fab__btn');
  const copyBtn = fab.querySelector('[data-share="copy"]');

  const close = () => {
    fab.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  };
  const toggle = () => {
    const open = fab.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', toggle);

  // Click-outside / Esc closes the menu
  document.addEventListener('click', (e) => {
    if (!fab.contains(e.target)) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  // Copy link handler
  if (copyBtn) {
    copyBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(shareUrl);
      } catch (_) {
        // Fallback: select + execCommand
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
      }
      copyBtn.classList.add('share-fab__option--copied');
      const original = copyBtn.getAttribute('aria-label');
      copyBtn.setAttribute('aria-label', 'Link copied');
      window.setTimeout(() => {
        copyBtn.classList.remove('share-fab__option--copied');
        copyBtn.setAttribute('aria-label', original);
      }, 1500);
    });
  }

  // Close the menu after a share is initiated (the new tab opens, our tab keeps the menu)
  fab.querySelectorAll('a.share-fab__option').forEach((a) => {
    if (a.dataset.share === 'copy') return;
    a.addEventListener('click', () => window.setTimeout(close, 200));
  });

  // Use the FB URL constant to avoid an unused warning (the Facebook icon uses sharer.php)
  void FB_URL;

  // Flip SHARE label white whenever the FAB sits over a dark-background section.
  // The observer treats the bottom strip of the viewport (where the FAB lives)
  // as the only intersection zone — when any of the listed dark sections is in
  // that strip, add `share-fab--on-dark` to the FAB.
  const darkSelectors = [
    '.hero',
    '.page-hero',
    '.shuffle-section',
    '.mission',
    '.admissions-cta',
    '.footer',
    '.footer__top',
    '.footer__bottom',
    '.info-band',
    '.staff-hero',
    '.page-section--forest'
  ];
  const darkEls = document.querySelectorAll(darkSelectors.join(','));
  if (darkEls.length && 'IntersectionObserver' in window) {
    const overlapping = new Set();
    const ioDark = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) overlapping.add(entry.target);
        else overlapping.delete(entry.target);
      });
      fab.classList.toggle('share-fab--on-dark', overlapping.size > 0);
    }, {
      // Only the bottom ~22% of the viewport counts — where the FAB lives.
      rootMargin: '-78% 0px 0px 0px'
    });
    darkEls.forEach((el) => ioDark.observe(el));
  }
})();

// ─── SCROLL PROGRESS BAR ─────────────────────────────────────
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    progressBar.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

// ─── MOBILE MENU TOGGLE ──────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  const openMenu = () => {
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.hidden = false;
    mobileMenu.querySelector('a')?.focus();
  };
  const closeMenu = () => {
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  };

  hamburger.addEventListener('click', () => {
    hamburger.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      hamburger.focus();
    }
  });
}

// ─── DROPDOWN KEYBOARD NAVIGATION ────────────────────────────
document.querySelectorAll('.main-nav__item--dropdown').forEach(item => {
  const trigger = item.querySelector('.main-nav__link');
  const dropdown = item.querySelector('.dropdown');
  const links = dropdown ? Array.from(dropdown.querySelectorAll('.dropdown__link')) : [];
  if (!trigger || !dropdown) return;

  trigger.setAttribute('aria-haspopup', 'true');
  trigger.setAttribute('aria-expanded', 'false');

  const open = () => {
    trigger.setAttribute('aria-expanded', 'true');
    item.setAttribute('data-open', 'true');
  };
  const close = () => {
    trigger.setAttribute('aria-expanded', 'false');
    item.removeAttribute('data-open');
  };

  item.addEventListener('mouseenter', open);
  item.addEventListener('mouseleave', close);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      open();
      links[0]?.focus();
    }
  });

  links.forEach((link, i) => {
    link.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); links[i + 1]?.focus(); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); i === 0 ? trigger.focus() : links[i - 1]?.focus(); }
      if (e.key === 'Escape')    { close(); trigger.focus(); }
      if (e.key === 'Tab' && i === links.length - 1 && !e.shiftKey) close();
    });
  });
});

// ─── MEGA PANEL KEYBOARD NAVIGATION ──────────────────────────
document.querySelectorAll('.main-nav__item--mega').forEach(item => {
  const trigger = item.querySelector('.main-nav__link');
  const panel   = item.querySelector('.mega-panel');
  const links   = panel ? Array.from(panel.querySelectorAll('.mega-link')) : [];
  if (!trigger || !panel) return;

  trigger.setAttribute('aria-haspopup', 'true');
  trigger.setAttribute('aria-expanded', 'false');

  const open  = () => { trigger.setAttribute('aria-expanded', 'true');  item.setAttribute('data-open', 'true'); };
  const close = () => { trigger.setAttribute('aria-expanded', 'false'); item.removeAttribute('data-open'); };

  item.addEventListener('mouseenter', open);
  item.addEventListener('mouseleave', close);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault(); open(); links[0]?.focus();
    }
  });
  links.forEach((link, i) => {
    link.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); links[i + 1]?.focus(); }
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); i === 0 ? trigger.focus() : links[i - 1]?.focus(); }
      if (e.key === 'Escape')  { close(); trigger.focus(); }
      if (e.key === 'Tab' && i === links.length - 1 && !e.shiftKey) close();
    });
  });
});

// Close mega panels on click outside
document.addEventListener('click', (e) => {
  document.querySelectorAll('.main-nav__item--mega[data-open="true"]').forEach(item => {
    if (!item.contains(e.target)) {
      item.removeAttribute('data-open');
      item.querySelector('.main-nav__link')?.setAttribute('aria-expanded', 'false');
    }
  });
});

// ─── STICKY HEADER SHADOW ────────────────────────────────────
const header = document.querySelector('.header');
if (header) {
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;';
  document.body.prepend(sentinel);
  new IntersectionObserver(
    ([entry]) => { header.style.boxShadow = entry.isIntersecting ? 'none' : '0 2px 12px rgba(0,0,0,0.12)'; },
    { rootMargin: '-1px 0px 0px 0px', threshold: [1] }
  ).observe(sentinel);
}

// ─── SMOOTH SCROLL (offset for sticky header) ────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = (document.querySelector('.header')?.offsetHeight ?? 0) +
                   (document.querySelector('.utility-bar')?.offsetHeight ?? 0) + 16;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});

// ─── GALLERY CAROUSEL — Swipe Carousel pattern ───────────────
(function initGallery() {
  const track    = document.getElementById('gallery-track');
  const prevBtn  = document.getElementById('gallery-prev');
  const nextBtn  = document.getElementById('gallery-next');
  const liveEl   = document.getElementById('gallery-live');
  const dotsWrap = document.getElementById('gallery-dots');
  if (!track || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const slides = Array.from(track.querySelectorAll('.gallery__slide'));
  const total  = slides.length;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build dots
  const dots = slides.map((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'gallery__dot';
    btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
    btn.addEventListener('click', () => goTo(i));
    dotsWrap?.appendChild(btn);
    return btn;
  });

  const getSlideWidth = () => {
    const slide = slides[0];
    if (!slide) return 0;
    return slide.offsetWidth + (parseFloat(getComputedStyle(track).gap) || 16);
  };
  const getVisible = () => Math.max(1, Math.round(track.parentElement.offsetWidth / getSlideWidth()));

  let dragOffset = 0;
  let isDragging = false;

  const applyTransform = () => {
    const base = -currentIndex * getSlideWidth();
    track.style.transform = `translate3d(${base + dragOffset}px, 0, 0)`;
  };

  const goTo = (idx) => {
    const visible  = getVisible();
    const maxIndex = Math.max(0, total - visible);
    currentIndex = Math.min(Math.max(idx, 0), maxIndex);
    dragOffset = 0;
    track.classList.remove('is-dragging');
    applyTransform();
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
    prevBtn.style.opacity = prevBtn.disabled ? '0.35' : '1';
    nextBtn.style.opacity = nextBtn.disabled ? '0.35' : '1';
    dots.forEach((d, i) => d.classList.toggle('is-active', i === currentIndex));
    if (liveEl) liveEl.textContent = `Slide ${currentIndex + 1} of ${total}`;
  };

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));
  window.addEventListener('resize', () => goTo(currentIndex), { passive: true });
  goTo(0);

  // ─── Pointer drag (works for mouse + touch) ─────────
  const DRAG_BUFFER = 50;
  let pointerStartX = 0;
  let pointerActive = false;

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // Don't hijack pointerdown on interactive controls (play button etc.)
    if (e.target.closest('button, a, video')) return;
    pointerActive = true;
    isDragging = false;
    pointerStartX = e.clientX;
    dragOffset = 0;
    try { track.setPointerCapture(e.pointerId); } catch (_) {}
    // NOTE: `is-dragging` is added only once real movement is detected
    // (in onPointerMove) so a tap/click still reaches children like
    // the gallery play button.
  };

  const onPointerMove = (e) => {
    if (!pointerActive) return;
    const delta = e.clientX - pointerStartX;
    if (!isDragging && Math.abs(delta) > 5) {
      isDragging = true;
      track.classList.add('is-dragging');
    }
    if (!isDragging) return;
    dragOffset = delta;
    applyTransform();
  };

  const onPointerUp = (e) => {
    if (!pointerActive) return;
    pointerActive = false;
    track.classList.remove('is-dragging');
    if (track.hasPointerCapture && track.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }
    const delta = dragOffset;
    dragOffset = 0;
    if (delta <= -DRAG_BUFFER) goTo(currentIndex + 1);
    else if (delta >= DRAG_BUFFER) goTo(currentIndex - 1);
    else applyTransform();
    // Reset drag flag after the current event loop so click handlers below can read it.
    window.setTimeout(() => { isDragging = false; }, 0);
  };

  track.addEventListener('pointerdown', onPointerDown);
  track.addEventListener('pointermove', onPointerMove);
  track.addEventListener('pointerup', onPointerUp);
  track.addEventListener('pointercancel', onPointerUp);

  // Swallow click on slides that happens at the end of a drag (so users
  // who drag don't accidentally trigger the video-play link/button).
  track.addEventListener('click', (e) => {
    if (isDragging) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  // Autoplay
  if (!prefersReducedMotion) {
    let autoplay = null;
    const startAutoplay = () => {
      stopAutoplay();
      autoplay = setInterval(() => {
        const visible  = getVisible();
        const maxIndex = Math.max(0, total - visible);
        goTo(currentIndex < maxIndex ? currentIndex + 1 : 0);
      }, 4000);
    };
    const stopAutoplay = () => { clearInterval(autoplay); autoplay = null; };

    const carousel = track.parentElement;
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    carousel.addEventListener('focusout', (e) => {
      if (!carousel.contains(e.relatedTarget)) startAutoplay();
    });

    // Pause when not in viewport
    new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? startAutoplay() : stopAutoplay(); },
      { threshold: 0.25 }
    ).observe(carousel);

    document.addEventListener('visibilitychange', () => {
      document.hidden ? stopAutoplay() : startAutoplay();
    });

    startAutoplay();
  }
})();

// ─── VIDEO PLAY BUTTONS ───────────────────────────────────────
document.querySelectorAll('.gallery__slide--video').forEach(slide => {
  const video   = slide.querySelector('.gallery__video');
  const playBtn = slide.querySelector('.gallery__play-btn');
  if (!video || !playBtn) return;
  const togglePlay = () => {
    if (video.paused) {
      video.play();
      playBtn.style.opacity = '0';
      playBtn.setAttribute('aria-label', 'Pause video');
    } else {
      video.pause();
      playBtn.style.opacity = '1';
      playBtn.setAttribute('aria-label', 'Play video');
    }
  };
  playBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
  video.addEventListener('click', togglePlay);
  video.addEventListener('ended', () => {
    playBtn.style.opacity = '1';
    playBtn.setAttribute('aria-label', 'Play video');
  });
});

// ─── CONTACT MODAL ───────────────────────────────────────────
const contactModal   = document.getElementById('contact-modal');
const modalBackdrop  = document.getElementById('modal-backdrop');
const modalClose     = document.getElementById('modal-close');
const chatFab        = document.getElementById('chat-fab');

let lastFocusedEl = null;

const openModal = () => {
  if (!contactModal) return;
  lastFocusedEl = document.activeElement;
  contactModal.hidden  = false;
  modalBackdrop.hidden = false;
  requestAnimationFrame(() => {
    contactModal.classList.add('is-open');
    modalBackdrop.classList.add('is-open');
  });
  modalClose?.focus();
  document.body.style.overflow = 'hidden';
};
const closeModal = () => {
  if (!contactModal) return;
  contactModal.classList.remove('is-open');
  modalBackdrop.classList.remove('is-open');
  setTimeout(() => {
    contactModal.hidden  = true;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    lastFocusedEl?.focus();
  }, 250);
};

chatFab?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && contactModal && !contactModal.hidden) closeModal();
});

// Focus trap inside modal
contactModal?.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusable = Array.from(contactModal.querySelectorAll(
    'button, a[href], input, [tabindex]:not([tabindex="-1"])'
  )).filter(el => !el.disabled);
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  if (!e.shiftKey && document.activeElement === last)  { e.preventDefault(); first.focus(); }
});

// ─── SCROLL REVEAL ───────────────────────────────────────────
// Handled by animations.js via Motion's inView.
// Reduced-motion fallback: show everything immediately.
(function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-reveal], [data-stagger]').forEach(el => {
      el.classList.add('is-visible');
    });
  }
})();

// ─── STATS COUNTER ANIMATION ─────────────────────────────────
(function initCounters() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const statEls = document.querySelectorAll('.stat__number[data-count]');
  if (!statEls.length || prefersReducedMotion) return;

  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => obs.observe(el));
})();

// ─── FAQ ACCORDION ───────────────────────────────────────────
document.querySelectorAll('.faq__trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.faq__item');
    const isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.faq__item.is-open').forEach(el => el.classList.remove('is-open'));
    if (!isOpen) item.classList.add('is-open');
  });
});

// ─── HERO PARALLAX ───────────────────────────────────────────
(function initParallax() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroBg = document.querySelector('.hero__bg');
  if (!heroBg || prefersReducedMotion) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.3}px)`;
    }
  }, { passive: true });
})();

/* ==========================================================================
   Motion & Interaction Engine
   Respects prefers-reduced-motion; GPU-accelerated transforms only.
   ========================================================================== */

const prefersReduced = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    bar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

export function initScrollReveals() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;

  if (prefersReduced() || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((el) => observer.observe(el));
}

export function initSpotlightCards() {
  if (prefersReduced() || !window.matchMedia('(pointer: fine)').matches) return;

  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}

export function initCustomCursor() {
  if (prefersReduced() || !window.matchMedia('(pointer: fine)').matches) return;

  const aura = document.getElementById('cursorAura');
  const ring = document.getElementById('cursorRing');
  const dot = document.getElementById('cursorDot');
  if (!aura || !ring || !dot) return;

  document.body.classList.add('has-custom-cursor');

  let tx = -100;
  let ty = -100;
  let rx = -100;
  let ry = -100;
  let ax = -100;
  let ay = -100;
  let rafId = null;

  const INTERACTIVE_SELECTOR =
    'a, button, [role="tab"], [role="button"], .skill-chip, .project-card, .profile-card, .cert-card, .achievement-card, .timeline-card';
  const TEXT_SELECTOR = 'input, textarea, [contenteditable="true"]';

  const tick = () => {
    rx += (tx - rx) * 0.18;
    ry += (ty - ry) * 0.18;
    ax += (tx - ax) * 0.08;
    ay += (ty - ay) * 0.08;

    dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    aura.style.transform = `translate3d(${ax - 230}px, ${ay - 230}px, 0)`;

    if (Math.abs(tx - rx) > 0.1 || Math.abs(ty - ry) > 0.1 || Math.abs(tx - ax) > 0.25 || Math.abs(ty - ay) > 0.25) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  const ensureLoop = () => {
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX;
    ty = e.clientY;
    document.body.classList.add('cursor-visible');

    const isText = Boolean(e.target.closest(TEXT_SELECTOR));
    document.body.classList.toggle('cursor-text', isText);
    document.body.classList.toggle('cursor-hover', !isText && Boolean(e.target.closest(INTERACTIVE_SELECTOR)));
    ensureLoop();
  });

  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    document.body.classList.add('cursor-down');

    const ripple = document.createElement('span');
    ripple.className = 'cursor-ripple';
    ripple.style.setProperty('--rx', `${e.clientX}px`);
    ripple.style.setProperty('--ry', `${e.clientY}px`);
    document.body.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });

  document.addEventListener('pointerup', () => {
    document.body.classList.remove('cursor-down');
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-visible', 'cursor-hover', 'cursor-down');
  });
}

export function initCountUps() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  if (prefersReduced() || !('IntersectionObserver' in window)) {
    counters.forEach((el) => {
      el.textContent = `${el.dataset.countTo}${el.dataset.suffix || ''}`;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.countTo, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(eased * target)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

export function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navLinksWrap = document.getElementById('navLinksWrap');
  const indicator = document.getElementById('navIndicator');
  const desktopLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-drawer-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const moveIndicator = (activeEl) => {
    if (!indicator || !navLinksWrap || !activeEl) return;
    const wrapRect = navLinksWrap.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();
    if (linkRect.width === 0) {
      indicator.style.opacity = '0';
      return;
    }
    indicator.style.opacity = '1';
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${linkRect.left - wrapRect.left}px)`;
  };

  let currentId = 'home';
  const setActive = (id) => {
    currentId = id;
    let activeDesktop = null;
    desktopLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', match);
      if (match) activeDesktop = link;
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
    moveIndicator(activeDesktop);
  };

  const onScroll = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);

    const probe = window.scrollY + Math.min(260, window.innerHeight * 0.34);
    let found = sections[0]?.id || 'home';
    for (const section of sections) {
      if (probe >= section.offsetTop) found = section.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      found = sections[sections.length - 1]?.id || found;
    }
    if (found !== currentId) setActive(found);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    const activeDesktop = desktopLinks.find((l) => l.classList.contains('active'));
    moveIndicator(activeDesktop);
  });

  // Initial placement after fonts settle
  requestAnimationFrame(() => setActive('home'));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const activeDesktop = desktopLinks.find((l) => l.classList.contains('active'));
      moveIndicator(activeDesktop);
    });
  }
}

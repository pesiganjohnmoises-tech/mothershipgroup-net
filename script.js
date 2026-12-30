(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsObserver = 'IntersectionObserver' in window;
  const motionOK = !reduceMotion && supportsObserver;

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  let menuOpen = false;

  const setMenu = (open, returnFocus) => {
    if (!menuToggle || !mobileNav) return;
    menuOpen = open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.classList.toggle('is-open', open);
    if (returnFocus) menuToggle.focus();
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      setMenu(!menuOpen, false);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false, false));
    });

    document.addEventListener('click', (event) => {
      if (menuOpen && !mobileNav.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenu(false, false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenu(false, true);
      }
    });

    const desktop = window.matchMedia('(min-width: 940px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMenu(false, false);
    };

    if (desktop.addEventListener) {
      desktop.addEventListener('change', closeOnDesktop);
    } else if (desktop.addListener) {
      desktop.addListener(closeOnDesktop);
    }
  }

  /* ------------------------------------------------------------------
     Service ticker control
     ------------------------------------------------------------------ */
  const ticker = document.querySelector('.ticker');
  const tickerToggle = document.querySelector('.ticker__toggle');
  const tickerTrack = ticker ? ticker.querySelector('.ticker__track') : null;

  if (ticker && tickerToggle && !reduceMotion) {
    ticker.classList.add('is-controllable');
    tickerToggle.hidden = false;

    const setTickerLabel = (label) => tickerToggle.setAttribute('aria-label', label);

    tickerToggle.addEventListener('click', () => {
      if (ticker.classList.contains('is-finished')) {
        ticker.classList.remove('is-finished', 'is-paused');
        ticker.classList.add('is-replaying');
        void ticker.offsetWidth;
        ticker.classList.remove('is-replaying');
        setTickerLabel('Pause service ticker');
        return;
      }

      const paused = ticker.classList.toggle('is-paused');
      setTickerLabel(paused ? 'Play service ticker' : 'Pause service ticker');
    });

    if (tickerTrack) {
      tickerTrack.addEventListener('animationend', (event) => {
        if (event.animationName !== 'ticker-scroll') return;
        ticker.classList.remove('is-paused');
        ticker.classList.add('is-finished');
        setTickerLabel('Replay service ticker');
      });
    }
  }

  /* ------------------------------------------------------------------
     Pause continuous animations while they are off-screen
     ------------------------------------------------------------------ */
  const hero = document.querySelector('.hero');
  const visibilityTargets = [hero, ticker].filter(Boolean);

  if (supportsObserver && !reduceMotion && visibilityTargets.length) {
    const visibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
      });
    }, { threshold: 0.01 });

    visibilityTargets.forEach((target) => visibilityObserver.observe(target));
  }

  /* ------------------------------------------------------------------
     Header state + active nav link
     ------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let scrollTicking = false;

  const updateOnScroll = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle('is-scrolled', y > 12);
    }

    if (!navSections.length) return;

    const line = (header ? header.offsetHeight : 0) + 150;
    let currentId = '';

    for (const section of navSections) {
      if (section.getBoundingClientRect().top <= line) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const active = currentId !== '' && link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateOnScroll();

  /* ------------------------------------------------------------------
     Scroll reveals + route drawing
     ------------------------------------------------------------------ */
  if (motionOK) {
    root.classList.add('motion-ready');

    const revealItems = document.querySelectorAll('.reveal');
    if (revealItems.length) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -8% 0px',
      });

      revealItems.forEach((item) => revealObserver.observe(item));
    }

    const route = document.querySelector('[data-route]');
    if (route) {
      const routeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.disconnect();
        });
      }, {
        threshold: 0.25,
        rootMargin: '0px 0px -6% 0px',
      });

      routeObserver.observe(route);
    }
  }
})();

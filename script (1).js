/* =============================================
   ARYAN GAUR — PORTFOLIO
   script.js — All Interactions
   Theme: Crimson Noir
   ============================================= */

(function () {
  'use strict';

  /* ── CUSTOM CURSOR ── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');

  if (cursor && cursorRing) {
    let mx = -100, my = -100, rx = -100, ry = -100;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    (function animateRing() {
      rx += (mx - rx) * 0.13;
      ry += (my - ry) * 0.13;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top  = ry + 'px';
      requestAnimationFrame(animateRing);
    })();

    document.querySelectorAll(
      'a, button, .project-card, .skill-card, .edu-card, .ach-item, .contact-link, .stat-block, .exp-item, .lor-card, .cert-card, .gal-item'
    ).forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
  }

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (!nav) return;
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(6,6,6,0.99)';
      nav.classList.add('scrolled');
    } else {
      nav.style.background = 'rgba(10,10,10,0.97)';
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ── MOBILE MENU ── */
  const menuBtn    = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.remove('open');
    menuBtn.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuBtn.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    document.querySelectorAll('.mm-link').forEach(l => l.addEventListener('click', closeMenu));
  }

  /* ── SCROLL REVEAL ── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.closest('.hero')) {
        entry.target.style.animationPlayState = 'running';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal-up').forEach(el => {
    if (!el.closest('.hero')) {
      el.style.animationPlayState = 'paused';
      revealObserver.observe(el);
    }
  });

  /* ── ACTIVE NAV ── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  sections.forEach(sec => {
    new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => {
            const isActive = a.getAttribute('href') === '#' + entry.target.id;
            a.style.color  = isActive ? 'var(--red)' : '';
            a.classList.toggle('active', isActive);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' }).observe(sec);
  });

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 54,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ── PROJECT CARD TILT ── */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width  / 2) / rect.width;
      const dy = (e.clientY - rect.top  - rect.height / 2) / rect.height;
      card.style.transform = `perspective(700px) rotateY(${dx * 3}deg) rotateX(${-dy * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ── STAT COUNTER ANIMATION ── */
  function animateCounter(el, target, suffix, decimals) {
    const duration = 1400;
    const startTime = performance.now();
    (function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = decimals
        ? (eased * target).toFixed(decimals) + suffix
        : Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    })(performance.now());
  }

  document.querySelectorAll('.stat-num').forEach(el => {
    new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const text = el.textContent.trim();
        if (text === '8.94') animateCounter(el, 8.94, '', 2);
        if (text === '8×')   animateCounter(el, 8,    '×', 0);
      });
    }, { threshold: 0.6 }).observe(el);
  });

  /* ── MARQUEE PAUSE ON HOVER ── */
  const strip = document.querySelector('.strip-inner');
  if (strip) {
    strip.addEventListener('mouseenter', () => { strip.style.animationPlayState = 'paused'; });
    strip.addEventListener('mouseleave', () => { strip.style.animationPlayState = 'running'; });
  }

  /* ── LOR HORIZONTAL SCROLL ── */
  const lorTrack = document.getElementById('lorTrack');
  const lorLeft  = document.getElementById('lorLeft');
  const lorRight = document.getElementById('lorRight');
  const lorDots  = document.getElementById('lorDots');

  if (lorTrack) {
    const cards = lorTrack.querySelectorAll('.lor-card');
    const cardW = () => {
      const c = lorTrack.querySelector('.lor-card');
      return c ? c.offsetWidth + 16 : 376;
    };

    // Build dots
    if (lorDots) {
      cards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'lor-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => {
          lorTrack.scrollTo({ left: i * cardW(), behavior: 'smooth' });
        });
        lorDots.appendChild(dot);
      });
    }

    function updateDots() {
      if (!lorDots) return;
      const idx = Math.round(lorTrack.scrollLeft / cardW());
      lorDots.querySelectorAll('.lor-dot').forEach((d, i) => {
        d.classList.toggle('active', i === idx);
      });
    }

    lorTrack.addEventListener('scroll', updateDots, { passive: true });

    if (lorLeft) {
      lorLeft.addEventListener('click', () => {
        lorTrack.scrollBy({ left: -cardW(), behavior: 'smooth' });
      });
    }
    if (lorRight) {
      lorRight.addEventListener('click', () => {
        lorTrack.scrollBy({ left: cardW(), behavior: 'smooth' });
      });
    }

    /* Touch/drag swipe for LOR */
    let startX = 0, isDragging = false;
    lorTrack.addEventListener('mousedown', (e) => {
      startX = e.clientX;
      isDragging = true;
      lorTrack.style.cursor = 'grabbing';
    });
    document.addEventListener('mouseup', () => {
      isDragging = false;
      lorTrack.style.cursor = '';
    });
    lorTrack.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      lorTrack.scrollLeft -= (e.clientX - startX) * 1.2;
      startX = e.clientX;
    });
  }

  /* ── GALLERY: caption on mobile tap ── */
  document.querySelectorAll('.gal-item').forEach(item => {
    item.addEventListener('click', () => {
      const inner = item.querySelector('.gal-inner-text');
      if (!inner) return;
      const isVisible = inner.style.opacity === '1';
      inner.style.opacity = isVisible ? '0' : '1';
    });
  });

  /* ── HERO PARALLAX ── */
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    if (!hero) return;
    const scrolled = window.scrollY;
    const scanline = hero.querySelector('.hero-scanline');
    if (scanline) {
      scanline.style.transform = `translateY(${scrolled * 0.08}px)`;
    }
  }, { passive: true });

})();

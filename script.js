/* ============================================
   Ireland Travel — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Burger Menu ---------- */
  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('navMenu');

  burger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    burger.classList.toggle('active');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      burger.classList.remove('active');
    });
  });

  /* ---------- Nav Scroll ---------- */
  const nav = document.querySelector('.nav');
  const heroSection = document.getElementById('hero');

  const handleScroll = () => {
    const scrolled = window.scrollY > 80;
    nav.classList.toggle('scrolled', scrolled);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- Scroll Reveal ---------- */
  const revealElements = () => {
    const selectors = [
      '.overline', '.about__text', '.about__card',
      '.direction-card', '.gallery__item',
      '.route__step', '.cta__content h2', '.cta__content p', '.cta__content .btn'
    ];

    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        if (!el.closest('.reveal') && !el.classList.contains('reveal')) {
          el.classList.add('reveal');
        }
      });
    });

    document.querySelectorAll('.about__grid, .directions__grid, .gallery__grid, .route__timeline').forEach(el => {
      el.classList.add('reveal-stagger');
    });
  };

  revealElements();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ---------- Smooth Scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

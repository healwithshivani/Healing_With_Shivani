/**
 * Minimal scripts for Shivani Shukla portfolio
 * - Smooth scroll for in-page links
 * - Gentle fade-in when sections scroll into view
 */

(function () {
  'use strict';

  // On mobile viewport, start with nav menu closed (desktop keeps details open for visible nav)
  (function initMobileNav() {
    var details = document.getElementById('nav-details');
    if (details && window.matchMedia('(max-width: 768px)').matches) {
      details.removeAttribute('open');
    }
  })();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile nav menu after clicking a link
        var navDetails = document.getElementById('nav-details');
        if (navDetails && navDetails.open) navDetails.removeAttribute('open');
      }
    });
  });

  // Fade-in sections when they enter the viewport (trigger a bit early so animation is visible)
  var sections = document.querySelectorAll('.section');
  var observerOptions = { rootMargin: '0px 0px -80px 0px', threshold: 0.05 };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  sections.forEach(function (section) {
    observer.observe(section);
  });

  // Testimonials carousel: prev/next buttons (no auto-scroll)
  var carousel = document.getElementById('testimonials-carousel');
  if (carousel) {
    var track = carousel.querySelector('.testimonials-track');
    var prevBtn = carousel.querySelector('.carousel-btn--prev');
    var nextBtn = carousel.querySelector('.carousel-btn--next');
    if (track && (prevBtn || nextBtn)) {
      var card = track.querySelector('.testimonial-card');
      var gap = 20;
      var cardWidth = card ? card.offsetWidth + gap : 340;

      function scrollCarousel(direction) {
        var maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 0) return;
        var delta = direction === 'next' ? cardWidth : -cardWidth;
        var next = Math.max(0, Math.min(track.scrollLeft + delta, maxScroll));
        track.scrollTo({ left: next, behavior: 'smooth' });
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { scrollCarousel('prev'); });
      if (nextBtn) nextBtn.addEventListener('click', function () { scrollCarousel('next'); });
    }
  }
})();

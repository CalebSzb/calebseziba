/* ==========================================================================
   Caleb Seziba — Portfolio
   Small, dependency-free enhancements on top of Bootstrap:
   - navbar state on scroll
   - scroll-reveal animations
   - back-to-top button
   - close the mobile menu after choosing a link
   ========================================================================== */
(function () {
  'use strict';

  var nav = document.getElementById('mainNav');
  var toTop = document.getElementById('toTop');
  var menu = document.getElementById('navMenu');

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Navbar background + back-to-top visibility (throttled with rAF) */
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('show', y > 600);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* Scroll-reveal */
  var items = document.querySelectorAll('.reveal');
  items.forEach(function (el) {
    var delay = el.getAttribute('data-delay');
    if (delay) el.style.setProperty('--delay', delay + 'ms');
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* Collapse the mobile menu after a link is tapped */
  if (menu && window.bootstrap) {
    menu.querySelectorAll('a.nav-link, a.btn').forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu.classList.contains('show')) {
          window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });
  }
})();

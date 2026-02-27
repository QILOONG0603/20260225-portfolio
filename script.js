/**
 * PORTFOLIO — script.js
 * Author: Replace Your Name Here
 *
 * Features:
 *   1. Smooth scroll for navigation links
 *   2. Sticky header shadow on scroll
 *   3. Active nav link highlighting based on scroll position
 *   4. Fade-in animation on scroll (Intersection Observer)
 *   5. Works card detail expand / collapse
 *   6. Mobile nav toggle (hamburger menu)
 */

(function () {
  'use strict';

  /* ============================================================
     1. DOM REFERENCES
     ============================================================ */
  const header     = document.querySelector('.site-header');
  const navLinks   = document.querySelectorAll('.nav-link');
  const sections   = document.querySelectorAll('section[id]');
  const fadeEls    = document.querySelectorAll('.fade-in');
  const detailBtns = document.querySelectorAll('.work-detail-btn');
  const navToggle  = document.querySelector('.nav-toggle');
  const siteNav    = document.querySelector('#site-nav');


  /* ============================================================
     2. STICKY HEADER — add shadow class on scroll
     ============================================================ */
  function onScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveNav();
  }

  window.addEventListener('scroll', onScroll, { passive: true });


  /* ============================================================
     3. ACTIVE NAV LINK — highlight based on current section
     ============================================================ */
  function updateActiveNav() {
    const scrollPos = window.scrollY + window.innerHeight / 3;

    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }


  /* ============================================================
     4. SMOOTH SCROLL — for all anchor links
     (CSS scroll-behavior: smooth handles most cases,
      but this ensures consistent cross-browser behavior
      and accounts for the fixed header offset)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      var headerH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
        10
      ) || 70;

      var targetTop = target.getBoundingClientRect().top + window.scrollY - headerH;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });

      /* Close mobile nav if open */
      closeMobileNav();
    });
  });


  /* ============================================================
     5. FADE-IN ANIMATION — Intersection Observer API
     ============================================================ */
  var fadeObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          /* Unobserve once visible so it doesn't re-animate */
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  fadeEls.forEach(function (el) {
    fadeObserver.observe(el);
  });


  /* ============================================================
     6. WORKS DETAIL EXPAND / COLLAPSE
     ============================================================ */
  detailBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card       = this.closest('.work-card');
      var detailArea = card.querySelector('.work-detail');
      var isOpen     = this.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        /* Collapse */
        this.setAttribute('aria-expanded', 'false');
        detailArea.hidden = true;
      } else {
        /* Expand */
        this.setAttribute('aria-expanded', 'true');
        detailArea.hidden = false;

        /* Smooth scroll so expanded content is visible */
        setTimeout(function () {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
      }
    });
  });


  /* ============================================================
     7. MOBILE NAV TOGGLE
     ============================================================ */
  function openMobileNav() {
    navToggle.classList.add('open');
    siteNav.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    navToggle.classList.remove('open');
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = this.classList.contains('open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  /* Close mobile nav on resize to desktop */
  window.addEventListener('resize', function () {
    if (window.innerWidth > 640) {
      closeMobileNav();
    }
  });


  /* ============================================================
     8. INIT — run on page load
     ============================================================ */
  onScroll();   /* Set initial header state and active nav */

}());

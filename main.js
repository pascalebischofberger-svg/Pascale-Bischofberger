/* PB Art Clinic — Main JavaScript */

(function () {
  'use strict';

  // Scroll Reveal (IntersectionObserver)
  var revealElements = document.querySelectorAll('.pbart-reveal, .pbart-reveal-stagger');
  if (revealElements.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealElements.forEach(function (el) { observer.observe(el); });
  }

  // Navbar scroll effect
  var navbar = document.getElementById('navbar');
  if (navbar && !navbar.classList.contains('scrolled')) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // Mobile menu with accessibility
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    function openMenu() {
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', 'Menü schliessen');
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Menü öffnen');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function () {
      if (mobileMenu.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileMenu.querySelectorAll('.mobile-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = navbar ? navbar.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // Sticky Mobile CTA Bar — show on scroll down, hide on scroll up
  var mobileCta = document.getElementById('mobileCta');
  if (mobileCta) {
    var lastScrollY = 0;
    var scrollThreshold = 300;
    window.addEventListener('scroll', function () {
      var currentScrollY = window.scrollY;
      if (currentScrollY > scrollThreshold && currentScrollY > lastScrollY) {
        mobileCta.classList.add('visible');
      } else {
        mobileCta.classList.remove('visible');
      }
      lastScrollY = currentScrollY;
    }, { passive: true });
  }

  // Contact form validation and submission
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      var nameInput = contactForm.querySelector('#name');
      var emailInput = contactForm.querySelector('#email');
      var valid = true;

      // Simple validation
      if (!nameInput.value.trim()) {
        nameInput.style.borderColor = '#ef5350';
        valid = false;
      } else {
        nameInput.style.borderColor = '';
      }

      if (!emailInput.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
        emailInput.style.borderColor = '#ef5350';
        valid = false;
      } else {
        emailInput.style.borderColor = '';
      }

      if (!valid) {
        e.preventDefault();
      }
    });

    // Clear error styling on input
    contactForm.querySelectorAll('.pbart-form__input').forEach(function (input) {
      input.addEventListener('input', function () {
        this.style.borderColor = '';
      });
    });
  }

  // Cookie consent
  var cookieBanner = document.getElementById('cookieConsent');
  if (cookieBanner && !localStorage.getItem('pbart-cookies-accepted')) {
    cookieBanner.classList.add('active');
    var acceptBtn = cookieBanner.querySelector('.pbart-cookie__btn');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        localStorage.setItem('pbart-cookies-accepted', 'true');
        cookieBanner.classList.remove('active');
      });
    }
  }

  // Mobile video optimization — don't load video source on small screens
  if (window.innerWidth < 768) {
    var heroVideo = document.querySelector('.pbart-hero__video');
    if (heroVideo) {
      var sources = heroVideo.querySelectorAll('source');
      sources.forEach(function (source) { source.remove(); });
      heroVideo.load();
    }
  }

})();

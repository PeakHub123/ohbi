/**
 * nav.js — Site navigation: header scroll, dropdown, mobile menu
 * One Health Biotherapeutics Initiative
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* ===== Header scroll shadow ===== */
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 10);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    /* ===== Research dropdown ===== */
    const dropdownToggle = document.querySelector('.nav-dropdown-toggle');
    const dropdownMenu   = document.querySelector('.nav-dropdown-menu');

    if (dropdownToggle && dropdownMenu) {

      function openDropdown() {
        dropdownMenu.classList.add('open');
        dropdownToggle.setAttribute('aria-expanded', 'true');
      }

      function closeDropdown() {
        dropdownMenu.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      }

      function toggleDropdown() {
        if (dropdownMenu.classList.contains('open')) {
          closeDropdown();
        } else {
          openDropdown();
        }
      }

      dropdownToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleDropdown();
      });

      /* Close on outside click */
      document.addEventListener('click', function (e) {
        if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
          closeDropdown();
        }
      });

      /* Close on Escape */
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeDropdown();
          dropdownToggle.focus();
        }
      });

      /* Keyboard navigation inside dropdown */
      dropdownMenu.addEventListener('keydown', function (e) {
        const links = Array.from(dropdownMenu.querySelectorAll('a'));
        const idx   = links.indexOf(document.activeElement);

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          links[(idx + 1) % links.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          links[(idx - 1 + links.length) % links.length].focus();
        } else if (e.key === 'Tab' && !e.shiftKey && idx === links.length - 1) {
          closeDropdown();
        }
      });
    }

    /* ===== Mobile menu ===== */
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    if (mobileBtn && mobileNav) {

      function openMobileMenu() {
        mobileNav.classList.add('open');
        mobileBtn.setAttribute('aria-expanded', 'true');
        mobileBtn.setAttribute('aria-label', 'Close navigation menu');
      }

      function closeMobileMenu() {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Open navigation menu');
      }

      mobileBtn.addEventListener('click', function () {
        if (mobileNav.classList.contains('open')) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      });

      /* Close on Escape */
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
          closeMobileMenu();
          mobileBtn.focus();
        }
      });

      /* Close when a link is clicked */
      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMobileMenu);
      });
    }

    /* ===== Mark current page in nav ===== */
    const currentPath = window.location.pathname.replace(/\/$/, '');
    document.querySelectorAll('.nav-link, .nav-dropdown-menu a, .mobile-nav a').forEach(function (link) {
      const linkPath = new URL(link.href, window.location.origin).pathname.replace(/\/$/, '');
      if (linkPath === currentPath) {
        link.setAttribute('aria-current', 'page');
      }
    });

  });

})();

/**
 * theme.js — Dark / light mode toggle
 * One Health Biotherapeutics Initiative
 *
 * Priority order for initial theme:
 *   1. User's saved preference (localStorage)
 *   2. System prefers-color-scheme
 *   3. Default: light
 *
 * Applies .dark class to <html> immediately (inline in <head>) to
 * avoid a flash of unstyled light content on dark-mode systems.
 * This file is loaded deferred for the toggle button binding.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'ohbi-theme';
  const html = document.documentElement;

  /* --- Determine & apply initial theme --- */
  function getPreference() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    html.classList.toggle('dark', theme === 'dark');
  }

  /* Apply immediately on load */
  applyTheme(getPreference());

  /* --- Toggle function --- */
  function toggleTheme() {
    const current = html.classList.contains('dark') ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
    updateToggleButton(next);
  }

  /* --- Update button aria-label --- */
  function updateToggleButton(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  /* --- Wire up button once DOM is ready --- */
  function init() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', toggleTheme);
    updateToggleButton(getPreference());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* --- React to system preference change (if no saved preference) --- */
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
      updateToggleButton(e.matches ? 'dark' : 'light');
    }
  });

})();

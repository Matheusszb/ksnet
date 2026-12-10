import { initEnergy } from './energy.js';
document.querySelectorAll('[data-year]').forEach(node => {
  node.textContent = new Date().getFullYear();
});

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu() {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  mobileNav.hidden = true;
}
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  mobileNav.hidden = !open;
});
mobileNav?.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    const restoreFocus = mobileNav?.contains(document.activeElement);
    closeMenu();
    if (restoreFocus) menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 1180) closeMenu();
});

document.querySelector('[data-apk-download]')?.addEventListener('click', () => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'apk_download', {
      app_name: 'KS NET ILIMITADA',
      app_version: '5.1.0',
      interaction: 'click'
    });
  }
});

initEnergy();

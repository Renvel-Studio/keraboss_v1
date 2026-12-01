/** Always-visible floating glass pill header + accessible full-screen mobile navigation drawer. */
export function mountHeaderUi(): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');
  if (!header) return;

  let menuOpen = false;

  const setMenuOpen = (open: boolean) => {
    menuOpen = open;
    header.setAttribute('data-menu-open', String(open));
    toggle?.setAttribute('aria-expanded', String(open));
    if (drawer) {
      drawer.setAttribute('data-open', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    }
    document.documentElement.classList.toggle('is-menu-open', open);
    if (!open) toggle?.focus();
  };

  if (toggle && drawer) {
    toggle.addEventListener('click', () => setMenuOpen(!menuOpen));
    drawer.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuOpen) setMenuOpen(false);
    });
    const desktopMedia = window.matchMedia('(min-width: 72rem)');
    desktopMedia.addEventListener('change', (event) => {
      if (event.matches && menuOpen) setMenuOpen(false);
    });
  }

  // Morph into sleek floating glass pill once scrolled past top threshold
  const syncScrolled = () => {
    const scrolled = window.scrollY > 36;
    header.setAttribute('data-header-scrolled', String(scrolled));
  };

  syncScrolled();
  window.addEventListener('scroll', syncScrolled, { passive: true });
  window.addEventListener('resize', syncScrolled, { passive: true });
}

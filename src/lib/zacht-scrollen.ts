// Zacht scrollen (Lenis), alleen op laptops en desktops met muis of trackpad.
// Op telefoons en tablets blijft het scrollen van de browser zelf: daar voelt
// nascrollen onnatuurlijk en botst het met de eigen veerkracht van iOS/Android.
// Bij 'beweging beperken' staat het uit.
import Lenis from 'lenis';

declare global {
  interface Window { __lenis?: Lenis }
}

const muis = matchMedia('(hover: hover) and (pointer: fine)');
const rust = matchMedia('(prefers-reduced-motion: reduce)');

if (muis.matches && !rust.matches) {
  const kop = document.querySelector('header')?.getBoundingClientRect().height ?? 96;
  const lenis = new Lenis({
    lerp: 0.075,          // hoe traag de pagina naloopt: lager is zachter
    wheelMultiplier: 0.9,
    smoothWheel: true,
    autoRaf: true,
  });
  window.__lenis = lenis;

  // Ankerlinks (#werk, #over, #contact) zelf afhandelen: zacht, en stoppen onder de header.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    const id = a?.getAttribute('href')?.slice(1);
    const doel = id ? document.getElementById(id) : null;
    if (!doel) return;
    e.preventDefault();
    const top = doel.getBoundingClientRect().top + window.scrollY - kop;
    lenis.scrollTo(top, { duration: 1.6 });
    history.pushState(null, '', `#${id}`);
  });
}

// Open- en dichtklappen van <details>-blokken (werk, reviews).
//
// 1. Soepel: de hoogte schuift mee met dezelfde uitlopende curve als de rest van de site.
// 2. Altijd bovenaan: een geopend blok komt met zijn bovenkant net onder de sticky header.
//    Dat doen we zelf, omdat browsers verschillen: Chrome houdt het beeld vast als een blok
//    erboven dichtklapt (scroll-anchoring), Safari niet. Daar belandde je dan op een
//    willekeurige plek.
// Bij 'beweging beperken' klapt alles direct en springt de pagina zonder glijden.

const UIT = 'cubic-bezier(0.19, 1, 0.22, 1)'; // expo-out, ook --ease-uit in BaseLayout
const INUIT = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
const LUCHT = 12; // px tussen header en bovenkant blok

function afstand(d: HTMLElement) {
  const kop = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
  return d.getBoundingClientRect().top - kop - LUCHT;
}

function naarBoven(d: HTMLElement, glijden: boolean) {
  const verschil = afstand(d);
  if (Math.abs(verschil) < 2) return;
  const doel = Math.max(0, window.scrollY + verschil);
  // Met zacht scrollen (laptop) via Lenis, anders vechten twee scrollers.
  if (window.__lenis) window.__lenis.scrollTo(doel, { immediate: !glijden, duration: 1.2, force: true });
  else window.scrollTo({ top: doel, behavior: glijden ? 'smooth' : 'instant' });
}

// Raakt de lezer het scherm of het wiel aan, dan stuurt de pagina niet meer bij.
let lezerScrolt = false;
for (const ev of ['touchstart', 'wheel', 'keydown'] as const) {
  addEventListener(ev, () => { lezerScrolt = true; }, { passive: true, capture: true });
}

export function soepelOpenklappen(selector: string) {
  const rust = matchMedia('(prefers-reduced-motion: reduce)');
  const blokken = [...document.querySelectorAll<HTMLDetailsElement>(selector)];

  blokken.forEach((d) => {
    const summary = d.querySelector('summary');
    if (!summary) return;
    let anim: Animation | null = null;

    const klaar = () => {
      d.style.height = '';
      d.style.overflow = '';
      anim = null;
    };

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      anim?.cancel();
      const beweeg = !rust.matches && typeof d.animate === 'function';

      if (d.open) {
        if (!beweeg) { d.open = false; return; }
        // Dicht: meet de dichte hoogte, zet het blok terug open en schuif ernaartoe.
        const van = d.offsetHeight;
        d.open = false;
        const naar = d.offsetHeight;
        d.open = true;
        d.style.overflow = 'hidden';
        anim = d.animate({ height: [`${van}px`, `${naar}px`] }, { duration: 700, easing: INUIT });
        anim.onfinish = () => { d.open = false; klaar(); };
        anim.oncancel = klaar;
        return;
      }

      // Open: eerst de andere blokken direct dicht, zodat de opmaak vaststaat.
      // Klapte er een blok erboven dicht, dan springt de pagina meteen (glijden
      // over die afstand wordt op telefoons onderbroken en eindigt dan ergens
      // verderop). Anders glijdt hij het kleine stukje.
      let erbovenDicht = false;
      blokken.forEach((x) => {
        if (x !== d && x.open) {
          if (x.compareDocumentPosition(d) & Node.DOCUMENT_POSITION_FOLLOWING) erbovenDicht = true;
          x.open = false;
        }
      });
      const van = d.offsetHeight;
      d.open = true;
      lezerScrolt = false;
      const glijdt = beweeg && !erbovenDicht;
      naarBoven(d, glijdt);
      // Vangnet: staat het blok na het openen niet bovenaan, dan alsnog.
      const bijsturen = () => { if (!lezerScrolt && d.open && Math.abs(afstand(d)) > 4) naarBoven(d, false); };
      if (!glijdt) setTimeout(bijsturen, 120);
      setTimeout(bijsturen, beweeg ? 1300 : 300);
      if (!beweeg) return;
      const naar = d.offsetHeight;
      d.style.overflow = 'hidden';
      anim = d.animate({ height: [`${van}px`, `${naar}px`] }, { duration: 1100, easing: UIT });
      anim.onfinish = klaar;
      anim.oncancel = klaar;
    });
  });
}

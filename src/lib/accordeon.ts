// Soepel open- en dichtklappen van <details>-blokken (werk, reviews).
// De browser zet een blok in één keer open of dicht; dit script laat de hoogte
// meeschuiven met dezelfde uitlopende curve als de rest van de site.
// Bij 'beweging beperken' doet het niets: dan klapt alles direct, zoals de browser het doet.

const UIT = 'cubic-bezier(0.19, 1, 0.22, 1)'; // expo-out, ook --ease-uit in BaseLayout
const INUIT = 'cubic-bezier(0.645, 0.045, 0.355, 1)';

export function soepelOpenklappen(selector: string) {
  const rust = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll<HTMLDetailsElement>(selector).forEach((d) => {
    const summary = d.querySelector('summary');
    if (!summary) return;
    let anim: Animation | null = null;

    const klaar = () => {
      d.style.height = '';
      d.style.overflow = '';
      anim = null;
    };

    summary.addEventListener('click', (e) => {
      if (rust.matches || !d.animate) return;
      e.preventDefault();
      anim?.cancel();

      const van = d.offsetHeight;
      if (d.open) {
        // Dicht: meet de dichte hoogte, zet het blok terug open en schuif ernaartoe.
        d.open = false;
        const naar = d.offsetHeight;
        d.open = true;
        d.style.overflow = 'hidden';
        anim = d.animate({ height: [`${van}px`, `${naar}px`] }, { duration: 450, easing: INUIT });
        anim.onfinish = () => { d.open = false; klaar(); };
        anim.oncancel = klaar;
      } else {
        // Open: de browser sluit een ander open blok in dezelfde groep direct.
        d.open = true;
        const naar = d.offsetHeight;
        d.style.overflow = 'hidden';
        anim = d.animate({ height: [`${van}px`, `${naar}px`] }, { duration: 700, easing: UIT });
        anim.onfinish = klaar;
        anim.oncancel = klaar;
      }
    });
  });
}

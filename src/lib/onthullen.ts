// Tekst en blokken komen binnen als ze in beeld scrollen: koppen schuiven onder
// een masker omhoog, de rest komt zacht omhoog en in beeld. Wat tegelijk in beeld
// komt, volgt elkaar met een kleine vertraging op.
// Werkt met de CSS-eigenschap `translate`, zodat het niet botst met `transform`
// (de parallax en de hovers gebruiken die).
const STAP = 0.09; // seconden tussen elementen die tegelijk binnenkomen

export function onthullen(selectors: string[]) {
  const html = document.documentElement;
  if (!html.classList.contains('onthul')) return;
  const els = [...document.querySelectorAll<HTMLElement>(selectors.join(','))];
  els.forEach((el) => el.setAttribute('data-o', /^H[1-3]$/.test(el.tagName) ? 'kop' : ''));

  const io = new IntersectionObserver(
    (entries) => {
      const binnen = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      binnen.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      binnen.forEach((el, i) => {
        el.style.transitionDelay = `${(i * STAP).toFixed(2)}s`;
        el.classList.add('in');
        io.unobserve(el);
        // Na afloop het element helemaal vrijgeven: vertraging, klasse en markering weg,
        // zodat de eigen hover-stijlen (opacity, transform) weer gewoon werken.
        setTimeout(() => {
          el.style.transitionDelay = '';
          el.classList.remove('in');
          el.removeAttribute('data-o');
        }, 2200 + i * STAP * 1000);
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  els.forEach((el) => io.observe(el));
  html.classList.add('onthul-klaar');
}

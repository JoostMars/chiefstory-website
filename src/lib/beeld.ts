// Foto's en logo's staan in src/assets zodat Astro ze schaalt en naar WebP
// omzet. In home.md staat alleen het pad binnen src/assets, bijvoorbeeld
// "joost.jpg", "werk/kragd.jpg" of (voor logo's) "kngf-wit.png".
const assets = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true }
);

export const beeld = (pad: string, map = '') => {
  const sleutel = `/src/assets/${map}${pad.replace(/^\//, '')}`;
  const bestand = assets[sleutel];
  if (!bestand) {
    const beschikbaar = Object.keys(assets).map((k) => k.replace('/src/assets/', ''));
    throw new Error(
      `Afbeelding "${map}${pad}" bestaat niet in src/assets/.\n` +
        `Beschikbaar: ${beschikbaar.join(', ') || '(map is leeg)'}\n` +
        `Pas de bestandsnaam aan in src/content/pages/home.md.`
    );
  }
  return bestand.default;
};

// Kleine helpers voor de copy uit home.md.

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Lopende tekst: [tekst](url) wordt een link (opent in een nieuw tabblad),
// **vet** wordt vet en *woord* cursief. Meer opmaak is er bewust niet.
export const inline = (s: string) =>
  escape(s)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

// Een kop of korte regel met \n als regelafbreking.
export const regels = (s: string) => escape(s).replace(/\n/g, '<br>');

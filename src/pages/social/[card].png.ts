import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { create } from 'fontkitten';
import sharp from 'sharp';
import { languages } from '../../projectRoutes';
import { partogramPoints } from '../../partogram';

export function getStaticPaths() {
  return languages.flatMap(lang => ['portfolio', 'neograma'].map(kind => ({
    params: { card: `${kind}-${lang}` }, props: { lang, kind },
  })));
}

function font(face: string) {
  const parsed = create(readFileSync(`public/fonts/ibm-plex-${face}.woff2`));
  if (!('glyphForCodePoint' in parsed)) throw new Error(`Expected a single font: ${face}`);
  return parsed;
}
const sans = font('sans');
const mono = font('mono-700');
const regular = font('mono-400');
const orange = '#ff7a4d';
const white = '#edeae4';

// Convertir los glifos a trazados evita depender de las fuentes del servidor.
function text(value: string, x: number, y: number, size: number, color: string,
              face = mono, spacing = 0, stroke = 0) {
  let offset = 0;
  const paths = Array.from(value, char => {
    const glyph = face.glyphForCodePoint(char.codePointAt(0)!);
    const path = `<path transform="translate(${offset})" d="${glyph.path.toSVG()}"/>`;
    offset += glyph.advanceWidth + spacing;
    return path;
  });
  const scale = size / face.unitsPerEm;
  return `<g fill="${color}" stroke="${color}" stroke-width="${stroke}" stroke-linejoin="round"
    transform="translate(${x} ${y}) scale(${scale} ${-scale})">${paths.join('')}</g>`;
}

function portfolio(es: boolean) {
  const lines = [
    'const app = builder.Build();', 'app.MapGet("/api", async () => {',
    '  await db.SaveChangesAsync();', '  return Results.Ok(response);', '});',
    'services.AddHttpClient();', 'var result = await handler.Run();',
    'if (result.IsSuccess) {', '  return Results.Ok(result);', '}',
    'return Results.NotFound();', 'app.Run();',
  ];
  return `
    <g mask="url(#fade)" opacity=".45">
      ${lines.map((line, i) => text(line, 685 + (i%4)*32, 63+i*47, 24,
        i%3 === 1 ? orange : '#ad9781', regular)).join('')}
    </g>
    ${text('>', 94, 121, 30, orange)}
    ${text('RUSSELL', 133, 121, 28, white, mono, 100)}
    ${text('_', 272, 121, 28, orange)}
    ${text('Russell Soza', 88, 306, 118, white, sans, -16, 48)}
    ${text(es ? 'Ingeniero de software' : 'Software Engineer', 94, 390, 56, orange, sans, 0, 20)}
    <path d="M96 493h66" stroke="${orange}" stroke-width="4"/>
    ${text('NICARAGUA', 184, 503, 26, '#c5bcb1', regular, 100)}`;
}

function neoGrama(es: boolean) {
  const grid = Array.from({ length: 20 }, (_, i) => `M${10+i*20} 8v160`).join('') +
    Array.from({ length: 9 }, (_, i) => `M10 ${8+i*20}h380`).join('');
  return `
    ${text('>', 94, 121, 30, orange)}
    ${text(es ? 'PROYECTO PERSONAL' : 'PERSONAL PROJECT', 132, 121, 25, white, mono, 65)}
    ${text('NeoGrama', 87, 289, 103, orange, sans, -18, 45)}
    ${text(es ? 'Seguimiento del' : 'Tracking the', 94, 366, 46, white, sans, 0, 12)}
    ${text(es ? 'trabajo de parto' : 'progress of labor', 94, 424, 46, white, sans, 0, 12)}
    ${text('Russell Soza', 96, 536, 27, '#c5bcb1', regular)}
    <g transform="translate(633 151)">
      <rect width="484" height="328" fill="#201d19" stroke="#905233" stroke-width="2"/>
      <rect x="17" y="17" width="450" height="245" fill="#121311" stroke="#674533"/>
      <g transform="translate(22 43) scale(1.1)" fill="none">
        <path d="${grid}" stroke="#49403a"/>
        <path d="M10 8v160h380" stroke="#a1998f"/>
        <path d="M110 168 270 8M190 168 350 8" stroke="#aa9c90" stroke-width="2" stroke-dasharray="6 6"/>
        <polyline points="${partogramPoints.join(' ')}" stroke="${orange}" stroke-width="5"/>
        ${partogramPoints.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" stroke="${orange}" stroke-width="4" fill="#161513"/>`).join('')}
      </g>
      ${text(es ? 'PARTOGRAMA DIGITAL' : 'DIGITAL PARTOGRAM', 24, 304, 21, '#cec2b4', regular, 55)}
      <circle cx="444" cy="296" r="6" fill="${orange}"/>
    </g>`;
}

export const GET: APIRoute = async ({ props: { lang, kind } }) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <radialGradient id="glow"><stop stop-color="#38241c"/><stop offset="1" stop-color="#141413"/></radialGradient>
      <linearGradient id="alpha"><stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white"/></linearGradient>
      <mask id="fade"><rect x="685" width="515" height="630" fill="url(#alpha)"/></mask>
      <pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 3h4" stroke="#000" opacity=".15"/></pattern>
    </defs>
    <rect width="1200" height="630" fill="#141413"/>
    <ellipse cx="940" cy="315" rx="540" ry="470" fill="url(#glow)"/>
    ${kind === 'portfolio' ? portfolio(lang === 'es') : neoGrama(lang === 'es')}
    <rect width="1200" height="630" fill="url(#lines)"/>
    <path d="M34 72V34h38M1128 34h38v38M34 558v38h38M1128 596h38v-38" stroke="#a25c39" fill="none" stroke-width="3"/>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

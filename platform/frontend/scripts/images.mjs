/**
 * scripts/images.mjs — pipeline de imagens (corre à mão: `npm run images`).
 *
 * Lê os originais em assets-src/ e gera em public/:
 *   - img/<slug>-<largura>.avif|webp  (srcset responsivo)
 *   - brand/logo-*.webp|png           (logótipo azul e branco, recortado)
 *   - favicon.ico, icon.svg, apple-touch-icon.png, icon-192/512.png
 *   - og/og-pt.jpg, og/og-en.jpg      (1200×630 para partilhas)
 * e escreve src/content/images.json com as dimensões reais.
 *
 * Para trocar uma foto: substituir o ficheiro em assets-src/img/ (mesmo nome,
 * idealmente ≥1920 px de largura) e correr `npm run images`.
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'assets-src');
const PUB = path.join(ROOT, 'public');
const WIDTHS = [480, 800, 1200, 1920, 2560];
const NAVY = '#07213C';

async function ensure(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function photos() {
  const out = path.join(PUB, 'img');
  await ensure(out);
  const manifest = {};
  const files = (await fs.readdir(path.join(SRC, 'img'))).filter(
    (f) => /\.(webp|jpe?g|png|avif)$/i.test(f) && !f.startsWith('_'),
  );
  for (const file of files) {
    const slug = file.replace(/\.[^.]+$/, '');
    const input = path.join(SRC, 'img', file);
    const meta = await sharp(input).metadata();
    const widths = WIDTHS.filter((w) => w < meta.width);
    widths.push(Math.min(meta.width, 2560));
    const unique = [...new Set(widths)].sort((a, b) => a - b);
    for (const w of unique) {
      const base = sharp(input).resize({ width: w, withoutEnlargement: true });
      await base
        .clone()
        .avif({ quality: 52, effort: 6 })
        .toFile(path.join(out, `${slug}-${w}.avif`));
      await base
        .clone()
        .webp({ quality: 74, effort: 6 })
        .toFile(path.join(out, `${slug}-${w}.webp`));
    }
    // Placeholder minúsculo (blur-up) embutido no HTML
    const lqip = await sharp(input).resize(24).webp({ quality: 40 }).toBuffer();
    manifest[slug] = {
      w: meta.width,
      h: meta.height,
      widths: unique,
      lqip: `data:image/webp;base64,${lqip.toString('base64')}`,
    };
    console.log(`img  ${slug}  ${meta.width}×${meta.height}  → ${unique.join(', ')}`);
  }
  await fs.writeFile(
    path.join(ROOT, 'src/content/images.json'),
    JSON.stringify(manifest, null, 2) + '\n',
  );
}

/** Recolore o logótipo (mantendo a transparência) */
async function tinted(input, color) {
  const { width, height } = await sharp(input).metadata();
  const alpha = await sharp(input).ensureAlpha().extractChannel('alpha').toBuffer();
  return sharp({ create: { width, height, channels: 3, background: color } })
    .joinChannel(alpha)
    .png()
    .toBuffer();
}

async function brand() {
  const out = path.join(PUB, 'brand');
  await ensure(out);
  const trimmed = await sharp(path.join(SRC, 'logo.png')).trim({ threshold: 10 }).png().toBuffer();
  const { width, height } = await sharp(trimmed).metadata();

  // Logótipo completo (azul e branco), 2× para ecrãs retina a ~56px de altura
  await sharp(trimmed)
    .resize({ height: 160 })
    .webp({ quality: 90 })
    .toFile(path.join(out, 'logo.webp'));
  await sharp(trimmed).resize({ height: 160 }).png().toFile(path.join(out, 'logo.png'));
  const white = await tinted(trimmed, '#ffffff');
  await sharp(white)
    .resize({ height: 160 })
    .webp({ quality: 90 })
    .toFile(path.join(out, 'logo-white.webp'));

  // Símbolo (o "P" à esquerda) para favicons
  const markW = Math.round(width * 0.17);
  const mark = await sharp(trimmed)
    .extract({ left: 0, top: 0, width: markW, height })
    .trim({ threshold: 10 })
    .png()
    .toBuffer();
  const markWhite = await tinted(mark, '#ffffff');
  await sharp(markWhite)
    .resize({ height: 160 })
    .webp({ quality: 90 })
    .toFile(path.join(out, 'mark-white.webp'));
  await sharp(mark)
    .resize({ height: 160 })
    .webp({ quality: 90 })
    .toFile(path.join(out, 'mark.webp'));

  const square = async (size, bg, pad) => {
    const inner = Math.round(size * (1 - pad * 2));
    const icon = await sharp(markWhite)
      .resize({
        width: inner,
        height: inner,
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
      .composite([{ input: icon, gravity: 'center' }])
      .png()
      .toBuffer();
  };
  await fs.writeFile(path.join(PUB, 'apple-touch-icon.png'), await square(180, NAVY, 0.16));
  await fs.writeFile(path.join(PUB, 'icon-192.png'), await square(192, NAVY, 0.16));
  await fs.writeFile(path.join(PUB, 'icon-512.png'), await square(512, NAVY, 0.16));
  await fs.writeFile(path.join(PUB, 'icon-maskable-512.png'), await square(512, NAVY, 0.26));

  // favicon.ico (PNG embutido em ICO, 32 e 48 px)
  const sizes = [32, 48];
  const pngs = await Promise.all(sizes.map((s) => square(s, NAVY, 0.12)));
  const header = Buffer.alloc(6 + sizes.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((s, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(s, e);
    header.writeUInt8(s, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(pngs[i].length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  await fs.writeFile(path.join(PUB, 'favicon.ico'), Buffer.concat([header, ...pngs]));

  // icon.svg com o símbolo embutido
  const svgPng = await square(128, NAVY, 0.14);
  await fs.writeFile(
    path.join(PUB, 'icon.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><image width="128" height="128" href="data:image/png;base64,${svgPng.toString('base64')}"/></svg>\n`,
  );

  // Imagens de partilha (Open Graph) 1200×630
  await ensure(path.join(PUB, 'og'));
  const logoOg = await sharp(white).resize({ width: 520 }).toBuffer();
  const og = async (lang, line1, line2) => {
    const text = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0C3B66"/><stop offset="1" stop-color="#04121F"/></linearGradient>
      <pattern id="p" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity=".05"/></pattern></defs>
      <rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#p)"/>
      <rect x="80" y="400" width="96" height="4" fill="#C9A227"/>
      <text x="80" y="470" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" fill="#ffffff">${line1}</text>
      <text x="80" y="526" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#C7D3E0">${line2}</text>
    </svg>`);
    await sharp(text)
      .composite([{ input: logoOg, left: 80, top: 110 }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(PUB, 'og', `og-${lang}.jpg`));
  };
  await og(
    'pt',
    'Construção · Fiscalização · Fornecimentos',
    'Alvarás IRCOP 6.ª Classe · Fornecedor do Estado SNCP n.º 671/2025',
  );
  await og(
    'en',
    'Construction · Supervision · Supply',
    'IRCOP Class 6 licences · State Supplier SNCP No. 671/2025',
  );
  console.log('brand  logo, ícones, og');
}

await photos();
await brand();

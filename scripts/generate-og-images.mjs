/**
 * Génère les images de partage (Open Graph / Twitter) 1200×630 de chaque page → public/og/*.jpg
 * Usage : npm run generate:og   (à relancer seulement si un titre ou une photo change ; les JPG sont versionnés)
 * Polices : « Fraunces » et « Plus Jakarta Sans » doivent être installées sur la machine pour un rendu fidèle
 * (sinon librsvg prend une police de repli).
 */
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'og');
mkdirSync(outDir, { recursive: true });

const W = 1200;
const H = 630;
const PHOTO_W = 430;
const colors = { primary: '#2e5262', primaryDark: '#1f3a45', accent: '#cc8233', cream: '#f6f3ee' };
const footer = '1 rue de Strasbourg, Armentières · 03 20 77 70 37';

/** slug → contenu (titres déjà découpés en lignes) */
const pages = [
	{
		slug: 'accueil',
		kicker: 'Pédicure-podologue',
		lines: ['Podologue', 'à Armentières'],
		sub: 'Bilans, semelles sur mesure, soins des pieds',
		photo: 'public/images/2025-01-27.webp',
	},
	{
		slug: 'mes-services',
		kicker: 'Mes services',
		lines: ['Soins podologiques', 'et semelles', 'orthopédiques'],
		sub: 'Bilans, pédicurie, sport, enfant, domicile',
		photo: 'public/images/2025-01-27_2.webp',
	},
	{
		slug: 'plan-acces',
		kicker: 'Plan d’accès',
		lines: ['Pôle Santé', 'Armentières'],
		sub: '2e étage, ascenseur, accès PMR, parking, bus',
		photo: 'public/images/2025-01-27_3.webp',
	},
	{
		slug: 'qui-suis-je',
		kicker: 'Qui suis-je',
		lines: ['Julien Beligat'],
		sub: 'Pédicure-podologue diplômé d’État',
		photo: 'public/images/julien.webp',
	},
	{
		slug: 'default',
		kicker: 'Pédicure-podologue',
		lines: ['Cabinet Beligat'],
		sub: 'Podologie et semelles sur mesure à Armentières',
		photo: 'public/images/2025-01-27_4.webp',
	},
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function textSvg({ kicker, lines, sub }) {
	const size = lines.length > 2 ? 60 : 70;
	const lh = Math.round(size * 1.12);
	const kickerY = 200;
	const titleTop = kickerY + Math.round(size * 1.15);
	const title = lines
		.map((l, i) => `<tspan x="70" y="${titleTop + i * lh}">${esc(l)}</tspan>`)
		.join('');
	const subY = titleTop + (lines.length - 1) * lh + 62;
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
	<defs>
		<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="${colors.primary}"/>
			<stop offset="0.55" stop-color="#1a3540"/>
			<stop offset="1" stop-color="${colors.primaryDark}"/>
		</linearGradient>
	</defs>
	<rect width="${W}" height="${H}" fill="url(#g)"/>
	<circle cx="${W - PHOTO_W - 40}" cy="-40" r="220" fill="${colors.accent}" opacity="0.10"/>
	<text x="166" y="102" font-family="Fraunces" font-weight="700" font-size="38" fill="#ffffff">Cabinet Beligat<tspan fill="${colors.accent}">.</tspan></text>
	<text x="70" y="${kickerY}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" letter-spacing="3" fill="${colors.accent}">${esc(kicker.toUpperCase())}</text>
	<text font-family="Fraunces" font-weight="700" font-size="${size}" fill="#ffffff">${title}</text>
	<text x="70" y="${subY}" font-family="Plus Jakarta Sans" font-weight="500" font-size="28" fill="#e3ecee">${esc(sub)}</text>
	<rect x="70" y="${H - 108}" width="64" height="5" rx="2.5" fill="${colors.accent}"/>
	<text x="70" y="${H - 62}" font-family="Plus Jakarta Sans" font-weight="600" font-size="26" fill="#ffffff">${esc(footer)}</text>
	<rect x="${W - PHOTO_W}" y="0" width="${PHOTO_W}" height="${H}" fill="${colors.primaryDark}"/>
</svg>`;
}

const logo = await sharp(readFileSync(join(root, 'public', 'favicon.svg')))
	.resize(80, 80)
	.png()
	.toBuffer();
// Pastille crème derrière le logo pour le contraste
const logoBadge = await sharp({
	create: { width: 84, height: 84, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
	.composite([
		{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84"><circle cx="42" cy="42" r="42" fill="${colors.cream}"/></svg>`) },
		{ input: await sharp(logo).resize(60, 60).toBuffer(), left: 12, top: 12 },
	])
	.png()
	.toBuffer();

for (const page of pages) {
	// Une photo plein cadre, ou plusieurs côte à côte (ex. plusieurs vues du cabinet)
	const list = Array.isArray(page.photo) ? page.photo : [page.photo];
	const cellW = Math.floor(PHOTO_W / list.length);
	const cells = await Promise.all(
		list.map((src, i) =>
			sharp(join(root, src))
				.resize(i === list.length - 1 ? PHOTO_W - cellW * i : cellW, H, { fit: 'cover', position: 'north' })
				.toBuffer(),
		),
	);
	const photo = await sharp({ create: { width: PHOTO_W, height: H, channels: 3, background: colors.primaryDark } })
		.composite(cells.map((input, i) => ({ input, left: i * cellW, top: 0 })))
		.png()
		.toBuffer();
	const out = join(outDir, `${page.slug}.jpg`);
	await sharp(Buffer.from(textSvg(page)))
		.composite([
			{ input: photo, left: W - PHOTO_W, top: 0 },
			// liseré accent entre texte et photo
			{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="8" height="${H}"><rect width="8" height="${H}" fill="${colors.accent}"/></svg>`), left: W - PHOTO_W - 8, top: 0 },
			{ input: logoBadge, left: 66, top: 46 },
		])
		.jpeg({ quality: 84, mozjpeg: true })
		.toFile(out);
	console.log('Écrit', out);
}

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import toIco from 'to-ico';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svgPath = join(root, 'public', 'favicon.svg');
const svg = readFileSync(svgPath);

const outputs = [
	{ path: join(root, 'public', 'favicon.ico'), sizes: [16, 32, 48], format: 'ico' },
	{ path: join(root, 'public', 'favicon-48.png'), sizes: [48], format: 'png' },
	{ path: join(root, 'public', 'favicon-192.png'), sizes: [192], format: 'png' },
	{ path: join(root, 'public', 'apple-touch-icon.png'), sizes: [180], format: 'png' },
	// Logo carré pour le JSON-LD (MedicalClinic.logo)
	{ path: join(root, 'public', 'logo-512.png'), sizes: [512], format: 'png' },
];

for (const { path, sizes, format } of outputs) {
	if (format === 'ico') {
		const pngs = await Promise.all(sizes.map((s) => sharp(svg).resize(s, s).png().toBuffer()));
		writeFileSync(path, await toIco(pngs));
	} else {
		writeFileSync(path, await sharp(svg).resize(sizes[0], sizes[0]).png().toBuffer());
	}
	console.log('Écrit', path);
}

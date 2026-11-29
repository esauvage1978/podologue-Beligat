/**
 * Fichiers dans /public/images/ — préférer le WebP quand il existe.
 */
export const media = {
	julien: {
		webp: '/images/julien.webp',
		/** Réutilisé comme attribut `src` de secours du composant portrait. */
		fallback: '/images/julien.webp',
		alt: 'Julien Beligat, pédicure-podologue, au cabinet d’Armentières.',
		/** Dimensions intrinsèques (évitent le décalage de mise en page / CLS) */
		width: 294,
		height: 325,
	},
	/** Photos du lieu / équipement (ordre = galerie) */
	cabinet: [
		{
			src: '/images/2025-01-27.webp',
			srcset: '/images/2025-01-27-400.webp 400w, /images/2025-01-27.webp 480w',
			width: 480,
			height: 640,
			alt: 'Cabinet de podologie — espace de soins à Armentières.',
		},
		{
			src: '/images/2025-01-27_2.webp',
			srcset: '/images/2025-01-27_2-400.webp 400w, /images/2025-01-27_2.webp 640w',
			width: 640,
			height: 480,
			alt: 'Cabinet de podologie — vue du plateau technique.',
		},
		{
			src: '/images/2025-01-27_3.webp',
			srcset: '/images/2025-01-27_3-400.webp 400w, /images/2025-01-27_3.webp 480w',
			width: 480,
			height: 640,
			alt: 'Cabinet de podologie — accueil et environnement de consultation.',
		},
		{
			src: '/images/2025-01-27_4.webp',
			srcset: '/images/2025-01-27_4-400.webp 400w, /images/2025-01-27_4.webp 480w',
			width: 480,
			height: 640,
			alt: 'Cabinet de podologie — détail du cabinet.',
		},
	],
} as const;

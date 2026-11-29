// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// Date du build, utilisée comme <lastmod> du sitemap (le site est entièrement régénéré à chaque build)
const buildDate = new Date().toISOString();

// https://astro.build/config
export default defineConfig({
	// URL définitive du site (obligatoire pour sitemap.xml et liens absolus en build)
	site: 'https://podologue-beligat.fr',
	// Aligne URLs, sitemap et canonical (évite doublons /page vs /page/ pour Google)
	trailingSlash: 'always',
	// Inline le CSS dans le HTML pour supprimer la requête bloquante
	build: { inlineStylesheets: 'always' },
	// Options (filtres, i18n…) : https://docs.astro.build/en/guides/integrations-guide/sitemap/
	integrations: [
		sitemap({
			// La page 404 (noindex) ne doit pas figurer dans le sitemap
			filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
			serialize(item) {
				item.lastmod = buildDate;
				return item;
			},
		}),
	],
});

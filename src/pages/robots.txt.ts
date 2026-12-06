import type { APIRoute } from 'astro';

/** robots.txt avec Sitemap pointant vers l’URL canonique (dérivée de `site` dans astro.config). */
export const GET: APIRoute = ({ site }) => {
	if (!site) {
		return new Response(
			'User-agent: *\nAllow: /\n\n# Définis `site` dans astro.config.mjs pour générer la ligne Sitemap.\n',
			{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
		);
	}
	const sitemapUrl = new URL('sitemap-index.xml', site).href;
	const llmsUrl = new URL('llms.txt', site).href;
	const aiBots = [
		'GPTBot',
		'OAI-SearchBot',
		'ChatGPT-User',
		'PerplexityBot',
		'ClaudeBot',
		'Claude-SearchBot',
		'Google-Extended',
		'Applebot-Extended',
		'Bingbot',
	];
	const lines = ['User-agent: *', 'Allow: /', ''];
	for (const bot of aiBots) {
		lines.push(`User-agent: ${bot}`, 'Allow: /', '');
	}
	lines.push(`Sitemap: ${sitemapUrl}`, '', `# Documentation pour les assistants : ${llmsUrl}`, '');
	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};

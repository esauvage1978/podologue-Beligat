import type { APIRoute } from 'astro';
import { siteConfig, formatOpeningHoursFr } from '../config/site';

/** Fichier /llms.txt : résumé factuel du site pour les assistants (llmstxt.org). */
export const GET: APIRoute = () => {
	const origin = siteConfig.siteUrl;
	const hours = formatOpeningHoursFr();
	const body = [
		'# Cabinet Beligat – pédicure-podologue à Armentières',
		'',
		`> Cabinet de pédicurie-podologie de Julien Beligat, pédicure-podologue diplômé d'État (RPPS ${siteConfig.practitioners.publicationDirector.rpps}), au ${siteConfig.structure.name}, ${siteConfig.structure.street}, ${siteConfig.structure.postalCode} ${siteConfig.structure.city}. Bilan podologique et postural, semelles orthopédiques sur mesure, podologie du sport et de l'enfant, soins de pédicurie, visites à domicile. Rendez-vous sur Doctolib ou au ${siteConfig.phone}.`,
		'',
		'## Horaires',
		'',
		...hours.map((line) => `- ${line}`),
		`- ${siteConfig.closedDaysNotice}`,
		'',
		'## Pages clés',
		'',
		`- [Accueil](${origin}/): présentation du cabinet, prise de rendez-vous et questions fréquentes`,
		`- [Mes services](${origin}/mes-services/): bilan podologique, bilan postural, semelles orthopédiques, podologie du sport, podopédiatrie, pédicurie, thérapie manuelle, visites à domicile`,
		`- [Qui suis-je](${origin}/qui-suis-je/): parcours et formations de Julien Beligat`,
		`- [Plan d'accès et contact](${origin}/plan-acces/): adresse, accès PMR, téléphone, horaires`,
		`- [Documentation détaillée](${origin}/llms-full.txt): synthèse factuelle (horaires, services, FAQ)`,
		'',
		'## Rendez-vous',
		'',
		`- [Doctolib – Julien Beligat](${siteConfig.doctolibUrl})`,
		`- Téléphone : ${siteConfig.phone}`,
		'',
		'## Optionnel',
		'',
		`- [Mentions légales](${origin}/mentions-legales/)`,
		`- [Politique de confidentialité](${origin}/politique-confidentialite/)`,
		'',
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

import type { APIRoute } from 'astro';
import { siteConfig, formatOpeningHoursFr, formatStructureAddress } from '../config/site';

/**
 * /llms-full.txt : synthèse factuelle plus complète, uniquement à partir des contenus déjà publiés.
 */
export const GET: APIRoute = () => {
	const origin = siteConfig.siteUrl;
	const pd = siteConfig.practitioners.publicationDirector;
	const hours = formatOpeningHoursFr();
	const radiusKm = Math.round(siteConfig.geo.homeVisitRadiusM / 1000);
	const body = [
		'# Cabinet Beligat – pédicure-podologue à Armentières',
		'',
		`> ${siteConfig.seo.defaultDescription}`,
		'',
		'## Cabinet',
		'',
		`- Nom : ${siteConfig.siteName}`,
		`- Praticien : ${pd.firstName} ${pd.lastName}, ${pd.title} diplômé d'État`,
		`- RPPS : ${pd.rpps}`,
		`- Adresse : ${formatStructureAddress()}`,
		'- Accès : 2e étage, ascenseur, accès PMR',
		`- Téléphone : ${siteConfig.phone}`,
		`- Doctolib : ${siteConfig.doctolibUrl}`,
		`- Annuaire : ${siteConfig.leMedecinUrl}`,
		`- Site : ${origin}/`,
		'',
		'## Horaires',
		'',
		...hours.map((line) => `- ${line}`),
		`- ${siteConfig.closedDaysNotice}`,
		"- En cas d'urgence, contactez le 15 (Samu) ou le 112.",
		'',
		'## Services',
		'',
		'- Bilan podologique : examen clinique du pied, de la marche et des appuis ; point de départ de la plupart des prises en charge.',
		'- Bilan postural : réalisé dans le champ du pied, de la marche et des appuis, en complément du bilan podologique, par un pédicure-podologue formé en posturologie.',
		'- Semelles orthopédiques (orthèses plantaires) : conçues sur mesure après bilan, pour le quotidien comme pour le sport ; suivi après livraison.',
		"- Podologie du sport : Julien Beligat est titulaire du DU Podologie du sport (Université de Lille). Bilan biomécanique, semelles de sport, conseils de chaussage ou K-tape selon l'indication.",
		"- Podopédiatrie : suivi de la marche, troubles de l'appui, pieds plats ou creux ; consultation en présence d'un parent ; semelles adaptées à la croissance si indiquées.",
		'- Soins de pédicurie : soins médicaux (cors, durillons, ongles incarnés, onychoplastie, orthonyxie, verrues plantaires selon protocole encadré), distincts de la pédicure esthétique.',
		"- Thérapie manuelle du pied et de la cheville, et K-tape, proposés après examen selon l'indication.",
		`- Visites à domicile : possibles pour les patients à mobilité réduite (personnes âgées, suites d'opération), dans un rayon indicatif d'environ ${radiusKm} km autour d'Armentières, uniquement sur rendez-vous téléphonique (pas sur Doctolib).`,
		'',
		'## Parcours de Julien Beligat',
		'',
		"- Diplôme d'État de pédicure-podologue — IKPO Lille (2018).",
		'- DU Podologie du sport — Université Lille-II (2023).',
		'- Formations continues : posturologie, ILMI, thérapie manuelle pied-cheville, bilan du sportif, podopédiatrie.',
		"- A exercé à Épinal avant de s'installer à Armentières en 2020.",
		"- Intervient au sein de l'association abej Solidarité.",
		"- Accueille les patients d'Armentières et des communes voisines (La Chapelle-d'Armentières, Houplines, Nieppe, Bailleul) comme ceux de la métropole lilloise.",
		'',
		'## Questions fréquentes (extraits déjà publiés sur le site)',
		'',
		`- Comment prendre rendez-vous ? En ligne sur Doctolib, ou par téléphone au ${siteConfig.phone}, du lundi au vendredi. Les visites à domicile se réservent uniquement par téléphone.`,
		"- Combien coûte une consultation ? Les tarifs indicatifs sont affichés sur Doctolib et lemedecin.fr ; ils varient selon les actes. Le praticien informe avant tout dépassement éventuel. Règlement par chèque, espèces, carte bancaire ou virement.",
		'- Les semelles orthopédiques sont-elles remboursées ? Partiellement par la Sécurité sociale sur ordonnance, avec un complément variable selon la mutuelle. Le reste à charge est indiqué avant tout acte.',
		'',
		'## Pages',
		'',
		`- [Accueil](${origin}/)`,
		`- [Mes services](${origin}/mes-services/)`,
		`- [Qui suis-je](${origin}/qui-suis-je/)`,
		`- [Plan d'accès](${origin}/plan-acces/)`,
		`- [Mentions légales](${origin}/mentions-legales/)`,
		`- [Politique de confidentialité](${origin}/politique-confidentialite/)`,
		`- [Index court](${origin}/llms.txt)`,
		'',
	].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

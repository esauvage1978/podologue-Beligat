/** Jours schema.org (anglais) — libellés français dans `dayLabelsFr`. */
export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

/** Une plage horaire : mêmes horaires pour plusieurs jours possibles. */
export interface OpeningHoursSlot {
	days: DayOfWeek[];
	/** Format 24 h « HH:MM » */
	opens: string;
	closes: string;
}

/**
 * Données du cabinet — mentions légales, SEO, carte.
 * Mettre à jour siteUrl / astro.config site en même temps.
 */
export const siteConfig = {
	/**
	 * Nom du cabinet, unifié partout (header, titres, footer, JSON-LD, pages légales).
	 * À aligner EXACTEMENT sur le nom de la fiche Google Business Profile si elle diffère.
	 */
	brandName: 'Cabinet Beligat',
	siteName: 'Cabinet Beligat',
	shortTitle: 'Podologie — Armentières',
	siteUrl: 'https://podologue-beligat.fr',

	structure: {
		name: 'Pôle Santé Armentières',
		street: '1 rue de Strasbourg',
		postalCode: '59280',
		city: 'Armentières',
		country: 'France',
	},

	/** Repère carte (OpenStreetMap) — immeuble cabinet */
	geo: {
		lat: 50.68565,
		lng: 2.88185,
		/** Cercle indicatif pour les visites à domicile (mètres) — à ajuster avec le cabinet */
		homeVisitRadiusM: 11000,
	},

	practitioners: {
		publicationDirector: {
			civility: 'M.',
			firstName: 'Julien',
			lastName: 'Beligat',
			title: 'Pédicure-podologue',
			rpps: '10101583820',
		},
	},

	doctolibUrl: 'https://www.doctolib.fr/pedicure-podologue/armentieres/julien-beligat',
	/** Annuaire santé (information publique) */
	leMedecinUrl:
		'https://lemedecin.fr/armentieres/cabinet-beligat-julien/pedicure-podologue/beligat-julien/d042cb7b914c9d5513dfc8de4bc6cb2e/pro/',

	/**
	 * TODO (à compléter) : URL de la fiche Google Business Profile du cabinet
	 * (ex. « https://maps.app.goo.gl/… » ou « https://www.google.com/maps/place/… »).
	 * Tant que la valeur est vide, aucun bouton ni lien n’est affiché et rien n’est ajouté au JSON-LD.
	 */
	googleBusinessUrl: '' as string,

	/**
	 * Horaires d’ouverture du cabinet (fournis le 29/11/2026).
	 * Samedi et dimanche : fermé (non listés ici ; mention affichée à part).
	 */
	openingHours: [
		{ days: ['Monday'], opens: '09:00', closes: '18:30' },
		{ days: ['Tuesday', 'Wednesday', 'Thursday'], opens: '08:30', closes: '18:30' },
		{ days: ['Friday'], opens: '09:00', closes: '19:00' },
	] as OpeningHoursSlot[],

	/** Jours de fermeture, à afficher à la suite des plages d’ouverture. */
	closedDaysNotice: 'Fermé le samedi et le dimanche.',

	/** Toujours afficher via <ProtectedEmail> (jamais en clair ni dans le JSON-LD) : protection anti-collecte. */
	contactEmail: 'julienbeligat@gmail.com',
	/** Affiché sur le site (format unique « 03 20 77 70 37 ») ; le lien `tel:` est calculé par `phoneTelHref`. */
	phone: '03 20 77 70 37',

	/** Mesure d’audience (Google Analytics 4) — détail juridique sur /gestion-cookies/ */
	analytics: {
		ga4MeasurementId: 'G-5WKSGXJ5M9',
	},

	/**
	 * Hébergeur (mentions légales, LCEN art. 6-III). Source : site d’o2switch, consulté le 18/10/2026
	 * (pied de page et CGV https://www.o2switch.fr/cgv/ ; coordonnées recommandées par o2switch :
	 * https://blog.o2switch.fr/que-renseigner-dans-la-page-mentions-legales/).
	 */
	hosting: {
		name: 'o2switch',
		legalForm: 'SAS au capital de 100 000 €',
		registration: 'RCS Clermont-Ferrand, SIRET 510 909 807 00032',
		address: 'Chemin des Pardiaux, 63000 Clermont-Ferrand, France',
		phone: '04 44 44 60 40',
		url: 'https://www.o2switch.fr',
	},

	seo: {
		/** 140–160 caractères (au-delà, Google tronque). */
		defaultDescription:
			'Pédicure-podologue à Armentières (Pôle Santé, 1 rue de Strasbourg) : bilan, semelles sur mesure et soins des pieds. RDV Doctolib ou 03 20 77 70 37.',
		/** Mots-clés indicatifs pour la rédaction uniquement (plus publiés : la balise meta keywords est ignorée par Google). */
		keywords: [
			'podologue Armentières',
			'pédicure Armentières',
			'pédicure-podologue Armentières',
			'podologue 59280',
			'bilan podologique Armentières',
			'bilan postural Armentières',
			'bilan postural podologue',
			'semelles orthopédiques Armentières',
			'podologie du sport',
			'orthèses plantaires',
			'pédicurie Armentières',
			'cabinet podologie Armentières',
			'pédicure-podologue Lille métropole',
			'podologie sportive Armentières',
			'DU podologie du sport Lille',
			'podopédiatrie Armentières',
			'podologie enfant Armentières',
			'podologie du quotidien',
			'bilan postural podologie',
			'posturologie bilan podologique',
		],
	},
} as const;

export const colors = {
	primary: '#2E5262',
	accent: '#9C5819',
	accentHover: '#8E5B23',
	accentOnDark: '#E8A85A',
} as const;

export const dayLabelsFr: Record<DayOfWeek, string> = {
	Monday: 'Lundi',
	Tuesday: 'Mardi',
	Wednesday: 'Mercredi',
	Thursday: 'Jeudi',
	Friday: 'Vendredi',
	Saturday: 'Samedi',
	Sunday: 'Dimanche',
};

/** Lignes lisibles « Lundi, Mardi : 08h30 – 19h00 » (vide si horaires non renseignés). */
export function formatOpeningHoursFr(): string[] {
	const fmt = (t: string) => t.replace(':', 'h');
	return siteConfig.openingHours.map(
		(slot) => `${slot.days.map((d) => dayLabelsFr[d]).join(', ')} : ${fmt(slot.opens)} – ${fmt(slot.closes)}`,
	);
}

export function formatStructureAddress(): string {
	const { structure } = siteConfig;
	return `${structure.name}, ${structure.street}, ${structure.postalCode} ${structure.city}, ${structure.country}`;
}

export function formatStreetLine(): string {
	const { structure } = siteConfig;
	return `${structure.street}, ${structure.postalCode} ${structure.city}`;
}

/** Lien `tel:` (E.164 +33…) à partir d’un numéro français type «&nbsp;03 …&nbsp;». */
export function phoneTelHref(phone: string): string {
	const digits = phone.replace(/\D/g, '');
	if (digits.length === 10 && digits.startsWith('0')) {
		return `tel:+33${digits.slice(1)}`;
	}
	return `tel:${digits}`;
}

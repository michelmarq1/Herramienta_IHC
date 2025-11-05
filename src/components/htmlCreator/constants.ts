import type { Alignment, LayoutPreset, PageSettings } from './types';

export const FONT_CHOICES = [
	{ label: 'Sistema', value: "'Inter', 'Segoe UI', system-ui, sans-serif" },
	{ label: 'Serifa', value: "'Playfair Display', 'Times New Roman', serif" },
	{ label: 'Monoespaciada', value: "'Fira Code', 'Courier New', monospace" },
	{ label: 'Redondeada', value: "'Nunito', 'Segoe UI', sans-serif" },
	{ label: 'Elegante', value: "'Merriweather', serif" }
];

export const DEFAULT_SETTINGS: PageSettings = {
	backgroundColor: '#f0fdf4',
	textColor: '#052e16',
	fontFamily: FONT_CHOICES[0].value,
	maxWidth: 960,
	gap: 28,
	padding: 48,
	layoutPreset: 'single-column',
	layoutMode: 'stack',
	flexDirection: 'column',
	flexWrap: 'nowrap',
	justifyContent: 'flex-start',
	alignItems: 'stretch',
	gridColumns: 1,
	gridMinWidth: 320,
	showHeader: true,
	headerBackgroundColor: '#064e3b',
	headerTextColor: '#ecfdf5',
	headerTitle: 'Tu marca',
	headerLinks: ['Funciones', 'Precios', 'Acerca de'],
	headerPadding: 28,
	showFooter: true,
	footerBackgroundColor: '#052e16',
	footerTextColor: '#a7f3d0',
	footerText: '© 2024 Tu marca. Todos los derechos reservados.',
	footerLinks: ['Privacidad', 'Términos', 'Contacto'],
	footerPadding: 32
};

export const ALIGN_OPTIONS: Alignment[] = ['left', 'center', 'right'];

export const LAYOUT_PRESET_OPTIONS: Array<{
	id: LayoutPreset;
	title: string;
	description: string;
	badge: string;
}> = [
	{
		id: 'single-column',
		title: 'Una columna',
		description:
			'Ideal para bloques narrativos enfocados y secciones principales.',
		badge: '1 columna'
	},
	{
		id: 'two-column',
		title: 'Dos columnas',
		description: 'Coloca medios junto al texto para diseños más equilibrados.',
		badge: '2 columnas'
	},
	{
		id: 'three-column',
		title: 'Tres columnas',
		description: 'Perfecto para destacar funciones o comparar precios.',
		badge: '3 columnas'
	},
	{
		id: 'gallery',
		title: 'Galería',
		description:
			'Crea vitrinas con tarjetas para portafolios o catálogos de productos.',
		badge: 'Galería'
	}
];

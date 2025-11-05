export type ElementType =
	| 'heading'
	| 'paragraph'
	| 'image'
	| 'button'
	| 'list'
	| 'divider'
	| 'flex'
	| 'grid'
	| 'card'
	| 'calendarMonth'
	| 'calendarAgenda'
	| 'testimonial'
	| 'badge';

export type Alignment = 'left' | 'center' | 'right';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type LayoutMode = 'stack' | 'flex' | 'grid';

export type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';

export type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';

export type FlexJustify =
	| 'flex-start'
	| 'center'
	| 'flex-end'
	| 'space-between'
	| 'space-around'
	| 'space-evenly';

export type FlexAlign =
	| 'stretch'
	| 'flex-start'
	| 'center'
	| 'flex-end'
	| 'baseline';

export type LayoutPreset =
	| 'single-column'
	| 'two-column'
	| 'three-column'
	| 'gallery';

export interface HtmlBlock {
	id: string;
	type: ElementType;
	text?: string;
	subtitle?: string;
	level?: HeadingLevel;
	color?: string;
	align?: Alignment;
	url?: string;
	alt?: string;
	href?: string;
	buttonText?: string;
	targetBlank?: boolean;
	backgroundColor?: string;
	borderRadius?: number;
	width?: number;
	items?: string[];
	thickness?: number;
	// extended metadata
	avatarUrl?: string; // testimonial
	role?: string; // testimonial
	month?: number; // calendarMonth
	year?: number; // calendarMonth
	accentColor?: string; // calendar/card/badge
	// Container specific (used when type === 'flex' or type === 'grid')
	children?: HtmlBlock[];
	gap?: number;
	flexDirection?: FlexDirection;
	flexWrap?: FlexWrap;
	justifyContent?: FlexJustify;
	alignItems?: FlexAlign;
	// Grid container specific (only used when type === 'grid')
	gridColumns?: number;
	gridMinWidth?: number;
}

export interface PageSettings {
	backgroundColor: string;
	textColor: string;
	fontFamily: string;
	maxWidth: number;
	gap: number;
	padding: number;
	layoutPreset: LayoutPreset;
	layoutMode: LayoutMode;
	flexDirection: FlexDirection;
	flexWrap: FlexWrap;
	justifyContent: FlexJustify;
	alignItems: FlexAlign;
	gridColumns: number;
	gridMinWidth: number;
	showHeader: boolean;
	headerBackgroundColor: string;
	headerTextColor: string;
	headerTitle: string;
	headerLinks: string[];
	headerPadding: number;
	showFooter: boolean;
	footerBackgroundColor: string;
	footerTextColor: string;
	footerText: string;
	footerLinks: string[];
	footerPadding: number;
}

export type CopyStatus = 'idle' | 'copied' | 'error';

export type UpdateBlockFn = <Key extends keyof HtmlBlock>(
	key: Key,
	value: HtmlBlock[Key]
) => void;

// --- Blog entries ---
export interface BlogEntry {
	id: string;
	title: string;
	createdAt: number;
	updatedAt: number;
	blocks: HtmlBlock[];
	pageSettings: PageSettings;
}

import type { HtmlBlock, PageSettings } from './types';
import type { MouseEvent, KeyboardEvent } from 'react';
import { alignToFlex } from './utils';

interface PreviewCanvasProps {
	blocks: HtmlBlock[];
	selectedId: string | null;
	onSelectBlock: (blockId: string | null) => void;
	pageSettings: PageSettings;
	previewLayoutStyle: React.CSSProperties;
	flexDirectionData?: string;
	onMoveBlockById?: (blockId: string, direction: 'up' | 'down') => void;
}

const PreviewCanvas = ({
	blocks,
	pageSettings,
	selectedId,
	onSelectBlock,
	previewLayoutStyle,
	flexDirectionData,
	onMoveBlockById
}: PreviewCanvasProps) => {
	const renderShellLinks = (links: string[]) =>
		links
			.filter((item) => item.trim().length > 0)
			.map((item, index) => (
				<span key={`${item}-${index}`} className="html-creator__shell-link">
					{item}
				</span>
			));

	const renderBlock = (block: HtmlBlock) => {
		const isSelected = selectedId === block.id;
		const wrapperProps = {
			className: `html-creator__block${isSelected ? ' is-selected' : ''}`,
			tabIndex: 0,
			role: 'button' as const,
			onClick: (event: MouseEvent) => {
				event.stopPropagation();
				onSelectBlock(block.id);
			},
			onKeyDown: (event: KeyboardEvent) => {
				if (event.key === 'Enter' || event.key === ' ') {
					event.preventDefault();
					onSelectBlock(block.id);
				}
			}
		};

		const Controls = (
			<div
				className="html-creator__block-controls"
				onClick={(e) => e.stopPropagation()}
			>
				<button
					type="button"
					aria-label="Mover arriba"
					onClick={() => onMoveBlockById?.(block.id, 'up')}
				>
					↑
				</button>
				<button
					type="button"
					aria-label="Mover abajo"
					onClick={() => onMoveBlockById?.(block.id, 'down')}
				>
					↓
				</button>
			</div>
		);

		if (block.type === 'flex') {
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div
						style={{
							display: 'flex',
							gap: block.gap ?? 16,
							flexDirection: block.flexDirection ?? 'row',
							flexWrap: block.flexWrap ?? 'wrap',
							justifyContent: block.justifyContent ?? 'flex-start',
							alignItems: block.alignItems ?? 'stretch'
						}}
						onClick={(e: MouseEvent) => {
							e.stopPropagation();
							onSelectBlock(block.id);
						}}
					>
						{(block.children ?? []).map((child) => renderBlock(child))}
					</div>
				</div>
			);
		}

		if (block.type === 'grid') {
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div
						style={{
							display: 'grid',
							gap: block.gap ?? 16,
							gridTemplateColumns: `repeat(${Math.max(
								1,
								block.gridColumns ?? 3
							)}, minmax(${block.gridMinWidth ?? 220}px, 1fr))`,
							alignItems: 'stretch',
							justifyItems: 'stretch'
						}}
						onClick={(e: MouseEvent) => {
							e.stopPropagation();
							onSelectBlock(block.id);
						}}
					>
						{(block.children ?? []).map((child) => renderBlock(child))}
					</div>
				</div>
			);
		}

		if (block.type === 'heading') {
			const headingStyle = {
				textAlign: block.align ?? 'left',
				color: block.color ?? pageSettings.textColor,
				margin: 0 as const
			};
			const level = block.level ?? 2;
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					{level === 1 ? (
						<h1 style={headingStyle}>{block.text}</h1>
					) : level === 2 ? (
						<h2 style={headingStyle}>{block.text}</h2>
					) : level === 3 ? (
						<h3 style={headingStyle}>{block.text}</h3>
					) : level === 4 ? (
						<h4 style={headingStyle}>{block.text}</h4>
					) : level === 5 ? (
						<h5 style={headingStyle}>{block.text}</h5>
					) : (
						<h6 style={headingStyle}>{block.text}</h6>
					)}
				</div>
			);
		}

		if (block.type === 'paragraph') {
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<p
						style={{
							textAlign: block.align ?? 'left',
							color: block.color ?? pageSettings.textColor,
							margin: 0,
							maxWidth: '75ch'
						}}
					>
						{block.text}
					</p>
				</div>
			);
		}

		if (block.type === 'image') {
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div
						style={{
							display: 'flex',
							justifyContent: alignToFlex[block.align ?? 'center']
						}}
					>
						<img
							src={block.url}
							alt={block.alt}
							style={{
								width: block.width ? `${block.width}px` : '100%',
								borderRadius: `${block.borderRadius ?? 0}px`,
								maxWidth: '100%'
							}}
						/>
					</div>
				</div>
			);
		}

		if (block.type === 'button') {
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div style={{ textAlign: block.align ?? 'left' }}>
						<a
							href={block.href}
							onClick={(event) => {
								event.preventDefault();
								event.stopPropagation();
								onSelectBlock(block.id);
							}}
							style={{
								display: 'inline-block',
								backgroundColor: block.backgroundColor,
								color: block.color,
								borderRadius: `${block.borderRadius ?? 6}px`,
								padding: '14px 28px',
								textDecoration: 'none',
								fontWeight: 600,
								letterSpacing: '0.02em'
							}}
							target={block.targetBlank ? '_blank' : undefined}
							rel={block.targetBlank ? 'noopener' : undefined}
						>
							{block.text}
						</a>
					</div>
				</div>
			);
		}

		if (block.type === 'list') {
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<ul
						style={{
							textAlign: block.align ?? 'left',
							color: block.color ?? pageSettings.textColor,
							margin: 0,
							paddingLeft: block.align === 'left' ? '1.5rem' : 0,
							listStylePosition: 'inside'
						}}
					>
						{(block.items ?? [])
							.filter((item) => item.trim().length > 0)
							.map((item, index) => (
								<li key={`${block.id}-${index}`}>{item}</li>
							))}
					</ul>
				</div>
			);
		}

		if (block.type === 'card') {
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div style={{ maxWidth: 680, margin: '0 auto' }}>
						{block.url && (
							<img
								src={block.url}
								alt={block.alt ?? ''}
								style={{
									width: '100%',
									height: 'auto',
									borderTopLeftRadius: block.borderRadius ?? 16,
									borderTopRightRadius: block.borderRadius ?? 16
								}}
							/>
						)}
						<div
							style={{
								background: block.backgroundColor ?? '#fff',
								color: block.color ?? pageSettings.textColor,
								padding: 18,
								border: `1px solid ${block.accentColor ?? '#e5e7eb'}`,
								borderRadius: block.borderRadius ?? 16,
								textAlign: block.align ?? 'left',
								...(block.url
									? { borderTopLeftRadius: 0, borderTopRightRadius: 0 }
									: {})
							}}
						>
							<h3 style={{ margin: '0 0 6px 0' }}>{block.text}</h3>
							{block.subtitle && (
								<div style={{ opacity: 0.8, margin: '0 0 10px 0' }}>
									{block.subtitle}
								</div>
							)}
							{(block.items ?? [])
								.filter((x) => x.trim())
								.map((p, i) => (
									<p key={i} style={{ margin: '0 0 6px 0' }}>
										{p}
									</p>
								))}
							{block.buttonText && (
								<a
									href={block.href ?? '#'}
									onClick={(e) => e.preventDefault()}
									style={{
										display: 'inline-block',
										marginTop: 12,
										background: block.accentColor ?? '#059669',
										color: '#fff',
										padding: '10px 16px',
										borderRadius: block.borderRadius ?? 10,
										textDecoration: 'none',
										fontWeight: 600
									}}
								>
									{block.buttonText}
								</a>
							)}
						</div>
					</div>
				</div>
			);
		}

		if (block.type === 'testimonial') {
			const justify =
				block.align === 'left'
					? 'flex-start'
					: block.align === 'right'
					? 'flex-end'
					: 'center';
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div
						style={{
							maxWidth: 720,
							margin: '0 auto',
							color: block.color ?? pageSettings.textColor,
							textAlign: block.align ?? 'center'
						}}
					>
						<figure style={{ margin: 0, padding: 0 }}>
							<blockquote style={{ fontStyle: 'italic', margin: '0 0 10px 0' }}>
								{block.text}
							</blockquote>
							<figcaption
								style={{
									display: 'flex',
									gap: 10,
									alignItems: 'center',
									justifyContent: justify
								}}
							>
								{block.avatarUrl && (
									<img
										src={block.avatarUrl}
										alt={block.subtitle ?? ''}
										style={{
											width: 56,
											height: 56,
											borderRadius: 999,
											objectFit: 'cover'
										}}
									/>
								)}
								<div>
									<strong>{block.subtitle}</strong>
									{block.role && (
										<div style={{ opacity: 0.8 }}>{block.role}</div>
									)}
								</div>
							</figcaption>
						</figure>
					</div>
				</div>
			);
		}

		if (block.type === 'calendarMonth') {
			const year = block.year ?? new Date().getFullYear();
			const month = block.month ?? new Date().getMonth() + 1;
			const first = new Date(year, month - 1, 1);
			const firstWeekday = (first.getDay() + 6) % 7; // 0=Lunes
			const daysInMonth = new Date(year, month, 0).getDate();
			const events: Record<string, string[]> = {};
			(block.items ?? []).forEach((line) => {
				const [d, ...rest] = line.split(' - ');
				if (!d) return;
				const t = rest.join(' - ').trim();
				(events[d] ||= []).push(t);
			});
			const cells: React.ReactNode[] = [];
			for (let i = 0; i < firstWeekday; i++) {
				cells.push(<div key={`empty-${i}`} />);
			}
			for (let day = 1; day <= daysInMonth; day++) {
				const key = `${year}-${String(month).padStart(2, '0')}-${String(
					day
				).padStart(2, '0')}`;
				const has = Boolean(events[key]?.length);
				cells.push(
					<div
						key={day}
						style={{ border: '1px solid #e5e7eb', padding: 8, minHeight: 64 }}
					>
						<div style={{ fontWeight: 600 }}>{day}</div>
						{has && (
							<div
								style={{
									marginTop: 6,
									width: 8,
									height: 8,
									borderRadius: 999,
									background: block.accentColor ?? '#059669'
								}}
							/>
						)}
					</div>
				);
			}
			const weekHdr = ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => (
				<div key={`hdr-${i}`} style={{ fontWeight: 700, padding: 6 }}>
					{d}
				</div>
			));
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div
						style={{
							maxWidth: 900,
							margin: '0 auto',
							color: block.color ?? pageSettings.textColor
						}}
					>
						<div
							style={{
								display: 'grid',
								gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
								gap: 4
							}}
						>
							{weekHdr}
							{cells}
						</div>
					</div>
				</div>
			);
		}

		if (block.type === 'calendarAgenda') {
			const evts = (block.items ?? [])
				.map((line) => {
					const [d, ...rest] = line.split(' - ');
					return { date: d?.trim() ?? '', title: rest.join(' - ').trim() };
				})
				.filter((e) => e.date && e.title)
				.sort((a, b) => a.date.localeCompare(b.date));
			return (
				<div key={block.id} {...wrapperProps}>
					{Controls}
					<div
						style={{
							maxWidth: 720,
							margin: '0 auto',
							color: block.color ?? pageSettings.textColor
						}}
					>
						{evts.length === 0 ? (
							<div style={{ opacity: 0.7 }}>Sin eventos</div>
						) : (
							evts.map((e, i) => (
								<div
									key={i}
									style={{
										display: 'flex',
										gap: 12,
										alignItems: 'center',
										borderBottom: '1px solid #e5e7eb',
										padding: '10px 0'
									}}
								>
									<div
										style={{
											width: 96,
											fontWeight: 700,
											color: block.accentColor ?? '#059669'
										}}
									>
										{e.date}
									</div>
									<div>{e.title}</div>
								</div>
							))
						)}
					</div>
				</div>
			);
		}

		// divider
		return (
			<div key={block.id} {...wrapperProps}>
				{Controls}
				<hr
					style={{
						border: 'none',
						borderBottom: `${block.thickness ?? 1}px solid ${
							block.color ?? '#e5e7eb'
						}`,
						margin: '0'
					}}
				/>
			</div>
		);
	};

	return (
		<div className="html-creator__preview" onClick={() => onSelectBlock(null)}>
			<div
				className="html-creator__canvas"
				style={{ backgroundColor: pageSettings.backgroundColor }}
			>
				<div className="html-creator__canvas-inner">
					{pageSettings.showHeader && (
						<header
							className="html-creator__shell html-creator__shell--header"
							style={{
								backgroundColor: pageSettings.headerBackgroundColor,
								color: pageSettings.headerTextColor,
								padding: `${pageSettings.headerPadding}px 0`
							}}
							onClick={(event) => event.stopPropagation()}
						>
							<div
								className="html-creator__shell-content html-creator__shell-content--header"
								style={{
									maxWidth: pageSettings.maxWidth,
									padding: `0 ${pageSettings.padding}px`
								}}
								onClick={(event) => event.stopPropagation()}
							>
								<span className="html-creator__shell-brand">
									{pageSettings.headerTitle}
								</span>
								{pageSettings.headerLinks.length > 0 && (
									<nav className="html-creator__shell-links">
										{renderShellLinks(pageSettings.headerLinks)}
									</nav>
								)}
							</div>
						</header>
					)}

					<main
						className="html-creator__main"
						data-layout={pageSettings.layoutMode}
						data-flex-direction={flexDirectionData}
						style={previewLayoutStyle}
					>
						{blocks.length === 0 ? (
							<div className="html-creator__placeholder">
								<h2>Comienza con un diseño</h2>
								<p>
									Elige un bloque a la izquierda para empezar a crear tu página.
								</p>
							</div>
						) : (
							blocks.map((block) => renderBlock(block))
						)}
					</main>

					{pageSettings.showFooter && (
						<footer
							className="html-creator__shell html-creator__shell--footer"
							style={{
								backgroundColor: pageSettings.footerBackgroundColor,
								color: pageSettings.footerTextColor,
								padding: `${pageSettings.footerPadding}px 0`
							}}
							onClick={(event) => event.stopPropagation()}
						>
							<div
								className="html-creator__shell-content html-creator__shell-content--footer"
								style={{
									maxWidth: pageSettings.maxWidth,
									padding: `0 ${pageSettings.padding}px`
								}}
								onClick={(event) => event.stopPropagation()}
							>
								<p className="html-creator__shell-copy">
									{pageSettings.footerText}
								</p>
								{pageSettings.footerLinks.length > 0 && (
									<nav className="html-creator__shell-links html-creator__shell-links--footer">
										{renderShellLinks(pageSettings.footerLinks)}
									</nav>
								)}
							</div>
						</footer>
					)}
				</div>
			</div>
		</div>
	);
};

export default PreviewCanvas;

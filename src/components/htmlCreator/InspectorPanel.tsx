import { ALIGN_OPTIONS } from './constants';
import type { HtmlBlock, UpdateBlockFn } from './types';
import { parseOptionalNumber } from './utils';

interface InspectorPanelProps {
	selectedBlock: HtmlBlock;
	onUpdateBlock: UpdateBlockFn;
	onUpdateListItems: (value: string) => void;
	onMoveBlock: (direction: 'up' | 'down') => void;
	onRemoveBlock: () => void;
	canMoveUp: boolean;
	canMoveDown: boolean;
}

const BLOCK_TITLES: Record<HtmlBlock['type'], string> = {
	flex: 'CONTENEDOR FLEX',
	grid: 'CONTENEDOR GRID',
	heading: 'ENCABEZADO',
	paragraph: 'PÁRRAFO',
	image: 'IMAGEN',
	button: 'BOTÓN',
	list: 'LISTA',
	divider: 'SEPARADOR',
	card: 'TARJETA',
	testimonial: 'TESTIMONIO',
	calendarMonth: 'CALENDARIO MENSUAL',
	calendarAgenda: 'CALENDARIO AGENDA',
	badge: 'INSIGNIA'
};

const ALIGN_LABELS: Record<string, string> = {
	left: 'Izquierda',
	center: 'Centro',
	right: 'Derecha'
};

const FLEX_DIRECTION_OPTIONS = [
	{ value: 'row', label: 'Fila' },
	{ value: 'row-reverse', label: 'Fila inversa' },
	{ value: 'column', label: 'Columna' },
	{ value: 'column-reverse', label: 'Columna inversa' }
] as const;

const FLEX_WRAP_OPTIONS = [
	{ value: 'nowrap', label: 'Sin ajuste' },
	{ value: 'wrap', label: 'Ajustar' },
	{ value: 'wrap-reverse', label: 'Ajuste inverso' }
] as const;

const JUSTIFY_OPTIONS = [
	{ value: 'flex-start', label: 'Inicio' },
	{ value: 'center', label: 'Centro' },
	{ value: 'flex-end', label: 'Fin' },
	{ value: 'space-between', label: 'Espacio entre' },
	{ value: 'space-around', label: 'Espacio alrededor' },
	{ value: 'space-evenly', label: 'Espacio uniforme' }
] as const;

const ALIGN_ITEMS_OPTIONS = [
	{ value: 'stretch', label: 'Estirar' },
	{ value: 'flex-start', label: 'Inicio' },
	{ value: 'center', label: 'Centro' },
	{ value: 'flex-end', label: 'Fin' },
	{ value: 'baseline', label: 'Línea base' }
] as const;

const InspectorPanel = ({
	selectedBlock,
	onUpdateBlock,
	onUpdateListItems,
	onMoveBlock,
	onRemoveBlock,
	canMoveUp,
	canMoveDown
}: InspectorPanelProps) => {
	const { type } = selectedBlock;

	return (
		<section className="html-creator__panel">
			<h2 className="html-creator__panel-title">Inspector</h2>
			<p className="html-creator__inspector-title">{BLOCK_TITLES[type]}</p>

			{type === 'flex' && (
				<>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="flex-direction">Dirección</label>
							<select
								id="flex-direction"
								value={selectedBlock.flexDirection ?? 'row'}
								onChange={(e) =>
									onUpdateBlock(
										'flexDirection',
										e.target.value as HtmlBlock['flexDirection']
									)
								}
							>
								{FLEX_DIRECTION_OPTIONS.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						</div>
						<div className="html-creator__field">
							<label htmlFor="flex-wrap">Ajuste</label>
							<select
								id="flex-wrap"
								value={selectedBlock.flexWrap ?? 'wrap'}
								onChange={(e) =>
									onUpdateBlock(
										'flexWrap',
										e.target.value as HtmlBlock['flexWrap']
									)
								}
							>
								{FLEX_WRAP_OPTIONS.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						</div>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="flex-justify">Justificar</label>
							<select
								id="flex-justify"
								value={selectedBlock.justifyContent ?? 'flex-start'}
								onChange={(e) =>
									onUpdateBlock(
										'justifyContent',
										e.target.value as HtmlBlock['justifyContent']
									)
								}
							>
								{JUSTIFY_OPTIONS.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						</div>
						<div className="html-creator__field">
							<label htmlFor="flex-align">Alinear elementos</label>
							<select
								id="flex-align"
								value={selectedBlock.alignItems ?? 'stretch'}
								onChange={(e) =>
									onUpdateBlock(
										'alignItems',
										e.target.value as HtmlBlock['alignItems']
									)
								}
							>
								{ALIGN_ITEMS_OPTIONS.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						</div>
					</div>
					<div className="html-creator__field">
						<label htmlFor="flex-gap">Separación (px)</label>
						<input
							id="flex-gap"
							type="number"
							min={0}
							max={120}
							value={selectedBlock.gap ?? 16}
							onChange={(e) =>
								onUpdateBlock('gap', parseOptionalNumber(e.target.value))
							}
						/>
					</div>
					<p className="html-creator__hint">
						Consejo: Cuando selecciones un contenedor Flex, agregar un nuevo
						bloque lo colocará dentro de este contenedor.
					</p>
				</>
			)}

			{type === 'card' && (
				<>
					<div className="html-creator__field">
						<label htmlFor="card-title">Título</label>
						<input
							id="card-title"
							type="text"
							value={selectedBlock.text ?? ''}
							onChange={(e) => onUpdateBlock('text', e.target.value)}
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="card-subtitle">Subtítulo</label>
						<input
							id="card-subtitle"
							type="text"
							value={selectedBlock.subtitle ?? ''}
							onChange={(e) => onUpdateBlock('subtitle', e.target.value)}
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="card-body">Contenido (uno por párrafo)</label>
						<textarea
							id="card-body"
							rows={4}
							value={(selectedBlock.items ?? []).join('\n')}
							onChange={(e) => onUpdateListItems(e.target.value)}
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="card-image">URL de la imagen</label>
						<input
							id="card-image"
							type="text"
							placeholder="https://"
							value={selectedBlock.url ?? ''}
							onChange={(e) => onUpdateBlock('url', e.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="card-alt">Texto alternativo</label>
							<input
								id="card-alt"
								type="text"
								value={selectedBlock.alt ?? ''}
								onChange={(e) => onUpdateBlock('alt', e.target.value)}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="card-radius">Radio (px)</label>
							<input
								id="card-radius"
								type="number"
								min={0}
								max={48}
								value={selectedBlock.borderRadius ?? 16}
								onChange={(e) =>
									onUpdateBlock(
										'borderRadius',
										parseOptionalNumber(e.target.value)
									)
								}
							/>
						</div>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="card-bg">Fondo</label>
							<input
								id="card-bg"
								type="color"
								value={selectedBlock.backgroundColor ?? '#ffffff'}
								onChange={(e) =>
									onUpdateBlock('backgroundColor', e.target.value)
								}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="card-color">Texto</label>
							<input
								id="card-color"
								type="color"
								value={selectedBlock.color ?? '#052e16'}
								onChange={(e) => onUpdateBlock('color', e.target.value)}
							/>
						</div>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="card-align">Alineación</label>
							<select
								id="card-align"
								value={selectedBlock.align ?? 'left'}
								onChange={(e) =>
									onUpdateBlock('align', e.target.value as HtmlBlock['align'])
								}
							>
								{ALIGN_OPTIONS.map((option) => (
									<option key={option} value={option}>
										{ALIGN_LABELS[option] ?? option}
									</option>
								))}
							</select>
						</div>
						<div className="html-creator__field">
							<label htmlFor="card-accent">Color acento</label>
							<input
								id="card-accent"
								type="color"
								value={selectedBlock.accentColor ?? '#059669'}
								onChange={(e) => onUpdateBlock('accentColor', e.target.value)}
							/>
						</div>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="card-button-text">Botón - etiqueta</label>
							<input
								id="card-button-text"
								type="text"
								value={selectedBlock.buttonText ?? ''}
								onChange={(e) => onUpdateBlock('buttonText', e.target.value)}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="card-href">Botón - enlace</label>
							<input
								id="card-href"
								type="text"
								placeholder="https://"
								value={selectedBlock.href ?? ''}
								onChange={(e) => onUpdateBlock('href', e.target.value)}
							/>
						</div>
					</div>
				</>
			)}

			{type === 'testimonial' && (
				<>
					<div className="html-creator__field">
						<label htmlFor="testi-quote">Cita</label>
						<textarea
							id="testi-quote"
							rows={3}
							value={selectedBlock.text ?? ''}
							onChange={(e) => onUpdateBlock('text', e.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="testi-author">Autor</label>
							<input
								id="testi-author"
								type="text"
								value={selectedBlock.subtitle ?? ''}
								onChange={(e) => onUpdateBlock('subtitle', e.target.value)}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="testi-role">Rol</label>
							<input
								id="testi-role"
								type="text"
								value={selectedBlock.role ?? ''}
								onChange={(e) => onUpdateBlock('role', e.target.value)}
							/>
						</div>
					</div>
					<div className="html-creator__field">
						<label htmlFor="testi-avatar">Avatar URL</label>
						<input
							id="testi-avatar"
							type="text"
							placeholder="https://"
							value={selectedBlock.avatarUrl ?? ''}
							onChange={(e) => onUpdateBlock('avatarUrl', e.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="testi-align">Alineación</label>
							<select
								id="testi-align"
								value={selectedBlock.align ?? 'center'}
								onChange={(e) =>
									onUpdateBlock('align', e.target.value as HtmlBlock['align'])
								}
							>
								{ALIGN_OPTIONS.map((option) => (
									<option key={option} value={option}>
										{ALIGN_LABELS[option] ?? option}
									</option>
								))}
							</select>
						</div>
						<div className="html-creator__field">
							<label htmlFor="testi-color">Color</label>
							<input
								id="testi-color"
								type="color"
								value={selectedBlock.color ?? '#0f172a'}
								onChange={(e) => onUpdateBlock('color', e.target.value)}
							/>
						</div>
					</div>
				</>
			)}

			{type === 'calendarMonth' && (
				<>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="cal-year">Año</label>
							<input
								id="cal-year"
								type="number"
								min={1970}
								max={2099}
								value={selectedBlock.year ?? new Date().getFullYear()}
								onChange={(e) =>
									onUpdateBlock('year', parseOptionalNumber(e.target.value))
								}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="cal-month">Mes</label>
							<input
								id="cal-month"
								type="number"
								min={1}
								max={12}
								value={selectedBlock.month ?? new Date().getMonth() + 1}
								onChange={(e) =>
									onUpdateBlock('month', parseOptionalNumber(e.target.value))
								}
							/>
						</div>
					</div>
					<div className="html-creator__field">
						<label htmlFor="cal-events">Eventos (YYYY-MM-DD - título)</label>
						<textarea
							id="cal-events"
							rows={4}
							value={(selectedBlock.items ?? []).join('\n')}
							onChange={(e) => onUpdateListItems(e.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="cal-accent">Color acento</label>
							<input
								id="cal-accent"
								type="color"
								value={selectedBlock.accentColor ?? '#059669'}
								onChange={(e) => onUpdateBlock('accentColor', e.target.value)}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="cal-color">Texto</label>
							<input
								id="cal-color"
								type="color"
								value={selectedBlock.color ?? '#0f172a'}
								onChange={(e) => onUpdateBlock('color', e.target.value)}
							/>
						</div>
					</div>
				</>
			)}

			{type === 'calendarAgenda' && (
				<>
					<div className="html-creator__field">
						<label htmlFor="agenda-events">Eventos (YYYY-MM-DD - título)</label>
						<textarea
							id="agenda-events"
							rows={5}
							value={(selectedBlock.items ?? []).join('\n')}
							onChange={(e) => onUpdateListItems(e.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="agenda-accent">Color acento</label>
							<input
								id="agenda-accent"
								type="color"
								value={selectedBlock.accentColor ?? '#059669'}
								onChange={(e) => onUpdateBlock('accentColor', e.target.value)}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="agenda-color">Texto</label>
							<input
								id="agenda-color"
								type="color"
								value={selectedBlock.color ?? '#0f172a'}
								onChange={(e) => onUpdateBlock('color', e.target.value)}
							/>
						</div>
					</div>
				</>
			)}

			{type === 'grid' && (
				<>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="grid-columns">Columnas</label>
							<input
								id="grid-columns"
								type="number"
								min={1}
								max={12}
								value={selectedBlock.gridColumns ?? 3}
								onChange={(e) =>
									onUpdateBlock(
										'gridColumns',
										parseOptionalNumber(e.target.value)
									)
								}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="grid-min-width">Ancho mínimo (px)</label>
							<input
								id="grid-min-width"
								type="number"
								min={120}
								max={800}
								value={selectedBlock.gridMinWidth ?? 220}
								onChange={(e) =>
									onUpdateBlock(
										'gridMinWidth',
										parseOptionalNumber(e.target.value)
									)
								}
							/>
						</div>
					</div>
					<div className="html-creator__field">
						<label htmlFor="grid-gap">Separación (px)</label>
						<input
							id="grid-gap"
							type="number"
							min={0}
							max={120}
							value={selectedBlock.gap ?? 16}
							onChange={(e) =>
								onUpdateBlock('gap', parseOptionalNumber(e.target.value))
							}
						/>
					</div>
					<p className="html-creator__hint">
						Consejo: Cuando selecciones un contenedor Grid, agregar un nuevo
						bloque lo colocará dentro de este contenedor.
					</p>
				</>
			)}

			{(type === 'heading' || type === 'paragraph') && (
				<>
					<div className="html-creator__field">
						<label htmlFor="block-text">Texto</label>
						<textarea
							id="block-text"
							rows={type === 'paragraph' ? 4 : 2}
							value={selectedBlock.text ?? ''}
							onChange={(event) => onUpdateBlock('text', event.target.value)}
						/>
					</div>
					{type === 'heading' && (
						<div className="html-creator__field">
							<label htmlFor="heading-level">Nivel del encabezado</label>
							<select
								id="heading-level"
								value={selectedBlock.level ?? 2}
								onChange={(event) =>
									onUpdateBlock(
										'level',
										Number(event.target.value) as HtmlBlock['level']
									)
								}
							>
								{[1, 2, 3, 4, 5, 6].map((level) => (
									<option key={level} value={level}>{`H${level}`}</option>
								))}
							</select>
						</div>
					)}
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="block-align">Alineación</label>
							<select
								id="block-align"
								value={selectedBlock.align ?? 'left'}
								onChange={(event) =>
									onUpdateBlock(
										'align',
										event.target.value as HtmlBlock['align']
									)
								}
							>
								{ALIGN_OPTIONS.map((option) => (
									<option key={option} value={option}>
										{ALIGN_LABELS[option] ?? option}
									</option>
								))}
							</select>
						</div>
						<div className="html-creator__field">
							<label htmlFor="block-color">Color</label>
							<input
								id="block-color"
								type="color"
								value={selectedBlock.color ?? '#0f172a'}
								onChange={(event) => onUpdateBlock('color', event.target.value)}
							/>
						</div>
					</div>
				</>
			)}

			{type === 'image' && (
				<>
					<div className="html-creator__field">
						<label htmlFor="image-url">URL de la imagen</label>
						<input
							id="image-url"
							type="text"
							value={selectedBlock.url ?? ''}
							onChange={(event) => onUpdateBlock('url', event.target.value)}
							placeholder="https://"
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="image-alt">Texto alternativo</label>
						<input
							id="image-alt"
							type="text"
							value={selectedBlock.alt ?? ''}
							onChange={(event) => onUpdateBlock('alt', event.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="image-width">Ancho (px)</label>
							<input
								id="image-width"
								type="number"
								min={120}
								max={1600}
								value={selectedBlock.width ?? ''}
								onChange={(event) =>
									onUpdateBlock(
										'width',
										parseOptionalNumber(event.target.value)
									)
								}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="image-radius">Radio de la esquina</label>
							<input
								id="image-radius"
								type="number"
								min={0}
								max={120}
								value={selectedBlock.borderRadius ?? ''}
								onChange={(event) =>
									onUpdateBlock(
										'borderRadius',
										parseOptionalNumber(event.target.value)
									)
								}
							/>
						</div>
					</div>
					<div className="html-creator__field">
						<label htmlFor="image-align">Alineación</label>
						<select
							id="image-align"
							value={selectedBlock.align ?? 'center'}
							onChange={(event) =>
								onUpdateBlock('align', event.target.value as HtmlBlock['align'])
							}
						>
							{ALIGN_OPTIONS.map((option) => (
								<option key={option} value={option}>
									{ALIGN_LABELS[option] ?? option}
								</option>
							))}
						</select>
					</div>
				</>
			)}

			{type === 'button' && (
				<>
					<div className="html-creator__field">
						<label htmlFor="button-text">Etiqueta</label>
						<input
							id="button-text"
							type="text"
							value={selectedBlock.text ?? ''}
							onChange={(event) => onUpdateBlock('text', event.target.value)}
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="button-link">Enlace</label>
						<input
							id="button-link"
							type="text"
							placeholder="https://"
							value={selectedBlock.href ?? ''}
							onChange={(event) => onUpdateBlock('href', event.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="button-bg">Fondo</label>
							<input
								id="button-bg"
								type="color"
								value={selectedBlock.backgroundColor ?? '#2563eb'}
								onChange={(event) =>
									onUpdateBlock('backgroundColor', event.target.value)
								}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="button-color">Texto</label>
							<input
								id="button-color"
								type="color"
								value={selectedBlock.color ?? '#ffffff'}
								onChange={(event) => onUpdateBlock('color', event.target.value)}
							/>
						</div>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="button-radius">Radio de la esquina</label>
							<input
								id="button-radius"
								type="number"
								min={0}
								max={120}
								value={selectedBlock.borderRadius ?? ''}
								onChange={(event) =>
									onUpdateBlock(
										'borderRadius',
										parseOptionalNumber(event.target.value)
									)
								}
							/>
						</div>
						<div className="html-creator__field">
							<label htmlFor="button-align">Alineación</label>
							<select
								id="button-align"
								value={selectedBlock.align ?? 'left'}
								onChange={(event) =>
									onUpdateBlock(
										'align',
										event.target.value as HtmlBlock['align']
									)
								}
							>
								{ALIGN_OPTIONS.map((option) => (
									<option key={option} value={option}>
										{ALIGN_LABELS[option] ?? option}
									</option>
								))}
							</select>
						</div>
					</div>
					<label className="html-creator__checkbox">
						<input
							type="checkbox"
							checked={selectedBlock.targetBlank ?? false}
							onChange={(event) =>
								onUpdateBlock('targetBlank', event.target.checked)
							}
						/>
						Abrir en una pestaña nueva
					</label>
				</>
			)}

			{type === 'list' && (
				<>
					<div className="html-creator__field">
						<label htmlFor="list-items">Elementos (uno por línea)</label>
						<textarea
							id="list-items"
							rows={4}
							value={(selectedBlock.items ?? []).join('\n')}
							onChange={(event) => onUpdateListItems(event.target.value)}
						/>
					</div>
					<div className="html-creator__two-column">
						<div className="html-creator__field">
							<label htmlFor="list-align">Alineación</label>
							<select
								id="list-align"
								value={selectedBlock.align ?? 'left'}
								onChange={(event) =>
									onUpdateBlock(
										'align',
										event.target.value as HtmlBlock['align']
									)
								}
							>
								{ALIGN_OPTIONS.map((option) => (
									<option key={option} value={option}>
										{ALIGN_LABELS[option] ?? option}
									</option>
								))}
							</select>
						</div>
						<div className="html-creator__field">
							<label htmlFor="list-color">Color</label>
							<input
								id="list-color"
								type="color"
								value={selectedBlock.color ?? '#1f2937'}
								onChange={(event) => onUpdateBlock('color', event.target.value)}
							/>
						</div>
					</div>
				</>
			)}

			{type === 'divider' && (
				<div className="html-creator__two-column">
					<div className="html-creator__field">
						<label htmlFor="divider-color">Color</label>
						<input
							id="divider-color"
							type="color"
							value={selectedBlock.color ?? '#cbd5f5'}
							onChange={(event) => onUpdateBlock('color', event.target.value)}
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="divider-thickness">Grosor</label>
						<input
							id="divider-thickness"
							type="number"
							min={1}
							max={12}
							value={selectedBlock.thickness ?? 1}
							onChange={(event) =>
								onUpdateBlock(
									'thickness',
									parseOptionalNumber(event.target.value)
								)
							}
						/>
					</div>
				</div>
			)}

			<div className="html-creator__inspector-actions">
				<button
					type="button"
					onClick={() => onMoveBlock('up')}
					disabled={!canMoveUp}
				>
					Mover arriba
				</button>
				<button
					type="button"
					onClick={() => onMoveBlock('down')}
					disabled={!canMoveDown}
				>
					Mover abajo
				</button>
				<button
					type="button"
					className="html-creator__danger"
					onClick={onRemoveBlock}
				>
					Eliminar
				</button>
			</div>
		</section>
	);
};

export default InspectorPanel;

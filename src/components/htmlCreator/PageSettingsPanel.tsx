import { FONT_CHOICES } from './constants';
import type { PageSettings } from './types';

interface PageSettingsPanelProps {
	pageSettings: PageSettings;
	onChange: (changes: Partial<PageSettings>) => void;
}

const PageSettingsPanel = ({
	pageSettings,
	onChange
}: PageSettingsPanelProps) => (
	<section className="html-creator__panel">
		<h2 className="html-creator__panel-title">Página</h2>
		<div className="html-creator__field">
			<label htmlFor="page-background">Fondo</label>
			<input
				id="page-background"
				type="color"
				value={pageSettings.backgroundColor}
				onChange={(event) => onChange({ backgroundColor: event.target.value })}
			/>
		</div>
		<div className="html-creator__field">
			<label htmlFor="page-text-color">Texto principal</label>
			<input
				id="page-text-color"
				type="color"
				value={pageSettings.textColor}
				onChange={(event) => onChange({ textColor: event.target.value })}
			/>
		</div>
		<div className="html-creator__field">
			<label htmlFor="page-font">Familia tipográfica</label>
			<select
				id="page-font"
				value={pageSettings.fontFamily}
				onChange={(event) => onChange({ fontFamily: event.target.value })}
			>
				{FONT_CHOICES.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
		<div className="html-creator__two-column">
			<div className="html-creator__field">
				<label htmlFor="page-width">Ancho máximo (px)</label>
				<input
					id="page-width"
					type="number"
					min={480}
					max={1440}
					value={pageSettings.maxWidth}
					onChange={(event) =>
						onChange({ maxWidth: Number(event.target.value) })
					}
				/>
			</div>
			<div className="html-creator__field">
				<label htmlFor="page-padding">Relleno (px)</label>
				<input
					id="page-padding"
					type="number"
					min={16}
					max={160}
					value={pageSettings.padding}
					onChange={(event) =>
						onChange({ padding: Number(event.target.value) })
					}
				/>
			</div>
		</div>
		<div className="html-creator__field">
			<label htmlFor="page-gap">Espaciado vertical (px)</label>
			<input
				id="page-gap"
				type="number"
				min={8}
				max={120}
				value={pageSettings.gap}
				onChange={(event) => onChange({ gap: Number(event.target.value) })}
			/>
		</div>
		<p className="html-creator__section-label">Estructura de la app</p>
		<label className="html-creator__checkbox" htmlFor="page-show-header">
			<input
				type="checkbox"
				id="page-show-header"
				checked={pageSettings.showHeader}
				onChange={(event) => onChange({ showHeader: event.target.checked })}
			/>
			<span>Incluir encabezado</span>
		</label>
		{pageSettings.showHeader && (
			<>
				<div className="html-creator__two-column">
					<div className="html-creator__field">
						<label htmlFor="page-header-background">Fondo del encabezado</label>
						<input
							id="page-header-background"
							type="color"
							value={pageSettings.headerBackgroundColor}
							onChange={(event) =>
								onChange({ headerBackgroundColor: event.target.value })
							}
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="page-header-text">
							Color del texto del encabezado
						</label>
						<input
							id="page-header-text"
							type="color"
							value={pageSettings.headerTextColor}
							onChange={(event) =>
								onChange({ headerTextColor: event.target.value })
							}
						/>
					</div>
				</div>
				<div className="html-creator__field">
					<label htmlFor="page-header-title">Título del encabezado</label>
					<input
						id="page-header-title"
						type="text"
						value={pageSettings.headerTitle}
						onChange={(event) => onChange({ headerTitle: event.target.value })}
					/>
				</div>
				<div className="html-creator__field">
					<label htmlFor="page-header-links">
						Enlaces del encabezado (uno por línea)
					</label>
					<textarea
						id="page-header-links"
						value={pageSettings.headerLinks.join('\n')}
						onChange={(event) =>
							onChange({
								headerLinks: event.target.value.replace(/\r/g, '').split('\n')
							})
						}
					/>
				</div>
				<div className="html-creator__field">
					<label htmlFor="page-header-padding">
						Relleno del encabezado (px)
					</label>
					<input
						id="page-header-padding"
						type="number"
						min={8}
						max={160}
						value={pageSettings.headerPadding}
						onChange={(event) =>
							onChange({ headerPadding: Number(event.target.value) })
						}
					/>
				</div>
			</>
		)}
		<label className="html-creator__checkbox" htmlFor="page-show-footer">
			<input
				type="checkbox"
				id="page-show-footer"
				checked={pageSettings.showFooter}
				onChange={(event) => onChange({ showFooter: event.target.checked })}
			/>
			<span>Incluir pie de página</span>
		</label>
		{pageSettings.showFooter && (
			<>
				<div className="html-creator__two-column">
					<div className="html-creator__field">
						<label htmlFor="page-footer-background">
							Fondo del pie de página
						</label>
						<input
							id="page-footer-background"
							type="color"
							value={pageSettings.footerBackgroundColor}
							onChange={(event) =>
								onChange({ footerBackgroundColor: event.target.value })
							}
						/>
					</div>
					<div className="html-creator__field">
						<label htmlFor="page-footer-text">
							Color del texto del pie de página
						</label>
						<input
							id="page-footer-text"
							type="color"
							value={pageSettings.footerTextColor}
							onChange={(event) =>
								onChange({ footerTextColor: event.target.value })
							}
						/>
					</div>
				</div>
				<div className="html-creator__field">
					<label htmlFor="page-footer-copy">Mensaje del pie de página</label>
					<textarea
						id="page-footer-copy"
						value={pageSettings.footerText}
						onChange={(event) => onChange({ footerText: event.target.value })}
					/>
				</div>
				<div className="html-creator__field">
					<label htmlFor="page-footer-links">
						Enlaces del pie de página (uno por línea)
					</label>
					<textarea
						id="page-footer-links"
						value={pageSettings.footerLinks.join('\n')}
						onChange={(event) =>
							onChange({
								footerLinks: event.target.value.replace(/\r/g, '').split('\n')
							})
						}
					/>
				</div>
				<div className="html-creator__field">
					<label htmlFor="page-footer-padding">
						Relleno del pie de página (px)
					</label>
					<input
						id="page-footer-padding"
						type="number"
						min={8}
						max={160}
						value={pageSettings.footerPadding}
						onChange={(event) =>
							onChange({ footerPadding: Number(event.target.value) })
						}
					/>
				</div>
			</>
		)}
	</section>
);

export default PageSettingsPanel;

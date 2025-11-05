import type { CopyStatus } from './types';

interface ExportPanelProps {
	generatedHtml: string;
	copyStatus: CopyStatus;
	onCopy: () => Promise<void> | void;
}

const ExportPanel = ({
	generatedHtml,
	copyStatus,
	onCopy
}: ExportPanelProps) => (
	<section className="html-creator__panel html-creator__panel--compact">
		<h2 className="html-creator__panel-title">Exportar HTML</h2>
		<textarea
			className="html-creator__code"
			value={generatedHtml}
			readOnly
			rows={10}
		/>
		<button type="button" className="html-creator__primary" onClick={onCopy}>
			Copiar marcado
		</button>
		{copyStatus === 'copied' && (
			<p className="html-creator__status">Copiado al portapapeles.</p>
		)}
		{copyStatus === 'error' && (
			<p className="html-creator__status html-creator__status--error">
				No se pudo acceder al portapapeles. Selecciona el código y cópialo
				manualmente.
			</p>
		)}
	</section>
);

export default ExportPanel;

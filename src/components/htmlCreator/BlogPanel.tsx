import type { BlogEntry } from './types';

interface BlogPanelProps {
	blogTitle: string;
	setBlogTitle: (name: string) => void;
	onOpenCurrent: () => void;
	onSaveEntry: () => void;
	entries: BlogEntry[];
	onOpenEntry: (id: string) => void;
	onLoadEntry: (id: string) => void;
	onDeleteEntry: (id: string) => void;
}

const BlogPanel = ({
	blogTitle,
	setBlogTitle,
	onOpenCurrent,
	onSaveEntry,
	entries,
	onOpenEntry,
	onLoadEntry,
	onDeleteEntry
}: BlogPanelProps) => {
	return (
		<section className="html-creator__panel">
			<h2 className="html-creator__panel-title">Blog</h2>

			<div className="html-creator__field">
				<label htmlFor="blog-title">Título de la entrada</label>
				<input
					id="blog-title"
					type="text"
					placeholder="Mi nueva entrada"
					value={blogTitle}
					onChange={(e) => setBlogTitle(e.target.value)}
				/>
			</div>

			<div className="html-creator__button-grid">
				<button
					type="button"
					className="html-creator__primary"
					onClick={onOpenCurrent}
				>
					Abrir página construida
				</button>
				<button type="button" onClick={onSaveEntry}>
					Guardar entrada
				</button>
			</div>

			<p className="html-creator__section-label">Entradas guardadas</p>
			{entries.length === 0 ? (
				<p className="html-creator__empty">Aún no hay entradas.</p>
			) : (
				<div className="html-creator__layout-options">
					{entries.map((e) => (
						<div key={e.id} className="html-creator__layout-card">
							<div className="html-creator__layout-badge">
								{new Date(e.updatedAt).toLocaleString()}
							</div>
							<div className="html-creator__layout-title">{e.title}</div>
							<div
								className="html-creator__button-grid"
								style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}
							>
								<button type="button" onClick={() => onOpenEntry(e.id)}>
									Abrir
								</button>
								<button type="button" onClick={() => onLoadEntry(e.id)}>
									Cargar
								</button>
								<button type="button" onClick={() => onDeleteEntry(e.id)}>
									Eliminar
								</button>
							</div>
						</div>
					))}
				</div>
			)}
		</section>
	);
};

export default BlogPanel;

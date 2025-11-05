import { useMemo, useState, useCallback, useEffect } from 'react';
import '../HtmlCreator.css';
import type {
	CopyStatus,
	ElementType,
	HtmlBlock,
	PageSettings,
	UpdateBlockFn,
	BlogEntry
} from './types';
import { DEFAULT_SETTINGS } from './constants';
import {
	buildHtml,
	createBlock,
	resolvePreviewLayoutStyle,
	addChildToBlock,
	updateBlockById,
	removeBlockById,
	moveBlockById,
	canMoveInfo
} from './utils';
import AddBlockPanel from './AddBlockPanel';
import PageSettingsPanel from './PageSettingsPanel';
import InspectorPanel from './InspectorPanel';
import ExportPanel from './ExportPanel';
import PreviewCanvas from './PreviewCanvas';
import BlogPanel from './BlogPanel';

// Helper to find any block (including nested) by id
const findBlockById = (
	arr: HtmlBlock[],
	id: string | null
): HtmlBlock | null => {
	if (!id) return null;
	for (const b of arr) {
		if (b.id === id) return b;
		if (b.children && b.children.length) {
			const found = findBlockById(b.children, id);
			if (found) return found;
		}
	}
	return null;
};

const HtmlCreator = () => {
	const [blocks, setBlocks] = useState<HtmlBlock[]>([]);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [pageSettings, setPageSettings] =
		useState<PageSettings>(DEFAULT_SETTINGS);
	const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');

	// Blog entries
	const [blogTitle, setBlogTitle] = useState<string>('Mi nueva entrada');
	const [entries, setEntries] = useState<BlogEntry[]>([]);

	const selectedBlock = useMemo(
		() => findBlockById(blocks, selectedId),
		[blocks, selectedId]
	);
	// selectedIndex is no longer meaningful with nesting; we'll compute move availability via utils

	const generatedHtml = useMemo(
		() => buildHtml(blocks, pageSettings),
		[blocks, pageSettings]
	);

	const previewLayoutStyle = useMemo(
		() => resolvePreviewLayoutStyle(pageSettings),
		[pageSettings]
	);

	const flexDirectionData =
		pageSettings.layoutMode === 'flex' ? pageSettings.flexDirection : undefined;

	const handlePageSettingsChange = useCallback(
		(changes: Partial<PageSettings>) => {
			setPageSettings((prev) => ({
				...prev,
				...changes
			}));
		},
		[]
	);

	const handleAddBlock = useCallback(
		(type: ElementType) => {
			const newBlock = createBlock(type);
			setBlocks((prev) => {
				if (
					selectedBlock &&
					(selectedBlock.type === 'flex' || selectedBlock.type === 'grid') &&
					selectedId
				) {
					// Add inside the selected container and keep focus on the container
					return addChildToBlock(prev, selectedId, newBlock);
				}
				return [...prev, newBlock];
			});
			// Only shift selection to the new block when adding at the root level
			if (
				!selectedBlock ||
				(selectedBlock.type !== 'flex' && selectedBlock.type !== 'grid')
			) {
				setSelectedId(newBlock.id);
			}
		},
		[selectedBlock, selectedId]
	);

	const handleUpdateBlock: UpdateBlockFn = useCallback(
		(key, value) => {
			if (!selectedId) return;
			setBlocks((prev) =>
				updateBlockById(prev, selectedId, (b) => ({
					...b,
					[key]: value
				}))
			);
		},
		[selectedId]
	);

	const handleUpdateListItems = useCallback(
		(value: string) => {
			const items = value.replace(/\r/g, '').split('\n');
			handleUpdateBlock('items', items);
		},
		[handleUpdateBlock]
	);

	const handleRemoveBlock = useCallback(() => {
		if (!selectedId) return;
		setBlocks((prev) => removeBlockById(prev, selectedId));
		setSelectedId(null);
	}, [selectedId]);

	const handleMoveBlock = useCallback(
		(direction: 'up' | 'down') => {
			if (!selectedId) return;
			setBlocks((prev) => moveBlockById(prev, selectedId, direction));
		},
		[selectedId]
	);

	const handleMoveBlockById = useCallback(
		(blockId: string, direction: 'up' | 'down') => {
			setBlocks((prev) => moveBlockById(prev, blockId, direction));
		},
		[]
	);

	const handleSelectBlock = useCallback((blockId: string | null) => {
		setSelectedId(blockId);
	}, []);

	const handleCopy = useCallback(async () => {
		try {
			if (navigator.clipboard && 'writeText' in navigator.clipboard) {
				await navigator.clipboard.writeText(generatedHtml);
			} else {
				const helper = document.createElement('textarea');
				helper.value = generatedHtml;
				helper.style.position = 'fixed';
				helper.style.left = '0';
				helper.style.top = '0';
				helper.style.opacity = '0';
				document.body.appendChild(helper);
				helper.focus();
				helper.select();
				document.execCommand('copy');
				document.body.removeChild(helper);
			}
			setCopyStatus('copied');
			setTimeout(() => setCopyStatus('idle'), 2000);
		} catch (_) {
			setCopyStatus('error');
			setTimeout(() => setCopyStatus('idle'), 3000);
		}
	}, [generatedHtml]);

	const { canUp: canMoveUp, canDown: canMoveDown } = selectedId
		? canMoveInfo(blocks, selectedId)
		: { canUp: false, canDown: false };

	// --- LocalStorage helpers ---
	const STORAGE_KEY = 'htmlCreator:blogEntries';
	const loadSavedFromStorage = useCallback(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (!raw) return [] as BlogEntry[];
			const parsed = JSON.parse(raw) as BlogEntry[];
			return Array.isArray(parsed) ? parsed : [];
		} catch {
			return [] as BlogEntry[];
		}
	}, []);

	useEffect(() => {
		setEntries(loadSavedFromStorage());
	}, [loadSavedFromStorage]);

	const persistSaved = useCallback((list: BlogEntry[]) => {
		setEntries(list);
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
		} catch {}
	}, []);

	// Open full constructed page in a new tab
	const openHtmlPage = useCallback((html: string) => {
		const blob = new Blob([html], { type: 'text/html' });
		const url = URL.createObjectURL(blob);
		window.open(url, '_blank', 'noopener');
		// Optional revoke after some time
		setTimeout(() => URL.revokeObjectURL(url), 10000);
	}, []);

	const handleOpenCurrent = useCallback(() => {
		openHtmlPage(generatedHtml);
	}, [generatedHtml, openHtmlPage]);

	const handleSaveEntry = useCallback(() => {
		const id = crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);
		const now = Date.now();
		const entry: BlogEntry = {
			id,
			title: blogTitle.trim() || 'Entrada sin título',
			createdAt: now,
			updatedAt: now,
			blocks,
			pageSettings
		};
		const next = [...entries, entry];
		persistSaved(next);
	}, [blogTitle, blocks, pageSettings, entries, persistSaved]);

	const handleOpenEntry = useCallback(
		(id: string) => {
			const found = entries.find((e) => e.id === id);
			if (!found) return;
			const html = buildHtml(found.blocks, found.pageSettings);
			openHtmlPage(html);
		},
		[entries, openHtmlPage]
	);

	const handleLoadEntry = useCallback(
		(id: string) => {
			const found = entries.find((e) => e.id === id);
			if (!found) return;
			setBlogTitle(found.title);
			setBlocks(found.blocks);
			setPageSettings(found.pageSettings);
		},
		[entries]
	);

	const handleDeleteEntry = useCallback(
		(id: string) => {
			const next = entries.filter((e) => e.id !== id);
			persistSaved(next);
		},
		[entries, persistSaved]
	);

	return (
		<div className="html-creator">
			<aside className="html-creator__sidebar html-creator__sidebar--left">
				<section className="html-creator__panel">
					<h1 className="html-creator__heading">Constructor de páginas web</h1>
					<p className="html-creator__subheading">
						Compón secciones hero, testimonios y llamados a la acción con
						bloques reutilizables.
					</p>
				</section>

				<AddBlockPanel onAddBlock={handleAddBlock} />
				<BlogPanel
					blogTitle={blogTitle}
					setBlogTitle={setBlogTitle}
					onOpenCurrent={handleOpenCurrent}
					onSaveEntry={handleSaveEntry}
					entries={entries}
					onOpenEntry={handleOpenEntry}
					onLoadEntry={handleLoadEntry}
					onDeleteEntry={handleDeleteEntry}
				/>
				<PageSettingsPanel
					pageSettings={pageSettings}
					onChange={handlePageSettingsChange}
				/>
				<ExportPanel
					generatedHtml={generatedHtml}
					copyStatus={copyStatus}
					onCopy={handleCopy}
				/>
			</aside>

			<PreviewCanvas
				blocks={blocks}
				selectedId={selectedId}
				onSelectBlock={handleSelectBlock}
				pageSettings={pageSettings}
				previewLayoutStyle={previewLayoutStyle}
				flexDirectionData={flexDirectionData}
				onMoveBlockById={handleMoveBlockById}
			/>

			<aside className="html-creator__sidebar html-creator__sidebar--right">
				{selectedBlock ? (
					<InspectorPanel
						selectedBlock={selectedBlock}
						onUpdateBlock={handleUpdateBlock}
						onUpdateListItems={handleUpdateListItems}
						onMoveBlock={handleMoveBlock}
						onRemoveBlock={handleRemoveBlock}
						canMoveUp={canMoveUp}
						canMoveDown={canMoveDown}
					/>
				) : (
					<section className="html-creator__panel">
						<h2 className="html-creator__panel-title">Inspector</h2>
						<p className="html-creator__empty">
							Selecciona un bloque en la vista previa para editar su contenido y
							estilo.
						</p>
					</section>
				)}
			</aside>
		</div>
	);
};

export default HtmlCreator;

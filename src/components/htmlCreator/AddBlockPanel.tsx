import type { ElementType } from './types';

interface AddBlockPanelProps {
	onAddBlock: (type: ElementType) => void;
}

const AddBlockPanel = ({ onAddBlock }: AddBlockPanelProps) => (
	<section className="html-creator__panel">
		<h2 className="html-creator__panel-title">Agregar bloque</h2>
		<div className="html-creator__button-grid">
			<button type="button" onClick={() => onAddBlock('flex')}>
				Contenedor flex
			</button>
			<button type="button" onClick={() => onAddBlock('grid')}>
				Contenedor grid
			</button>
			<button type="button" onClick={() => onAddBlock('heading')}>
				Encabezado
			</button>
			<button type="button" onClick={() => onAddBlock('paragraph')}>
				Párrafo
			</button>
			<button type="button" onClick={() => onAddBlock('image')}>
				Imagen
			</button>
			<button type="button" onClick={() => onAddBlock('button')}>
				Botón
			</button>
			<button type="button" onClick={() => onAddBlock('list')}>
				Lista
			</button>
			<button type="button" onClick={() => onAddBlock('divider')}>
				Separador
			</button>
			<button type="button" onClick={() => onAddBlock('card')}>
				Tarjeta
			</button>
			<button type="button" onClick={() => onAddBlock('testimonial')}>
				Testimonio
			</button>
			<button type="button" onClick={() => onAddBlock('calendarMonth')}>
				Calendario mensual
			</button>
			<button type="button" onClick={() => onAddBlock('calendarAgenda')}>
				Calendario agenda
			</button>
		</div>
	</section>
);

export default AddBlockPanel;

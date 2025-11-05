# Documentación del Proyecto: Constructor de Páginas (Tema Amazonía) y Blog

Esta guía explica qué cambios se implementaron, cómo usar correctamente la aplicación, y qué funcionalidades ofrece y no ofrece.

## 1. Visión general

La aplicación es un constructor visual de páginas web hecho con React + TypeScript (Vite). Permite componer bloques (encabezados, párrafos, imágenes, botones, listas, separadores y contenedores flex/grid), ajustar la presentación, exportar el HTML resultante y —ahora— gestionar entradas de un blog, abriendo la página completa construida en una pestaña con un solo clic.

- Estilo visual: inspirado en la Amazonía (paleta verde/teal y acentos naturales).
- Idioma: interfaz y marcado predeterminados en español (es-ES).
- Persistencia: entradas de blog guardadas en `localStorage`.

## 2. ¿Qué se implementó exactamente?

### 2.1. Localización y corrección de acentos

- Todas las cadenas visibles están en español con acentos verdaderos (no secuencias `\u00..`).
- Se revisaron los componentes y utilidades bajo `src/components/htmlCreator/*`.

### 2.2. Tema Amazonía

- Archivo: `src/components/HtmlCreator.css`.
- Cambios: acentos de foco y hover, selección de bloques, degradados laterales, colores de tipografía y contenedores.
- Objetivo: una UI con tonos verdes (emerald/teal), legible y con buen contraste.

### 2.3. Defaults del lienzo (la página que construyes)

- Archivo: `src/components/htmlCreator/constants.ts`.
- Fondo claro verdoso, texto verde profundo, header/footer en verde selva con texto menta.
- Botón predeterminado del contenido en verde (archivo `utils.ts`).

### 2.4. Gestión de entradas de Blog y apertura de página completa

- Nuevo tipo `BlogEntry` en `src/components/htmlCreator/types.ts`.
- Nuevo panel `BlogPanel.tsx` con acciones: **Abrir página construida**, **Guardar entrada**, y listado de entradas guardadas con **Abrir / Cargar / Eliminar**.
- Integración en `HtmlCreator.tsx`:
  - Estado `blogTitle` y `entries`.
  - Persistencia en `localStorage` (clave `htmlCreator:blogEntries`).
  - Apertura de la página construida en una pestaña nueva usando un `Blob` de tipo `text/html` con el HTML generado por `buildHtml`.

## 3. Cómo usar la aplicación

### 3.1. Ejecutar en local (opcional)

```powershell
pnpm install
pnpm dev
```

- Abre la URL que te indique Vite (usualmente `http://localhost:5173`).

### 3.2. Construir tu página

1. En la barra izquierda, usa **Agregar bloque** para insertar contenedores y contenidos.
2. Selecciona un bloque en el lienzo (centro) para editar sus propiedades en el **Inspector** (barra derecha):
   - Alineación, color, tamaño, radios, etc.
   - Para contenedores Flex/Grid: dirección, wrap, columnas, min-width y separación.
3. En **Página** ajusta el diseño global: ancho máximo, relleno, tipografía, gap y shell (encabezado/pie con colores, links, etc.).

### 3.3. Panel “Blog”

- **Título de la entrada**: el nombre que se guardará.
- **Abrir página construida**: abre una pestaña nueva con la página completa (HTML standalone) de la **entrada actual**.
- **Guardar entrada**: persiste la entrada actual (bloques + ajustes de página) en `localStorage`.
- **Entradas guardadas**:
  - **Abrir**: abre esa entrada como página completa (pestaña nueva).
  - **Cargar**: trae esa entrada al editor para seguir editándola.
  - **Eliminar**: la quita de `localStorage`.

Notas:

- Al guardar, la entrada conserva los bloques y la configuración de página exacta.
- Puedes tener múltiples entradas; cada una se puede abrir como página construida.

### 3.4. Exportar HTML

- Panel **Exportar HTML**: muestra el código final de la página (independiente).
- **Copiar marcado** envía el HTML al portapapeles.

## 4. Estructura de archivos relevante

- `src/components/HtmlCreator.css`: Estilos del editor (tema Amazonía).
- `src/components/htmlCreator/HtmlCreator.tsx`: Orquestación, estado de bloques, ajustes, paneles y blog.
- `src/components/htmlCreator/BlogPanel.tsx`: UI para entradas de blog.
- `src/components/htmlCreator/constants.ts`: Valores por defecto y presets de layout.
- `src/components/htmlCreator/utils.ts`: Creación de bloques, construcción del HTML final (`buildHtml`).
- `src/components/htmlCreator/*Panel.tsx`: Paneles de agregar, página, inspector, exportar, y previsualización.

## 5. Cómo funciona abrir la página completa

- Se genera el HTML final con `buildHtml(blocks, pageSettings)`.
- Se crea un `Blob` de tipo `text/html` y se obtiene una URL (via `URL.createObjectURL`).
- Se abre en una pestaña nueva (`window.open(url, '_blank', 'noopener')`).
- La URL del objeto se revoca tras unos segundos para liberar memoria.

## 6. Funcionalidades disponibles

- Composición de bloques: encabezado (H1–H6), párrafo, imagen, botón, lista, separador.
- Contenedores Flex y Grid con anidamiento de bloques.
- Ajustes globales de página (fondo, texto, tipografía, ancho, relleno, gap).
- Shell (encabezado/pie): colores, título, links, padding.
- Exportar HTML standalone.
- Tema Amazonía aplicado a todo el editor.
- Entradas de blog: guardar, listar, abrir (como página completa) y cargar para editar; eliminar.
- Persistencia local via `localStorage`.

## 7. Límites (lo que NO ofrece por ahora)

- No hay backend ni base de datos: todo se guarda en el navegador (puede perderse al limpiar datos del sitio o cambiar de dispositivo/navegador).
- No hay SEO avanzado ni sitemap automatizado para múltiples entradas.
- No hay sistema de rutas ni navegación entre entradas; cada entrada se abre como una página estática independiente.
- No hay subida de imágenes: se usan URLs públicas.
- No hay edición colaborativa en tiempo real.
- No hay autenticación de usuarios.

## 8. Personalización y extensiones sugeridas

- Cambiar tema: edita colores en `HtmlCreator.css` y `DEFAULT_SETTINGS` (`constants.ts`).
- Tipografías: ajusta `FONT_CHOICES` en `constants.ts`.
- Nuevos bloques: extiende `types.ts` y `utils.ts` (creación y render) + UI del `InspectorPanel.tsx`.
- Exportar/Importar entradas: agregar botones para descargar/subir un JSON con `entries`.
- Índice del blog: generar una “home” con listado de entradas (link a cada HTML generado).
- Control de versiones: guardar múltiples revisiones por entrada.

## 9. Resolución de problemas

- “No veo acentos correctamente”: verifica que no haya `\u00..` en las cadenas del UI; en el proyecto ya están reemplazados por caracteres acentuados reales.
- “No se abre la página”: algunos navegadores bloquean popups; asegúrate de permitir ventanas emergentes para el sitio local.
- “Perdí mis entradas”: `localStorage` es local al navegador. Exportar/Importar JSON (si se añade) mitigaría esto.

## 10. Comandos útiles (opcional)

```powershell
# Instalar dependencias
pnpm install

# Modo desarrollo
pnpm dev

# Lint (si lo usas)
pnpm lint

# Build de producción y preview
pnpm build
pnpm preview
```

## 11. Créditos técnicos

- React 19 + Vite 7 + TypeScript 5.
- Diseño de bloques y generación de HTML manual (sin libs de maquetación externas).
- Persistencia en `localStorage` y apertura de HTML con `Blob`.

---

Si deseas que agregue exportación/importación de entradas, una portada con índice del blog, o un modo oscuro compatible con el tema Amazonía, indícamelo y lo implemento.

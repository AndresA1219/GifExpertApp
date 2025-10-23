## GifExpertApp

Buscador de GIFs construido con React que consume la API de Giphy. Permite añadir categorías, obtener resultados en tiempo real y visualizar las imágenes en una grilla responsiva.

> Proyecto creado con Vite

---

## 🚀 Características

- Búsqueda de GIFs por categoría (usa Giphy API)
- Prevención de categorías duplicadas
- Indicador de carga mientras llegan los resultados
- Renderizado de listas con keys estables y tarjetas con imagen y título
- Arquitectura simple con componentes y un custom hook reutilizable
- Pruebas unitarias de componentes, hooks y helpers

---

## 🧰 Tecnologías utilizadas

- React 18 (componentes funcionales y hooks)
- Vite 5 (+ @vitejs/plugin-react)

---

## 📦 Scripts disponibles

- dev: levanta el servidor de desarrollo de Vite
- build: genera el build de producción
- preview: sirve el build de producción localmente
- lint: corre ESLint con reglas para JS/JSX

---

## 📁 Estructura del proyecto (resumen)

- src/
	- GifExpertApp.jsx: componente raíz y estado de categorías
	- main.jsx: punto de entrada con ReactDOM.createRoot
	- components/
		- AddCategory.jsx: input controlado y envío de nueva categoría al padre
		- GifGrid.jsx: renderiza título, loading y grilla de resultados
		- GifItem.jsx: tarjeta simple con imagen y título
		- index.js: barrel file de componentes
	- hooks/
		- useFetchGifs.js: custom hook para buscar y exponer { images, isLoading }
	- helpers/
		- getGifs.js: llamada HTTP a Giphy y mapeo a { id, title, url }

---

## 🧠 Conceptos aprendidos y aplicados

- Componentización y composición de UI
- Manejo de estado con useState
- Efectos y ciclo de vida con useEffect
- Creación de custom hooks (separación de lógica de obtención de datos)
- Comunicación hijo → padre mediante callbacks (onNewCategory)
- Formularios controlados (input value, onChange, preventDefault)
- Renderizado condicional (loading)
- Renderizado de listas y uso correcto de keys
- Consumo de APIs REST con fetch y transformación de respuestas
- Validación de props con PropTypes

---

## 🔑 API utilizada

- Giphy Search API: https://api.giphy.com/v1/gifs/search
- Parámetros principales: api_key, q, limit
- La función helper `getGifs(category)` retorna un arreglo de objetos: { id, title, url }

Nota: Actualmente la API key está codificada en `src/helpers/getGifs.js` para fines educativos. Para producción se recomienda usar variables de entorno.

---

## ▶️ Cómo ejecutar el proyecto

Requisitos:
- Node.js 18 o superior (requerido por Vite 5)

Pasos en Windows (cmd):

1. Instalar dependencias:
	 - npm install
2. Ejecutar en modo desarrollo:
	 - npm run dev
3. Abrir el enlace que muestra Vite (por defecto http://localhost:5173)

Opcional:
- Linting: npm run lint

---

---

## 🏗️ Build y despliegue

Generar build de producción:
- npm run build

Previsualizar el build:
- npm run preview

Despliegue en GitHub Pages (opcional):
- Este repositorio incluye una carpeta `docs/` con un build estático, útil para GitHub Pages. Puedes regenerarla con `npm run build` (salida por defecto en `dist/`) y copiar el contenido a `docs/`, o configurar Vite para emitir directamente en `docs/` y establecer `base` según el repositorio.

---

## 📝 Notas y buenas prácticas

- Evitar exponer API keys en el código. Usar variables de entorno (por ejemplo con Vite: `import.meta.env.VITE_GIPHY_API_KEY`).
- Manejar errores y estados vacíos en la UI (p.ej. cuando no hay resultados).
- Considerar paginación o lazy-loading para más resultados.
- Tests: mantener mocks aislados y probar tanto caminos felices como edge cases.

---

## 📚 Referencias útiles

- React: https://react.dev/
- Vite: https://vitejs.dev/
- Giphy API: https://developers.giphy.com/

---

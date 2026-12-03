# Paso Urbano

Paso Urbano es un catálogo web de calzado casual y deportivo desarrollado
con React. El proyecto permitirá explorar el catálogo, consultar el detalle
de los productos y solicitar orientación mediante un asistente de IA.

## Vista de Inicio y biografía

Es la pantalla de entrada a Paso Urbano. Presentará la marca y el perfil de
su fundadora, y permitirá acceder al catálogo y al formulario de contacto.

### Requisitos de la vista

- Mostrar el título de la página y un encabezado con el menú de navegación.
- Incluir un banner con una imagen representativa y una descripción del perfil.
- Presentar una biografía con al menos tres elementos, como el origen de la
  marca, la trayectoria de la fundadora y su motivación.
- Mostrar enlaces a un mínimo de dos redes sociales.
- Incluir un botón **Ver catálogo** que lleve al listado de productos.
- Incluir un botón **Contactar** que lleve al formulario de contacto.
- Incluir un pie de página con información de resumen.

## Vista de Tecnologías y estudios

Esta vista presentará las tecnologías utilizadas en Paso Urbano, las
herramientas de inteligencia artificial empleadas durante el desarrollo
y la formación y experiencia laboral del perfil presentado.

## Vista de Catálogo y detalle

Permite explorar el calzado casual y deportivo de Paso Urbano, filtrar
los productos y consultar sus detalles en un panel lateral. Se puede
acceder desde el menú o desde el botón **Ver catálogo** del Inicio.

### Requisitos y funcionamiento

- Las tarjetas muestran cinco datos: imagen, nombre, categoría, precio
  en pesos colombianos y disponibilidad.
- El listado muestra hasta 10 productos por página. Con los 12 productos
  de ejemplo, se ven 10 en la primera página y 2 en la segunda.
- El selector de categoría y la búsqueda por nombre se aplican con
  **Filtrar**. **Limpiar filtros** restaura el listado completo. Ambas
  acciones vuelven a la primera página.
- La categoría aplicada se comparte entre el Catálogo y Propuesta de valor.
- **Ver esta colección** desde el carrusel aplica su categoría, limpia la
  búsqueda y abre el Catálogo desde la primera página.
- **Ver detalle** abre un panel lateral con los cinco datos de la
  tarjeta, más tallas, color y material. Al cerrarlo se conserva la
  página y los filtros aplicados.

### Requisitos de la vista

- Mostrar el título de la vista.
- Presentar al menos tres tarjetas de tecnologías, cada una con una
  imagen y una descripción de su uso en el proyecto.
- Describir al menos dos herramientas de IA utilizadas.
- Incluir los estudios y certificaciones del perfil presentado.
- Mostrar una línea de tiempo con al menos tres experiencias laborales.

## Vista de Chat y contacto

Esta vista permitirá consultar al asistente de IA sobre el calzado de Paso
Urbano y enviar solicitudes de información o pedidos especiales.

## Vista de Propuesta de valor

Presenta las colecciones de Paso Urbano y orienta al visitante para
elegir calzado según el uso que le dará.

### Requisitos y funcionamiento

- Se accede desde la opción **Propuesta de valor** del menú.
- La primera sección muestra un carrusel de las colecciones Casual y
  Deportivo, con botones **Anterior** y **Siguiente** y un indicador
  de la diapositiva actual.
- La segunda sección ofrece una guía para elegir calzado de uso diario
  o deportivo según el ajuste, la comodidad y el material.
- La vista incluye un pie de página.

### Requisitos de la vista

- Mostrar el título de la vista.
- Permitir enviar mensajes y recibir respuestas mediante la API de un modelo de IA.
- Guardar el historial de la conversación.
- Incluir un formulario con nombre, apellidos, correo electrónico, teléfono y
  descripción de la solicitud. Todos los campos son obligatorios.
- Validar que el nombre y los apellidos solo admitan letras y tengan un máximo
  de 20 caracteres por campo.
- Validar que el correo tenga un formato válido y que el teléfono solo admita números.
- Incluir un botón de envío y mostrar un mensaje de confirmación después de un envío correcto.

Las solicitudes se guardan localmente para la demostración en
`server/data/solicitudes.jsonl`. El formulario no envía correos.

## Cómo ejecutar el proyecto

1. Comprueba que tienes Node.js y npm instalados. El proyecto se probó con
   Node.js 24.16.0 y npm 11.13.0.
2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Crea el archivo local `.env` a partir de `.env.example` y agrega tu clave
   de Gemini en `GEMINI_API_KEY`. Puedes dejar `GEMINI_MODEL` como
   `gemini-3.8-flash`. No compartas ni subas `.env`; la clave solo se usa en
   el servidor y no debe llevar el prefijo `VITE_`.

   ```bash
   cp .env.example .env
   ```

4. Abre dos terminales en la carpeta del proyecto. En la primera, inicia
   la API local:

   ```bash
   npm run dev:server
   ```

5. En la segunda, inicia Vite:

   ```bash
   npm run dev
   ```

6. Abre en el navegador la dirección que Vite muestra junto a `Local`.
   Vite reenvía las solicitudes `/api` al servidor local en
   `127.0.0.1:3001`.
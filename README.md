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

## Cómo ejecutar el proyecto

1. Clona el repositorio y abre la carpeta `PasoUrbano` en Visual Studio Code.
2. Comprueba que tienes Node.js y npm instalados. El proyecto se probó con
   Node.js 24.16.0 y npm 11.13.0.
3. Instala las dependencias e inicia el servidor local:

   ```bash
   npm install
   npm run dev
   ```

4. Abre en el navegador la dirección que Vite muestra junto a `Local`.
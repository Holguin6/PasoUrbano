# Paso Urbano

![Calzado casual y deportivo de Paso Urbano](public/banner-paso-urbano.png)

**Paso Urbano es una empresa ficticia de calzado casual y deportivo creada por
nuestro equipo para este proyecto académico.** Su catálogo permite explorar
productos, conocer las colecciones, consultar una guía para elegir calzado y
probar un asistente de IA y un formulario de contacto. La fundadora, los
productos, los precios y la disponibilidad son datos de demostración.

## Contenido

- [Vistas del proyecto](#vistas-del-proyecto)
- [Características del sistema](#características-del-sistema)
- [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)

## Vistas del proyecto

### Inicio y biografía

Inicio presenta la marca y una biografía de Valeria Ríos, fundadora ficticia de
Paso Urbano. Instagram y Facebook aparecen como texto. El botón **Ver
catálogo** lleva al listado de productos y **Contactar** lleva a la vista de
chat y contacto.

**Requisitos de la vista**

- Mostrar el título de la página y el menú de navegación.
- Presentar un banner con una imagen de calzado.
- Incluir una biografía sobre el origen de la marca, su fundadora y el propósito
  del catálogo.
- Mostrar Instagram y Facebook como texto.
- Ofrecer los botones **Ver catálogo** y **Contactar**.

### Tecnologías y estudios

Esta vista presenta las tecnologías usadas en el proyecto, las herramientas de
IA y el perfil académico y laboral ficticio de Valeria Ríos.

**Requisitos de la vista**

- Presentar React para construir la interfaz mediante componentes
  reutilizables.
- Presentar JavaScript como lenguaje para la lógica y el comportamiento.
- Presentar Vite como herramienta de desarrollo y compilación.
- Mencionar ChatGPT como apoyo para orientar el proyecto y GitHub Copilot como
  apoyo para editar el código.
- Mostrar la formación en Tecnología en Gestión Comercial (2019–2021) y el
  curso de Comercio Electrónico y Marketing Digital (2022).
- Mostrar estas tres experiencias del perfil:
  - 2021–2022: asesora de ventas en una tienda de calzado.
  - 2023–2024: coordinadora de catálogos digitales en una tienda de moda.
  - 2025–actualidad: fundadora de Paso Urbano.

### Catálogo y detalle

El Catálogo permite explorar 12 productos Casual y Deportivo. Se accede desde
la opción **Catálogo** del menú o desde **Ver catálogo** en Inicio.

**Requisitos de la vista**

- Mostrar en cada tarjeta cinco datos: imagen, nombre, categoría, precio en
  pesos colombianos y disponibilidad.
- Mostrar hasta 10 productos por página, con controles **Anterior** y
  **Siguiente**.
- Permitir filtrar por categoría y buscar por nombre. La búsqueda no distingue
  mayúsculas de minúsculas.
- Aplicar los filtros al pulsar **Filtrar**. **Limpiar filtros** restaura el
  listado y ambas acciones vuelven a la primera página.
- Mostrar un mensaje si no hay productos que coincidan.
- Abrir con **Ver detalle** un panel lateral que presenta ocho datos: imagen,
  nombre, categoría, precio, disponibilidad, tallas, color y material.
- Cerrar el panel con **Cerrar** o con la tecla Escape; al cerrarlo se
  conservan los filtros y la página.
- Compartir con Propuesta de valor la categoría mediante `useContext`.
  **Ver esta colección** aplica su categoría, limpia la búsqueda y navega al
  Catálogo desde la primera página.

### Chat y contacto

Esta vista reúne un chat con Gemini y un formulario para solicitudes de
información o consultas. El historial del chat se conserva en el
`localStorage` del navegador. Las solicitudes se guardan localmente en
`server/data/solicitudes.jsonl`; el formulario no envía correos.

**Requisitos de la vista**

- Permitir enviar mensajes al asistente de calzado y recibir respuestas de
  Gemini mediante el servidor local.
- Conservar el historial del chat en el navegador.
- Incluir un formulario con nombre, apellidos, correo electrónico, teléfono y
  descripción de la consulta o proyecto. Todos los campos son obligatorios.
- Limitar nombre y apellidos a un máximo de 20 caracteres por campo y aceptar
  solo letras, incluidas las letras con tilde y la ñ.
- Validar el formato del correo electrónico y aceptar solo dígitos en el
  teléfono.
- Guardar las solicitudes localmente y mostrar una confirmación cuando se
  guardan correctamente.
- Mostrar errores si falla la conexión, la validación o el guardado.

### Propuesta de valor

Esta vista presenta las colecciones Casual y Deportivo en un carrusel y ofrece
una guía para elegir calzado según el uso diario o deportivo. Su pie de página
es compartido con el resto de la aplicación.

**Requisitos de la vista**

- Acceder a la vista desde **Propuesta de valor** en el menú.
- Navegar las colecciones con los controles **Anterior** y **Siguiente** y
  mostrar el indicador de la diapositiva actual.
- Permitir usar **Ver esta colección** para abrir el Catálogo con la categoría
  de la diapositiva aplicada y la búsqueda por nombre limpia.
- Orientar la elección de calzado según ajuste, comodidad y material, tanto
  para uso diario como para actividades deportivas.
- Mantener un diseño adaptable a escritorio y celular.

## Características del sistema

- **React y Vite** construyen y sirven la interfaz de usuario.
- **JavaScript** implementa la lógica de la aplicación y sus componentes.
- **Node.js** ejecuta el servidor local que recibe las solicitudes de chat y
  contacto.
- **Gemini** genera las respuestas del asistente de calzado.
- **`createContext` y `useContext`** comparten la categoría seleccionada entre
  el carrusel de Propuesta de valor y el Catálogo.

## Cómo ejecutar el proyecto

### Requisitos

Se requiere Node.js y npm. El proyecto se probó con **Node.js 24.16.0** y
**npm 11.13.0**.

### Clonar e instalar

```bash
git clone https://github.com/Holguin6/PasoUrbano.git
cd PasoUrbano
npm install
```

### Configurar Gemini

Crea `.env` a partir de `.env.example`. En PowerShell:

```powershell
Copy-Item .env.example .env
```

En Bash:

```bash
cp .env.example .env
```

Agrega en `.env` tu propia clave de Gemini y configura el modelo probado:

```dotenv
GEMINI_API_KEY=tu_clave_personal_de_Gemini
GEMINI_MODEL=gemini-3.1-flash-lite
```

Cada persona debe usar su propia clave. No compartas ni subas `.env` al
repositorio; la clave se utiliza solo en el servidor y no debe llevar el
prefijo `VITE_`. La plantilla `.env.example` deja `GEMINI_API_KEY` vacía.

### Iniciar la aplicación

Abre dos terminales en la carpeta del proyecto. En la primera, inicia el
servidor de chat y contacto:

```bash
npm run dev:server
```

En la segunda, inicia Vite:

```bash
npm run dev
```

Abre en el navegador la dirección que Vite muestra junto a `Local`. Vite
redirige las solicitudes `/api` al servidor local en `127.0.0.1:3001`.

Puedes explorar el Catálogo al iniciar Vite. Para probar las respuestas del
chat y el envío del formulario, también debes iniciar el servidor con
`npm run dev:server`; las respuestas de Gemini requieren además una clave
válida configurada en `.env`.

### Si PowerShell bloquea `npm.ps1`

Puedes usar el ejecutable `npm.cmd` en lugar de `npm`:

```powershell
npm.cmd install
npm.cmd run dev:server
npm.cmd run dev
```

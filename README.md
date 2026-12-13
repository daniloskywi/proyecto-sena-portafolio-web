# Portafolio Web · Danilo Rodríguez Díaz

Portafolio personal de **Danilo Rodríguez Díaz**, desarrollador fullstack (etapa productiva SENA en LinkTIC).
Proyecto integrador del Tecnólogo en Análisis y Desarrollo de Software — SENA.

## Tecnologías

- **Frontend:** HTML5, CSS3 y JavaScript vanilla (módulos ES), sin frameworks.
- **Backend:** Node.js + Express.
- **Correo:** [Resend](https://resend.com) para el formulario de contacto.
- **Seguridad:** Helmet (CSP y cabeceras), express-rate-limit, validación y escape en servidor.
- **Pruebas:** `node:test` (sin dependencias extra).

## Estructura

```
├── servidor.js            # Servidor Express (estáticos, /contacto, seguridad)
├── lib/contacto.js        # Validación y armado del correo (probado en tests/)
├── tests/                 # Pruebas unitarias y de integración
├── documentos/            # Hoja de vida en PDF
└── Public/
    ├── index.html
    ├── css/style.css
    ├── Img/               # Imágenes optimizadas (.webp)
    └── js/
        ├── data.js        # ← CONTENIDO: experiencia, habilidades, proyectos, CV
        ├── render.js      # Genera las secciones a partir de data.js
        ├── ui.js          # Menú, carta, animaciones, terminal
        ├── formulario.js  # Envío del formulario
        └── main.js        # Punto de entrada
```

## Cómo ejecutarlo en local

```bash
npm install
cp .env.example .env      # y completa RESEND_API_KEY y EMAIL_USER
npm run dev               # o: npm start
```

Abre http://localhost:3000

> El sitio necesita el servidor (no abras `index.html` directamente): los módulos JS y el formulario dependen de él.

## Pruebas

```bash
npm test
```

## Actualizar contenido

Todo el contenido que cambia con el tiempo está en **`Public/js/data.js`**:

- **Hoja de vida:** copia el PDF en `documentos/` y cambia la propiedad `cv`.
- **Experiencia / formación / habilidades:** edita las listas correspondientes.
- **Proyectos:** copia la plantilla comentada dentro de `proyectos`.

Busca `TODO(Danilo)` en el código para ver los pendientes.

## Despliegue

Funciona en cualquier hosting de Node.js que ejecute `npm start`. Variables de entorno necesarias:

| Variable | Descripción |
|---|---|
| `RESEND_API_KEY` | Clave de API de Resend |
| `EMAIL_USER` | Correo que recibe los mensajes |
| `PORT` | Opcional (por defecto 3000; la mayoría de hostings la definen solos) |
| `TRUST_PROXY` | Pon `1` si corre detrás de un proxy (Render, Railway, Nginx…) |

**Nunca subas el archivo `.env` al repositorio.**

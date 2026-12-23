# Portafolio Web · Danilo Rodríguez Díaz

**🌐 En línea:** https://proyecto-sena-portafolio-web.onrender.com

[![CI](https://github.com/daniloskywi/proyecto-sena-portafolio-web/actions/workflows/ci.yml/badge.svg)](https://github.com/daniloskywi/proyecto-sena-portafolio-web/actions/workflows/ci.yml)

Portafolio personal de **Danilo Rodríguez Díaz**, desarrollador fullstack (etapa productiva SENA en LinkTIC).
Proyecto integrador del Tecnólogo en Análisis y Desarrollo de Software — SENA.

## Tecnologías

- **Frontend:** HTML5, CSS3 y JavaScript vanilla (módulos ES), sin frameworks. Sin recursos de terceros: íconos y fuente (Poppins) se sirven desde el propio sitio.
- **Backend:** Node.js + Express.
- **Correo:** [Resend](https://resend.com) para el formulario de contacto.
- **Seguridad:** Helmet (CSP y cabeceras), express-rate-limit, validación y escape en servidor.
- **Pruebas:** `node:test` (sin dependencias extra).

## Estructura

```
├── servidor.js            # Servidor Express (estáticos, /contacto, seguridad)
├── lib/contacto.js        # Validación y armado del correo (probado en tests/)
├── tests/                 # Pruebas unitarias y de integración
├── .github/               # CI (GitHub Actions) y Dependabot
├── sonar-project.properties
├── documentos/            # Hoja de vida en PDF
└── Public/
    ├── index.html
    ├── css/style.css
    ├── fonts/             # Poppins en woff2 (400–700, subconjunto latino) + licencia OFL
    ├── Img/               # Imágenes optimizadas (.webp) y sprite de íconos (iconos.svg)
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
npm test                # pruebas unitarias y de integración
npm run test:cobertura  # además genera lcov.info (cobertura del backend)
```

Las pruebas de envío usan un cliente de Resend falso: nunca mandan correos reales ni necesitan claves.

## Integración continua y calidad

En cada PR y cada push a `main`, GitHub Actions (`.github/workflows/ci.yml`):

1. Ejecuta las pruebas en Node 22 y 24.
2. Revisa las dependencias con `npm audit`.
3. Analiza el código en **SonarCloud** con la cobertura y **espera el Quality Gate**: si no lo pasa, el PR queda en rojo.

Dependabot revisa cada semana si hay versiones nuevas de dependencias y acciones.

**Configurar SonarCloud (una sola vez):**

1. Entra a [sonarcloud.io](https://sonarcloud.io) con GitHub e importa este repositorio.
2. En el proyecto: *Administration → Analysis Method* → desactiva **Automatic Analysis**.
3. Crea un token (*My Account → Security*) y guárdalo en GitHub como secreto `SONAR_TOKEN`
   (*Settings → Secrets and variables → Actions*).
4. Si la clave del proyecto u organización es distinta, ajústala en `sonar-project.properties`.

Sin el secreto, el CI sigue funcionando y solo omite el análisis.

## Actualizar contenido

Todo el contenido que cambia con el tiempo está en **`Public/js/data.js`**:

- **Hoja de vida:** copia el PDF en `documentos/` y cambia la propiedad `cv`.
- **Experiencia / formación / habilidades:** edita las listas correspondientes.
- **Proyectos:** copia la plantilla comentada dentro de `proyectos`.

Busca `TODO(Danilo)` en el código para ver los pendientes.

### Íconos

Los íconos están en un solo archivo propio, **`Public/Img/iconos.svg`** (sprite SVG): no se cargan
fuentes de íconos desde CDNs. En `data.js` el campo `icono` es el id del ícono:

- **Tecnologías (con su color de marca):** `html5` `css3` `javascript` `nodejs` `express` `java` `postgresql` `mysql` `sonarqube` `git` `azuredevops` `claudecode`
- **Generales (toman el color del texto):** `github` `linkedin-in` `whatsapp` `display` `server` `shield-halved` `code-branch` `terminal` `plus` `vial-circle-check` `list-check` `language` `microchip` `book-open` `magnifying-glass` `robot` `briefcase` `graduation-cap` `location-dot` `envelope` `envelope-open` `mobile-screen` `paper-plane` `download` `arrow-up-right-from-square` `sun` `moon`

**Agregar un ícono nuevo:** descarga el SVG (de [Font Awesome Free](https://fontawesome.com/search?ic=free)
o [Devicon](https://devicon.dev)), copia su `<path>` dentro de un `<symbol id="mi-icono" viewBox="...">` nuevo
en `iconos.svg` (con el mismo `viewBox` del original) y úsalo con `icono: 'mi-icono'`.
`npm test` avisa si algún ícono usado no existe en el sprite.

En HTML: `<svg class="ico" aria-hidden="true"><use href="/Img/iconos.svg#github"></use></svg>`

## Despliegue (Render)

El archivo **`render.yaml`** define el servicio completo: plan gratuito, Node 22, health check en `/salud`
y despliegue automático **solo cuando el CI de GitHub pasa**.

**Primera vez:**

1. Entra a [render.com](https://render.com) con tu cuenta de GitHub.
2. *New → Blueprint* → elige este repositorio → Render lee `render.yaml`.
3. Te pedirá `RESEND_API_KEY` y `EMAIL_USER`: pega la clave **nueva** de Resend y el correo de tu cuenta de Resend
   (con el remitente de prueba `onboarding@resend.dev`, Resend solo entrega a ese correo).
4. *Apply*. En unos minutos el sitio queda en `https://proyecto-sena-portafolio-web.onrender.com`
   (si el nombre estaba ocupado, Render muestra la URL real en el panel).

**Después:** cada merge a `main` se despliega solo, una vez que el CI queda en verde.

> En el plan gratuito el servicio se duerme tras ~15 min sin visitas; la primera visita después tarda unos segundos en despertar.

**Dominio propio (más adelante):** *Settings → Custom Domains* en Render, y luego cambia la URL en `canonical`, `og:url` y `og:image` de `index.html`.

### Variables de entorno

Funciona en cualquier hosting de Node.js que ejecute `npm start`:

| Variable | Descripción |
|---|---|
| `RESEND_API_KEY` | Clave de API de Resend |
| `EMAIL_USER` | Correo que recibe los mensajes |
| `PORT` | Opcional (por defecto 3000; la mayoría de hostings la definen solos) |
| `TRUST_PROXY` | Pon `1` si corre detrás de un proxy (Render, Railway, Nginx…) |

**Nunca subas el archivo `.env` al repositorio.**

require('dotenv').config({ quiet: true });

const path = require('node:path');
const express = require('express');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const { Resend } = require('resend');
const { validarContacto, construirCorreo } = require('./lib/contacto');

/* ========================================
   Configuración (ver .env.example)
   ======================================== */
const PORT = Number(process.env.PORT) || 3000;
const { RESEND_API_KEY, EMAIL_USER } = process.env;

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;
if (require.main === module && (!resend || !EMAIL_USER)) {
    console.warn('⚠  Faltan RESEND_API_KEY o EMAIL_USER en .env: el formulario de contacto no enviará correos.');
}

const app = express();

// Si el sitio corre detrás de un proxy (Render, Railway, Nginx...), define TRUST_PROXY=1
// para que el límite de envíos use la IP real del visitante.
if (process.env.TRUST_PROXY) {
    app.set('trust proxy', Number(process.env.TRUST_PROXY) || 1);
}

/* ========================================
   Cabeceras de seguridad (Helmet + CSP)
   ======================================== */
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            // Íconos (/Img/iconos.svg) y fuente (/fonts) son propios: el sitio no carga nada de terceros.
            styleSrc: ["'self'"],
            fontSrc: ["'self'"],
            imgSrc: ["'self'", 'data:'],
            connectSrc: ["'self'"],
            formAction: ["'self'"],
            frameAncestors: ["'none'"],
            objectSrc: ["'none'"],
            baseUri: ["'self'"]
        }
    }
}));

/* ========================================
   Salud (la usa Render para saber si el despliegue quedó en pie)
   ======================================== */
app.get('/salud', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json({ ok: true });
});

/* ========================================
   Archivos estáticos
   ======================================== */
app.use(express.static(path.join(__dirname, 'Public'), {
    dotfiles: 'ignore',
    // Las fuentes no cambian nunca: el navegador puede guardarlas un año.
    setHeaders: (res, ruta) => {
        if (ruta.endsWith('.woff2')) res.set('Cache-Control', 'public, max-age=31536000, immutable');
    }
}));

// En /documentos solo se sirven PDFs (la hoja de vida).
app.use('/documentos', (req, res, next) => {
    if (!/^\/[\w.-]+\.pdf$/i.test(req.path)) return res.status(404).send('No encontrado');
    next();
}, express.static(path.join(__dirname, 'documentos'), { dotfiles: 'ignore', index: false }));

/* ========================================
   Formulario de contacto
   ======================================== */
const limiteContacto = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    limit: 5,                 // máximo 5 mensajes por IP en esa ventana
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({
        ok: false,
        error: 'Has enviado demasiados mensajes. Intenta de nuevo en unos minutos.'
    })
});

app.post('/contacto', limiteContacto, express.json({ limit: '10kb' }), async (req, res) => {
    // Honeypot: campo oculto que solo rellenan los bots. Se responde "ok" sin enviar nada.
    if (req.body && typeof req.body.sitio_web === 'string' && req.body.sitio_web !== '') {
        return res.json({ ok: true });
    }

    const validacion = validarContacto(req.body);
    if (!validacion.ok) {
        return res.status(400).json({ ok: false, error: validacion.errores.join(' ') });
    }

    if (!resend || !EMAIL_USER) {
        return res.status(503).json({ ok: false, error: 'El servicio de correo no está disponible en este momento.' });
    }

    const { asunto, html } = construirCorreo(validacion.datos);

    try {
        const { error } = await resend.emails.send({
            from: 'Portafolio <onboarding@resend.dev>',
            to: EMAIL_USER,
            replyTo: validacion.datos.email,
            subject: asunto,
            html
        });

        if (error) {
            console.error('Resend rechazó el envío:', error.name, error.message);
            return res.status(502).json({ ok: false, error: 'No se pudo enviar el mensaje. Intenta más tarde.' });
        }

        return res.json({ ok: true });
    } catch (err) {
        console.error('Error al enviar email:', err.message);
        return res.status(500).json({ ok: false, error: 'No se pudo enviar el mensaje. Intenta más tarde.' });
    }
});

/* ========================================
   404 y manejo de errores
   ======================================== */
app.use((req, res) => res.status(404).send('No encontrado'));

app.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') {
        return res.status(413).json({ ok: false, error: 'El mensaje es demasiado grande.' });
    }
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ ok: false, error: 'Solicitud inválida.' });
    }
    console.error('Error inesperado:', err.message);
    res.status(500).json({ ok: false, error: 'Error interno del servidor.' });
});

/* ========================================
   Arranque
   ======================================== */
if (require.main === module) {
    const server = app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });

    // En cada despliegue el hosting envía SIGTERM: se terminan las peticiones en curso antes de salir.
    process.on('SIGTERM', () => {
        console.log('SIGTERM recibido: cerrando el servidor…');
        server.close(() => process.exit(0));
        setTimeout(() => process.exit(0), 10_000).unref();
    });
}

module.exports = app;

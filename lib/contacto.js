/**
 * Validación y armado del correo del formulario de contacto.
 * Está separado de servidor.js para poder probarlo de forma aislada (ver tests/).
 */

const LIMITES = {
    nombre: 80,
    email: 120,
    mensaje: 2000
};

// Valores permitidos para el campo "servicio" (deben coincidir con los radio del formulario).
const SERVICIOS = {
    'desarrollo-web': 'Desarrollo web',
    'mejora-sitio': 'Corrección o mejora de un sitio existente',
    'oportunidad-laboral': 'Oportunidad laboral',
    'otro': 'Otro'
};

const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/** Escapa caracteres especiales para insertar texto de usuario dentro de HTML. */
function escaparHtml(texto) {
    return String(texto)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** Quita saltos de línea y caracteres de control (evita inyección en el asunto del correo). */
function limpiarLinea(texto) {
    return String(texto).replace(/[\u0000-\u001F\u007F]+/g, ' ').trim();
}

/**
 * Valida el cuerpo recibido en POST /contacto.
 * @returns {{ ok: true, datos: object } | { ok: false, errores: string[] }}
 */
function validarContacto(body) {
    const errores = [];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { ok: false, errores: ['Solicitud inválida.'] };
    }

    const { nombre, email, mensaje, servicio } = body;

    for (const [campo, valor] of Object.entries({ nombre, email, mensaje })) {
        if (typeof valor !== 'string' || valor.trim() === '') {
            errores.push(`El campo "${campo}" es obligatorio.`);
        } else if (valor.length > LIMITES[campo]) {
            errores.push(`El campo "${campo}" supera los ${LIMITES[campo]} caracteres.`);
        }
    }

    if (typeof email === 'string' && email.trim() !== '' && !EMAIL_REGEX.test(email.trim())) {
        errores.push('El email no tiene un formato válido.');
    }

    if (servicio !== undefined && servicio !== '' && !Object.hasOwn(SERVICIOS, servicio)) {
        errores.push('El servicio seleccionado no es válido.');
    }

    if (errores.length > 0) return { ok: false, errores };

    return {
        ok: true,
        datos: {
            nombre: limpiarLinea(nombre),
            email: email.trim(),
            mensaje: mensaje.trim(),
            servicio: SERVICIOS[servicio] || 'No especificado'
        }
    };
}

/** Devuelve asunto y HTML del correo con todo el contenido del usuario escapado. */
function construirCorreo({ nombre, email, mensaje, servicio }) {
    const mensajeHtml = escaparHtml(mensaje).replace(/\r?\n/g, '<br>');
    return {
        asunto: `Nuevo mensaje de ${nombre} - Portafolio`,
        html: `
            <h2>Nuevo mensaje desde tu portafolio</h2>
            <p><strong>Nombre:</strong> ${escaparHtml(nombre)}</p>
            <p><strong>Email:</strong> ${escaparHtml(email)}</p>
            <p><strong>Servicio:</strong> ${escaparHtml(servicio)}</p>
            <p><strong>Mensaje:</strong><br>${mensajeHtml}</p>
        `
    };
}

module.exports = { validarContacto, construirCorreo, escaparHtml, limpiarLinea, LIMITES, SERVICIOS };

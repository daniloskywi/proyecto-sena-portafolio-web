// Pruebas del envío de correo con un cliente de Resend FALSO.
// Se reemplaza el módulo 'resend' en la caché de require antes de cargar el servidor,
// así se prueba la ruta completa sin red ni claves reales.
process.env.RESEND_API_KEY = 're_falsa_solo_para_pruebas';
process.env.EMAIL_USER = 'destino@ejemplo.com';

const test = require('node:test');
const assert = require('node:assert/strict');

const enviados = [];
let respuestaFalsa = async () => ({ data: { id: 'falso' }, error: null });

class ResendFalso {
    constructor(clave) {
        this.clave = clave;
        this.emails = {
            send: async (correo) => {
                enviados.push(correo);
                return respuestaFalsa(correo);
            }
        };
    }
}

const rutaResend = require.resolve('resend');
require.cache[rutaResend] = {
    id: rutaResend,
    filename: rutaResend,
    loaded: true,
    exports: { Resend: ResendFalso }
};

const app = require('../servidor');

let server;
let base;

test.before(() => new Promise((resolve) => {
    server = app.listen(0, () => {
        base = `http://127.0.0.1:${server.address().port}`;
        resolve();
    });
}));

test.after(() => new Promise((resolve) => server.close(resolve)));

const datosValidos = {
    nombre: 'Ana <b>Prueba</b>',
    email: 'ana@ejemplo.com',
    servicio: 'desarrollo-web',
    mensaje: 'Hola,\nquiero una página web.'
};

const enviar = (body) => fetch(`${base}/contacto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
});

// Silencia los console.error esperados de los casos de fallo.
const silenciar = (t) => t.mock.method(console, 'error', () => {});

test('envía el correo con destinatario, replyTo y HTML escapado', async () => {
    respuestaFalsa = async () => ({ data: { id: 'falso' }, error: null });
    const res = await enviar(datosValidos);

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });

    const correo = enviados.at(-1);
    assert.equal(correo.to, 'destino@ejemplo.com');
    assert.equal(correo.replyTo, 'ana@ejemplo.com');
    assert.match(correo.from, /onboarding@resend\.dev/);
    assert.ok(!correo.html.includes('<b>Prueba</b>'), 'el nombre debe ir escapado');
    assert.ok(correo.html.includes('&lt;b&gt;Prueba&lt;/b&gt;'));
});

test('si Resend devuelve error responde 502 sin exponer detalles', async (t) => {
    silenciar(t);
    respuestaFalsa = async () => ({ data: null, error: { name: 'validation_error', message: 'detalle interno' } });
    const res = await enviar(datosValidos);

    assert.equal(res.status, 502);
    const cuerpo = await res.json();
    assert.equal(cuerpo.ok, false);
    assert.ok(!JSON.stringify(cuerpo).includes('detalle interno'));
});

test('si el cliente lanza una excepción responde 500', async (t) => {
    silenciar(t);
    respuestaFalsa = async () => { throw new Error('sin red'); };
    const res = await enviar(datosValidos);

    assert.equal(res.status, 500);
    assert.equal((await res.json()).ok, false);
});

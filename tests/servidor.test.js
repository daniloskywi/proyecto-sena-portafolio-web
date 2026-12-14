// Pruebas de integración del servidor. Nunca envían correos reales:
// se fuerza RESEND_API_KEY vacío antes de cargar el servidor.
process.env.RESEND_API_KEY = '';
process.env.EMAIL_USER = '';

const test = require('node:test');
const assert = require('node:assert/strict');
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

const enviar = (body, raw = false) => fetch(`${base}/contacto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: raw ? body : JSON.stringify(body)
});

test('sirve la página con cabeceras de seguridad', async () => {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 200);
    assert.ok(res.headers.get('content-security-policy').includes("default-src 'self'"));
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-powered-by'), null);
});

test('sirve el script de tema inicial como JavaScript (permitido por la CSP)', async () => {
    const res = await fetch(`${base}/js/tema-inicial.js`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /javascript/);
    assert.ok(res.headers.get('content-security-policy').includes("script-src 'self'"));
});

test('/salud responde ok sin caché (health check del hosting)', async () => {
    const res = await fetch(`${base}/salud`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(res.headers.get('cache-control'), 'no-store');
});

test('sirve el sprite de íconos y la CSP ya no permite CDNs de íconos', async () => {
    const res = await fetch(`${base}/Img/iconos.svg`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /image\/svg\+xml/);
    const csp = res.headers.get('content-security-policy');
    assert.ok(!csp.includes('cdnjs.cloudflare.com'));
    assert.ok(!csp.includes('cdn.jsdelivr.net'));
});

test('sirve la fuente propia con caché larga y la CSP no permite orígenes externos', async () => {
    for (const peso of [400, 500, 600, 700]) {
        const res = await fetch(`${base}/fonts/poppins-${peso}.woff2`);
        assert.equal(res.status, 200, `poppins-${peso}`);
        assert.equal(res.headers.get('content-type'), 'font/woff2');
        assert.match(res.headers.get('cache-control'), /max-age=31536000/);
        await res.arrayBuffer();
    }
    const csp = (await fetch(`${base}/`)).headers.get('content-security-policy');
    assert.doesNotMatch(csp, /https?:\/\//, 'la CSP no debe nombrar dominios externos');
});

test('index.html no carga estilos, fuentes ni scripts de terceros', async () => {
    const html = await (await fetch(`${base}/`)).text();
    // <link rel="canonical"> solo declara la URL oficial del sitio: no descarga nada, se excluye.
    const etiquetas = [...html.matchAll(/<(?:link|script)\b[^>]*>/g)].map((m) => m[0])
        .filter((t) => !/rel="canonical"/.test(t));
    const externos = etiquetas.map((t) => t.match(/(?:href|src)="(https?:\/\/[^"]+)"/)?.[1]).filter(Boolean);
    assert.deepEqual(externos, []);
});

test('en /documentos solo se sirven PDFs', async () => {
    assert.equal((await fetch(`${base}/documentos/`)).status, 404);
    assert.equal((await fetch(`${base}/documentos/..%2Fservidor.js`)).status, 404);
    assert.equal((await fetch(`${base}/documentos/.env`)).status, 404);
});

test('no expone archivos del servidor', async () => {
    assert.equal((await fetch(`${base}/.env`)).status, 404);
    assert.equal((await fetch(`${base}/servidor.js`)).status, 404);
});

// A partir de aquí cada test consume intentos del límite (5 por ventana).
test('rechaza datos inválidos con 400', async () => {
    const res = await enviar({ nombre: '', email: 'x', mensaje: '' });
    assert.equal(res.status, 400);
    assert.equal((await res.json()).ok, false);
});

test('rechaza JSON mal formado con 400', async () => {
    assert.equal((await enviar('{malo', true)).status, 400);
});

test('rechaza cuerpos demasiado grandes con 413', async () => {
    assert.equal((await enviar({ nombre: 'a', email: 'a@b.co', mensaje: 'x'.repeat(20000) })).status, 413);
});

test('honeypot: responde ok sin intentar enviar', async () => {
    const res = await enviar({ nombre: 'bot', email: 'bot@b.co', mensaje: 'spam', sitio_web: 'http://spam' });
    assert.equal(res.status, 200);
});

test('sin clave de Resend responde 503 (no se cae)', async () => {
    const res = await enviar({ nombre: 'Ana', email: 'ana@correo.com', mensaje: 'Hola' });
    assert.equal(res.status, 503);
});

test('limita a 5 envíos por IP (429)', async () => {
    const res = await enviar({ nombre: 'Ana', email: 'ana@correo.com', mensaje: 'Hola' });
    assert.equal(res.status, 429);
});

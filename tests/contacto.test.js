const test = require('node:test');
const assert = require('node:assert/strict');
const { validarContacto, construirCorreo, escaparHtml, limpiarLinea } = require('../lib/contacto');

const valido = { nombre: 'Ana Pérez', email: 'ana@correo.com', mensaje: 'Hola, quiero una web.', servicio: 'desarrollo-web' };

test('acepta un mensaje válido y traduce el servicio', () => {
    const r = validarContacto(valido);
    assert.equal(r.ok, true);
    assert.equal(r.datos.servicio, 'Desarrollo web');
});

test('el servicio es opcional', () => {
    const { servicio, ...sinServicio } = valido;
    const r = validarContacto(sinServicio);
    assert.equal(r.ok, true);
    assert.equal(r.datos.servicio, 'No especificado');
});

test('rechaza campos vacíos, tipos incorrectos y cuerpos inválidos', () => {
    assert.equal(validarContacto({ ...valido, nombre: '   ' }).ok, false);
    assert.equal(validarContacto({ ...valido, mensaje: ['array'] }).ok, false);
    assert.equal(validarContacto(null).ok, false);
    assert.equal(validarContacto([valido]).ok, false);
});

test('rechaza emails mal formados', () => {
    for (const email of ['sin-arroba', 'a@b', 'a b@c.com', '<x>@c.com']) {
        assert.equal(validarContacto({ ...valido, email }).ok, false, email);
    }
});

test('rechaza textos que superan el límite', () => {
    assert.equal(validarContacto({ ...valido, mensaje: 'x'.repeat(2001) }).ok, false);
    assert.equal(validarContacto({ ...valido, nombre: 'x'.repeat(81) }).ok, false);
});

test('rechaza servicios fuera de la lista (incluye claves heredadas)', () => {
    assert.equal(validarContacto({ ...valido, servicio: 'hack' }).ok, false);
    assert.equal(validarContacto({ ...valido, servicio: 'toString' }).ok, false);
});

test('escapa HTML del usuario en el correo', () => {
    const { datos } = validarContacto({ ...valido, nombre: '<b>X</b>', mensaje: '<script>alert(1)</script>\nlinea 2' });
    const { html } = construirCorreo(datos);
    assert.ok(!html.includes('<script>'));
    assert.ok(!html.includes('<b>X</b>'));
    assert.ok(html.includes('&lt;script&gt;'));
    assert.ok(html.includes('<br>linea 2'));
});

test('quita saltos de línea del nombre (asunto del correo)', () => {
    const { datos } = validarContacto({ ...valido, nombre: 'Ana\r\nBcc: otro@x.com' });
    assert.ok(!/[\r\n]/.test(construirCorreo(datos).asunto));
    assert.equal(limpiarLinea('a\nb'), 'a b');
    assert.equal(escaparHtml(`"'&`), '&quot;&#39;&amp;');
});

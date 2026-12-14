// Verifica que todo ícono usado en la página exista en el sprite Public/Img/iconos.svg.
// Si agregas una habilidad en data.js con un ícono que no está en el sprite, esta prueba avisa.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const leer = (ruta) => readFileSync(path.join(__dirname, '..', ruta), 'utf8');

const sprite = leer('Public/Img/iconos.svg');
const disponibles = new Set([...sprite.matchAll(/<symbol id="([^"]+)"/g)].map((m) => m[1]));

const usadosEn = (texto, patron) => [...texto.matchAll(patron)].map((m) => m[1]);

test('el sprite tiene símbolos con viewBox', () => {
    assert.ok(disponibles.size > 0);
    const sinViewBox = [...sprite.matchAll(/<symbol(?![^>]*viewBox)[^>]*>/g)];
    assert.equal(sinViewBox.length, 0);
});

test('los íconos de index.html existen en el sprite', () => {
    const usados = usadosEn(leer('Public/index.html'), /iconos\.svg#([\w-]+)/g);
    assert.ok(usados.length > 0);
    assert.deepEqual(usados.filter((id) => !disponibles.has(id)), []);
});

test('los íconos de data.js y render.js existen en el sprite', () => {
    const usados = [
        ...usadosEn(leer('Public/js/data.js'), /icono:\s*'([\w-]+)'/g),
        ...usadosEn(leer('Public/js/render.js'), /icono\('([\w-]+)'\)/g)
    ];
    assert.ok(usados.length > 0);
    assert.deepEqual(usados.filter((id) => !disponibles.has(id)), []);
});

test('no quedan clases de Font Awesome ni Devicon', () => {
    for (const archivo of ['Public/index.html', 'Public/js/data.js', 'Public/js/render.js', 'Public/css/style.css']) {
        assert.doesNotMatch(leer(archivo), /\bfa-(solid|regular|brands)\b|devicon-/, archivo);
    }
});

test('la vista previa (og:image) es una URL absoluta a una imagen que existe', () => {
    const html = leer('Public/index.html');
    const og = html.match(/<meta property="og:image" content="([^"]+)"/)[1];
    assert.match(og, /^https:\/\//, 'LinkedIn y WhatsApp necesitan la URL completa');
    const ruta = new URL(og).pathname;
    assert.ok(require('node:fs').existsSync(path.join(__dirname, '..', 'Public', ruta)), `no existe Public${ruta}`);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
    assert.equal(new URL(og).origin, new URL(canonical).origin, 'og:image y canonical deben usar el mismo dominio');
});

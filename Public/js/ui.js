/* Interacciones de la interfaz: navegación, carta de presentación,
   animaciones al hacer scroll y terminal animada. */

const reduceMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----------------------------------------
   Tema claro / oscuro
   El tema inicial ya lo aplicó js/tema-inicial.js (en el <head>).
   Aquí se maneja el botón, se guarda la elección y se siguen
   los cambios del sistema mientras el visitante no haya elegido.
   ---------------------------------------- */
const COLOR_BARRA = { oscuro: '#0d1117', claro: '#f6f8fa' };

function guardarTema(tema) {
    try { localStorage.setItem('tema', tema); } catch { /* almacenamiento bloqueado */ }
}

function temaGuardado() {
    try { return localStorage.getItem('tema'); } catch { return null; }
}

function aplicarTema(tema, animar) {
    const raiz = document.documentElement;
    if (animar && !reduceMovimiento) {
        raiz.classList.add('cambiando-tema');
        setTimeout(() => raiz.classList.remove('cambiando-tema'), 400);
    }
    raiz.setAttribute('data-tema', tema);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLOR_BARRA[tema]);

    const boton = document.querySelector('.btn-tema');
    if (boton) boton.setAttribute('aria-label', tema === 'oscuro' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
}

export function iniciarTema() {
    const boton = document.querySelector('.btn-tema');
    aplicarTema(document.documentElement.getAttribute('data-tema') || 'oscuro', false);

    boton?.addEventListener('click', () => {
        const nuevo = document.documentElement.getAttribute('data-tema') === 'claro' ? 'oscuro' : 'claro';
        aplicarTema(nuevo, true);
        guardarTema(nuevo);
    });

    // Si el visitante no ha elegido manualmente, seguir el tema de su sistema en vivo
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
        if (!temaGuardado()) aplicarTema(e.matches ? 'claro' : 'oscuro', true);
    });
}

/* ----------------------------------------
   Header: se oculta al bajar, aparece al subir
   ---------------------------------------- */
export function iniciarHeader() {
    const header = document.querySelector('.site-header');
    let ultimoScroll = 0;

    window.addEventListener('scroll', () => {
        const actual = window.scrollY;
        const menuAbierto = header.classList.contains('menu-abierto');
        header.classList.toggle('oculto', !menuAbierto && actual > ultimoScroll && actual > 120);
        header.classList.toggle('con-fondo', actual > 20);
        ultimoScroll = actual;
    }, { passive: true });
}

/* ----------------------------------------
   Menú móvil (hamburguesa) + enlace activo
   ---------------------------------------- */
export function iniciarNavegacion() {
    const header = document.querySelector('.site-header');
    const boton = document.querySelector('.menu-toggle');
    const enlaces = document.querySelectorAll('.nav-links a');

    const cerrar = () => {
        header.classList.remove('menu-abierto');
        boton.setAttribute('aria-expanded', 'false');
        boton.setAttribute('aria-label', 'Abrir menú');
    };

    boton.addEventListener('click', () => {
        const abierto = header.classList.toggle('menu-abierto');
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    enlaces.forEach((a) => a.addEventListener('click', cerrar));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });

    // Resalta en el menú la sección visible
    const secciones = [...enlaces].map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            enlaces.forEach((a) => {
                const activo = a.getAttribute('href') === `#${entrada.target.id}`;
                a.classList.toggle('activo', activo);
                if (activo) a.setAttribute('aria-current', 'true');
                else a.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secciones.forEach((s) => observador.observe(s));
}

/* ----------------------------------------
   Carta de presentación (<dialog> nativo: Esc cierra y el foco queda dentro)
   ---------------------------------------- */
export function iniciarCarta() {
    const dialogo = document.getElementById('carta-presentacion');
    const abrir = document.getElementById('btn-presentacion');
    if (!dialogo || !abrir) return;

    abrir.addEventListener('click', () => dialogo.showModal());
    dialogo.querySelector('.cerrar-carta').addEventListener('click', () => dialogo.close());

    // Clic fuera de la carta (sobre el fondo) la cierra
    dialogo.addEventListener('click', (e) => {
        if (e.target === dialogo) dialogo.close();
    });
}

/* ----------------------------------------
   Aparición suave de elementos al hacer scroll
   ---------------------------------------- */
export function iniciarAnimaciones() {
    const elementos = document.querySelectorAll('.reveal');
    if (reduceMovimiento || !('IntersectionObserver' in window)) {
        elementos.forEach((e) => e.classList.add('visible'));
        return;
    }
    const observador = new IntersectionObserver((entradas, obs) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
                obs.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });
    elementos.forEach((e) => observador.observe(e));
}

/* ----------------------------------------
   Terminal animada ("Cómo trabajo")
   Cada línea del HTML tiene data-linea; se escriben una tras otra cuando la terminal entra en pantalla.
   ---------------------------------------- */
export function iniciarTerminal() {
    const terminal = document.querySelector('.terminal');
    if (!terminal) return;
    const lineas = [...terminal.querySelectorAll('[data-linea]')];

    if (reduceMovimiento) {
        lineas.forEach((l) => l.classList.add('mostrada'));
        return;
    }

    const escribir = async () => {
        for (const linea of lineas) {
            const comando = linea.querySelector('.cmd');
            if (comando) {
                const texto = comando.textContent;
                comando.textContent = '';
                linea.classList.add('mostrada');
                for (const letra of texto) {
                    comando.textContent += letra;
                    await esperar(28);
                }
                await esperar(250);
            } else {
                linea.classList.add('mostrada');
                await esperar(320);
            }
        }
        terminal.classList.add('terminada');
    };

    const observador = new IntersectionObserver((entradas, obs) => {
        if (entradas[0].isIntersecting) {
            obs.disconnect();
            escribir();
        }
    }, { threshold: 0.4 });
    observador.observe(terminal);
}

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

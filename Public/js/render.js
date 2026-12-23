/* Genera las secciones dinámicas a partir de data.js.
   Se usa textContent (nunca innerHTML) para que ningún texto pueda inyectar HTML. */

/** Crea un elemento: el('p', { class: 'x' }, 'texto', otroNodo) */
function el(tag, attrs = {}, ...hijos) {
    const nodo = document.createElement(tag);
    for (const [clave, valor] of Object.entries(attrs)) {
        if (valor === undefined || valor === null || valor === false) continue;
        if (clave === 'class') nodo.className = valor;
        else nodo.setAttribute(clave, valor === true ? '' : valor);
    }
    for (const hijo of hijos.flat()) {
        if (hijo === null || hijo === undefined || hijo === false) continue;
        nodo.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)));
    }
    return nodo;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const SPRITE = '/Img/iconos.svg';

/** Ícono decorativo del sprite: <svg class="ico"><use href="/Img/iconos.svg#id"></use></svg> */
function icono(id) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', `ico ico-${id}`);
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', `${SPRITE}#${id}`);
    svg.append(use);
    return svg;
}

/** Etiquetas de tecnologías. Cada una puede ser un texto o { nombre, icono }. */
const etiquetas = (lista) =>
    el('ul', { class: 'tags', 'aria-label': 'Tecnologías' }, lista.map((t) =>
        typeof t === 'string'
            ? el('li', { class: 'tag' }, t)
            : el('li', { class: 'tag' }, t.icono ? icono(t.icono) : null, t.nombre)));

function renderExperiencia(contenedor, experiencia) {
    contenedor.replaceChildren(...experiencia.map((exp) => {
        const periodo = exp.inicio ? `${exp.inicio} – ${exp.fin}` : exp.fin;
        return el('article', { class: 'timeline-item reveal' },
            el('span', { class: `timeline-punto${exp.actual ? ' actual' : ''}`, 'aria-hidden': 'true' }),
            el('header', { class: 'timeline-cabecera' },
                el('h4', {}, exp.cargo),
                el('p', { class: 'timeline-meta' },
                    el('strong', {}, exp.empresa), ' · ', periodo,
                    exp.actual ? el('span', { class: 'badge-actual' }, 'Actual') : null)
            ),
            el('ul', { class: 'logros' }, exp.logros.map((l) => el('li', {}, l))),
            exp.tecnologias?.length ? etiquetas(exp.tecnologias) : null
        );
    }));
}

function renderFormacion(contenedor, formacion) {
    contenedor.replaceChildren(...formacion.map((f) =>
        el('article', { class: 'formacion-card reveal' },
            el('span', { class: 'formacion-estado' }, f.estado),
            el('h4', {}, f.titulo),
            el('p', { class: 'formacion-entidad' }, f.entidad),
            f.detalle ? el('p', { class: 'formacion-detalle' }, f.detalle) : null
        )
    ));
}

function renderHabilidades(contenedor, habilidades) {
    contenedor.replaceChildren(...habilidades.map((cat) =>
        el('article', { class: `skill-card reveal${cat.destacada ? ' destacada' : ''}` },
            el('header', { class: 'skill-cabecera' },
                el('span', { class: 'skill-icono' }, icono(cat.icono)),
                el('h3', {}, cat.categoria)
            ),
            el('ul', { class: 'skill-lista' },
                cat.items.map((item) => el('li', {}, icono(item.icono), el('span', {}, item.nombre)))
            ),
            cat.nota ? el('p', { class: 'skill-nota' }, cat.nota) : null
        )
    ));
}

function renderProceso(contenedor, proceso) {
    contenedor.replaceChildren(...proceso.map((paso, i) =>
        el('li', { class: 'paso reveal' },
            el('span', { class: 'paso-numero', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
            el('div', {},
                el('h3', {}, icono(paso.icono), ' ', paso.titulo),
                el('p', {}, paso.texto)
            )
        )
    ));
}

function renderProyectos(contenedor, proyectos) {
    contenedor.classList.toggle('unico', proyectos.length === 1);
    contenedor.replaceChildren(...proyectos.map((p) => {
        const enlaces = [];
        if (p.demo) {
            enlaces.push(el('a', { class: 'btn btn-primario btn-sm', href: p.demo, target: '_blank', rel: 'noopener noreferrer' },
                icono('arrow-up-right-from-square'), ' Ver demo'));
        }
        if (p.codigo) {
            enlaces.push(el('a', { class: 'btn btn-secundario btn-sm', href: p.codigo, target: '_blank', rel: 'noopener noreferrer' },
                icono('github'), ' Código'));
        }
        return el('article', { class: 'proy-card reveal' },
            p.imagen ? el('div', { class: 'proy-img' },
                el('img', { src: p.imagen, alt: p.alt || '', loading: 'lazy', width: '1200', height: '570' })) : null,
            el('div', { class: 'proy-body' },
                el('h3', {}, p.titulo),
                el('p', {}, p.descripcion),
                p.tecnologias?.length ? etiquetas(p.tecnologias) : null,
                enlaces.length ? el('div', { class: 'proy-links' }, enlaces) : null
            )
        );
    }));
}

/** Pinta todas las secciones dinámicas y actualiza los enlaces al CV. */
export function renderizarTodo(perfil) {
    const $ = (id) => document.getElementById(id);
    renderExperiencia($('lista-experiencia'), perfil.experiencia);
    renderFormacion($('lista-formacion'), perfil.formacion);
    renderHabilidades($('lista-habilidades'), perfil.habilidades);
    renderProceso($('lista-proceso'), perfil.proceso);
    renderProyectos($('lista-proyectos'), perfil.proyectos);

    document.querySelectorAll('[data-cv]').forEach((enlace) => {
        enlace.href = perfil.cv;
    });
}

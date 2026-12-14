/* Aplica el tema (claro u oscuro) ANTES de que se pinte la página, para evitar el parpadeo.
   Se carga de forma síncrona en el <head>; por eso es un script clásico y muy pequeño.
   Prioridad: 1) lo que el visitante eligió con el botón (localStorage)  2) el tema de su sistema. */
(function () {
    var tema;
    try {
        tema = localStorage.getItem('tema');
    } catch (e) { /* almacenamiento bloqueado: se usa el del sistema */ }

    if (tema !== 'claro' && tema !== 'oscuro') {
        tema = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'oscuro';
    }
    document.documentElement.setAttribute('data-tema', tema);
})();

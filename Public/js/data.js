/* =====================================================================
   DATOS DEL PORTAFOLIO
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para actualizar
   experiencia, formación, habilidades, forma de trabajo y proyectos.
   El HTML de esas secciones se genera automáticamente (js/render.js).

   Busca "TODO(Danilo)" para ver los cambios pendientes.
   ===================================================================== */

export const perfil = {
    /* -----------------------------------------------------------------
       HOJA DE VIDA (CV)
       TODO(Danilo): cuando tengas el PDF nuevo:
         1. Cópialo dentro de la carpeta /documentos (sin espacios en el nombre,
            ej. HV_Danilo_Rodriguez_2027.pdf).
         2. Cambia la ruta de abajo. Todos los botones "Descargar CV" se actualizan solos.
       ----------------------------------------------------------------- */
    cv: '/documentos/HV_Danilo_Rodriguez_vV2.pdf',

    /* -----------------------------------------------------------------
       EXPERIENCIA
       ----------------------------------------------------------------- */
    experiencia: [
        {
            cargo: 'Desarrollador Fullstack (Etapa Productiva SENA)',
            empresa: 'LinkTIC',
            // TODO(Danilo): escribe aquí tu fecha de inicio, ej. 'Agosto 2026'.
            // Mientras esté vacío, la página muestra solo "Actualidad".
            inicio: '',
            fin: 'Actualidad',
            actual: true,
            logros: [
                'Diagnostico y resuelvo bugs de frontend y backend en proyectos en producción, rastreando la causa raíz en el código y en los datos (consultas en PostgreSQL con pgAdmin) antes de proponer una solución.',
                'Entrego cada corrección siguiendo la estrategia de ramas por ambiente de cada proyecto (DEV → QA → UAT → Producción) con Git y GitHub, manteniendo cambios pequeños, revisables y trazables.',
                'Atiendo los issues reportados por SonarQube en microservicios y reduzco deuda técnica para que cada entrega cumpla los quality gates sin bloquear el flujo.',
                'Valido cada funcionalidad con pruebas unitarias y funcionales contra los criterios de aceptación de la Historia de Usuario antes de entregarla al área de QA, para reducir el retrabajo.',
                'Gestiono mi trabajo en Azure DevOps: reporte diario de avances, registro y seguimiento de bugs y revisión de Historias de Usuario en proyectos de gran escala.'
            ],
            tecnologias: ['Git / GitHub', 'PostgreSQL', 'pgAdmin', 'SonarQube', 'Azure DevOps', 'Claude Code']
        }
    ],

    /* -----------------------------------------------------------------
       FORMACIÓN
       ----------------------------------------------------------------- */
    formacion: [
        {
            titulo: 'Tecnólogo en Análisis y Desarrollo de Software',
            entidad: 'SENA',
            estado: 'En curso · Etapa productiva',
            detalle: 'Formación en análisis, diseño, desarrollo y pruebas de software. Actualmente en etapa productiva para optar al título.'
        },
        {
            titulo: 'Proyecto integrador: Portafolio web',
            entidad: 'SENA',
            estado: 'Publicado',
            detalle: 'Este sitio: frontend en HTML, CSS y JavaScript con servidor Node.js / Express y formulario de contacto seguro.'
        }
    ],

    /* -----------------------------------------------------------------
       HABILIDADES (por categoría)
       icono: clase de Devicon (https://devicon.dev) o de Font Awesome (https://fontawesome.com/icons)
       ----------------------------------------------------------------- */
    habilidades: [
        {
            categoria: 'Frontend',
            icono: 'fa-solid fa-display',
            items: [
                { nombre: 'HTML5', icono: 'devicon-html5-plain colored' },
                { nombre: 'CSS3', icono: 'devicon-css3-plain colored' },
                { nombre: 'JavaScript', icono: 'devicon-javascript-plain colored' }
            ]
        },
        {
            categoria: 'Backend y datos',
            icono: 'fa-solid fa-server',
            items: [
                { nombre: 'Node.js', icono: 'devicon-nodejs-plain colored' },
                { nombre: 'Express', icono: 'devicon-express-original' },
                { nombre: 'Java', icono: 'devicon-java-plain colored' },
                { nombre: 'PostgreSQL · pgAdmin', icono: 'devicon-postgresql-plain colored' },
                { nombre: 'MySQL', icono: 'devicon-mysql-plain colored' }
            ]
        },
        {
            categoria: 'Calidad y pruebas',
            icono: 'fa-solid fa-shield-halved',
            items: [
                { nombre: 'SonarQube', icono: 'devicon-sonarqube-original colored' },
                { nombre: 'Pruebas unitarias', icono: 'fa-solid fa-vial-circle-check' },
                { nombre: 'Pruebas funcionales', icono: 'fa-solid fa-list-check' }
            ],
            nota: 'Quality gates y reducción de deuda técnica en microservicios.'
        },
        {
            categoria: 'Flujo de trabajo',
            icono: 'fa-solid fa-code-branch',
            items: [
                { nombre: 'Git', icono: 'devicon-git-plain colored' },
                { nombre: 'GitHub', icono: 'devicon-github-original' },
                { nombre: 'Ramas por ambiente', icono: 'fa-solid fa-code-branch' },
                { nombre: 'Azure DevOps', icono: 'devicon-azuredevops-plain colored' }
            ],
            nota: 'DEV → QA → UAT → Producción. Seguimiento de HU, bugs y avances.'
        },
        {
            categoria: 'IA aplicada al desarrollo',
            icono: 'fa-solid fa-terminal',
            destacada: true,
            items: [
                { nombre: 'Claude Code', icono: 'devicon-claude-plain colored' }
            ],
            nota: 'Uso controlado en terminal para acelerar diagnóstico, refactorización y revisión de deuda técnica. Cada cambio pasa por mi criterio técnico, mis pruebas y revisión humana antes de entregarse.'
        },
        {
            categoria: 'Complementarias',
            icono: 'fa-solid fa-plus',
            items: [
                { nombre: 'Inglés B1', icono: 'fa-solid fa-language' },
                { nombre: 'Diagnóstico y mantenimiento de hardware', icono: 'fa-solid fa-microchip' }
            ]
        }
    ],

    /* -----------------------------------------------------------------
       CÓMO TRABAJO (tarjetas del proceso)
       ----------------------------------------------------------------- */
    proceso: [
        {
            titulo: 'Entender antes de tocar',
            icono: 'fa-solid fa-book-open',
            texto: 'Leo la Historia de Usuario, sus criterios de aceptación y la documentación técnica antes de escribir una línea de código.'
        },
        {
            titulo: 'Diagnosticar la causa raíz',
            icono: 'fa-solid fa-magnifying-glass',
            texto: 'Reproduzco el problema y lo rastreo en el código y en los datos para corregir el origen, no el síntoma.'
        },
        {
            titulo: 'Corregir con calidad',
            icono: 'fa-solid fa-shield-halved',
            texto: 'Cambios pequeños y legibles que cumplen los quality gates de SonarQube y no suman deuda técnica.'
        },
        {
            titulo: 'Validar antes de entregar',
            icono: 'fa-solid fa-vial-circle-check',
            texto: 'Pruebas unitarias y funcionales propias antes de pasar a QA, para que lo que entrego llegue listo.'
        },
        {
            titulo: 'Entregar de forma trazable',
            icono: 'fa-solid fa-code-branch',
            texto: 'Promoción por ambientes (DEV → QA → UAT → Producción) y avance visible en Azure DevOps.'
        },
        {
            titulo: 'IA con criterio',
            icono: 'fa-solid fa-robot',
            texto: 'Uso Claude Code para acelerar diagnóstico y refactorización; las decisiones, la revisión y la responsabilidad del código son mías.'
        }
    ],

    /* -----------------------------------------------------------------
       PROYECTOS
       Para agregar un proyecto nuevo, copia la plantilla de abajo,
       quítale los comentarios y pégala dentro de la lista.
       - imagen: guárdala en /Public/Img (mejor .webp, ~1200px de ancho).
       - demo / codigo: deja '' si no existe; el botón no se mostrará.

       {
           titulo: 'Nombre del proyecto',
           descripcion: 'Qué problema resuelve y qué decisiones técnicas tomaste (1-2 líneas).',
           imagen: './Img/mi-proyecto.webp',
           alt: 'Captura de la pantalla principal de Nombre del proyecto',
           tecnologias: ['Node.js', 'PostgreSQL'],
           demo: 'https://mi-proyecto.com',
           codigo: 'https://github.com/daniloskywi/mi-proyecto'
       },
       ----------------------------------------------------------------- */
    proyectos: [
        {
            titulo: 'Portafolio web personal',
            descripcion: 'Sitio personal con servidor Node.js / Express. Formulario de contacto con validación en servidor, límite de envíos, protección anti-bots, cabeceras de seguridad (CSP) y pruebas automatizadas con node:test.',
            // TODO(Danilo): cuando quieras, reemplaza esta imagen por una captura del diseño nuevo.
            imagen: './Img/proyecto-portafolio.webp',
            alt: 'Captura de la página de inicio del portafolio',
            tecnologias: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express'],
            demo: '',
            codigo: 'https://github.com/daniloskywi/proyecto-sena-portafolio-web'
        }
    ]
};

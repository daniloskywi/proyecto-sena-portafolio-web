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
            // Cada tecnología lleva su ícono (id de Public/Img/iconos.svg). Un texto suelto, ej. 'Scrum', se muestra sin ícono.
            tecnologias: [
                { nombre: 'Git', icono: 'git' },
                { nombre: 'GitHub', icono: 'github' },
                { nombre: 'PostgreSQL', icono: 'postgresql' },
                { nombre: 'pgAdmin', icono: 'postgresql' },
                { nombre: 'SonarQube', icono: 'sonarqube' },
                { nombre: 'Azure DevOps', icono: 'azuredevops' },
                { nombre: 'Claude Code', icono: 'claudecode' }
            ]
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
       icono: id de un ícono de Public/Img/iconos.svg (lista en el README).
       Si usas uno que no existe, las pruebas (npm test) avisan.
       ----------------------------------------------------------------- */
    habilidades: [
        {
            categoria: 'Frontend',
            icono: 'display',
            items: [
                { nombre: 'HTML5', icono: 'html5' },
                { nombre: 'CSS3', icono: 'css3' },
                { nombre: 'JavaScript', icono: 'javascript' }
            ]
        },
        {
            categoria: 'Backend y datos',
            icono: 'server',
            items: [
                { nombre: 'Node.js', icono: 'nodejs' },
                { nombre: 'Express', icono: 'express' },
                { nombre: 'Java', icono: 'java' },
                { nombre: 'PostgreSQL · pgAdmin', icono: 'postgresql' },
                { nombre: 'MySQL', icono: 'mysql' }
            ]
        },
        {
            categoria: 'Calidad y pruebas',
            icono: 'shield-halved',
            items: [
                { nombre: 'SonarQube', icono: 'sonarqube' },
                { nombre: 'Pruebas unitarias', icono: 'vial-circle-check' },
                { nombre: 'Pruebas funcionales', icono: 'list-check' }
            ],
            nota: 'Quality gates y reducción de deuda técnica en microservicios.'
        },
        {
            categoria: 'Flujo de trabajo',
            icono: 'code-branch',
            items: [
                { nombre: 'Git', icono: 'git' },
                { nombre: 'GitHub', icono: 'github' },
                { nombre: 'Ramas por ambiente', icono: 'code-branch' },
                { nombre: 'Azure DevOps', icono: 'azuredevops' }
            ],
            nota: 'DEV → QA → UAT → Producción. Seguimiento de HU, bugs y avances.'
        },
        {
            categoria: 'IA aplicada al desarrollo',
            icono: 'terminal',
            destacada: true,
            items: [
                { nombre: 'Claude Code', icono: 'claudecode' }
            ],
            nota: 'Uso controlado en terminal para acelerar diagnóstico, refactorización y revisión de deuda técnica. Cada cambio pasa por mi criterio técnico, mis pruebas y revisión humana antes de entregarse.'
        },
        {
            categoria: 'Complementarias',
            icono: 'plus',
            items: [
                { nombre: 'Inglés B1', icono: 'language' },
                { nombre: 'Diagnóstico y mantenimiento de hardware', icono: 'microchip' }
            ]
        }
    ],

    /* -----------------------------------------------------------------
       CÓMO TRABAJO (tarjetas del proceso)
       ----------------------------------------------------------------- */
    proceso: [
        {
            titulo: 'Entender antes de tocar',
            icono: 'book-open',
            texto: 'Leo la Historia de Usuario, sus criterios de aceptación y la documentación técnica antes de escribir una línea de código.'
        },
        {
            titulo: 'Diagnosticar la causa raíz',
            icono: 'magnifying-glass',
            texto: 'Reproduzco el problema y lo rastreo en el código y en los datos para corregir el origen, no el síntoma.'
        },
        {
            titulo: 'Corregir con calidad',
            icono: 'shield-halved',
            texto: 'Cambios pequeños y legibles que cumplen los quality gates de SonarQube y no suman deuda técnica.'
        },
        {
            titulo: 'Validar antes de entregar',
            icono: 'vial-circle-check',
            texto: 'Pruebas unitarias y funcionales propias antes de pasar a QA, para que lo que entrego llegue listo.'
        },
        {
            titulo: 'Entregar de forma trazable',
            icono: 'code-branch',
            texto: 'Promoción por ambientes (DEV → QA → UAT → Producción) y avance visible en Azure DevOps.'
        },
        {
            titulo: 'IA con criterio',
            icono: 'robot',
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
           tecnologias: [{ nombre: 'Node.js', icono: 'nodejs' }, { nombre: 'PostgreSQL', icono: 'postgresql' }],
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
            tecnologias: [
                { nombre: 'HTML', icono: 'html5' },
                { nombre: 'CSS', icono: 'css3' },
                { nombre: 'JavaScript', icono: 'javascript' },
                { nombre: 'Node.js', icono: 'nodejs' },
                { nombre: 'Express', icono: 'express' }
            ],
            demo: '',
            codigo: 'https://github.com/daniloskywi/proyecto-sena-portafolio-web'
        }
    ]
};

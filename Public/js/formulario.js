/* Formulario de contacto: validación en el navegador (comodidad para el usuario)
   y envío al servidor, que vuelve a validar todo (seguridad real). */

const LIMITES = { nombre: 80, email: 120, mensaje: 2000 };

export function iniciarFormulario() {
    const form = document.getElementById('form-contacto');
    if (!form) return;

    const estado = form.querySelector('.form-estado');
    const boton = form.querySelector('button[type="submit"]');
    const textoBoton = boton.innerHTML;

    const mostrarEstado = (mensaje, tipo) => {
        estado.textContent = mensaje;
        estado.className = `form-estado ${tipo}`;
    };

    form.addEventListener('submit', async (evento) => {
        evento.preventDefault();

        const datos = Object.fromEntries(new FormData(form));
        for (const campo of ['nombre', 'email', 'mensaje']) {
            datos[campo] = (datos[campo] || '').trim();
        }

        if (!form.checkValidity() || !datos.nombre || !datos.email || !datos.mensaje) {
            form.reportValidity();
            mostrarEstado('Por favor completa nombre, email y mensaje.', 'error');
            return;
        }
        if (Object.entries(LIMITES).some(([campo, max]) => datos[campo].length > max)) {
            mostrarEstado('Uno de los campos es demasiado largo.', 'error');
            return;
        }

        boton.disabled = true;
        boton.textContent = 'Enviando…';
        mostrarEstado('', '');

        try {
            const respuesta = await fetch('/contacto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            const resultado = await respuesta.json().catch(() => ({}));

            if (respuesta.ok && resultado.ok) {
                form.reset();
                mostrarEstado('¡Mensaje enviado! Te responderé lo antes posible.', 'exito');
            } else {
                mostrarEstado(resultado.error || 'No se pudo enviar el mensaje. Intenta de nuevo.', 'error');
            }
        } catch {
            mostrarEstado('Sin conexión con el servidor. Revisa tu internet o escríbeme por WhatsApp.', 'error');
        } finally {
            boton.disabled = false;
            boton.innerHTML = textoBoton;
        }
    });
}

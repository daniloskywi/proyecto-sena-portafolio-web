/* Punto de entrada del frontend. */
import { perfil } from './data.js';
import { renderizarTodo } from './render.js';
import { iniciarTema, iniciarHeader, iniciarNavegacion, iniciarCarta, iniciarAnimaciones, iniciarTerminal } from './ui.js';
import { iniciarFormulario } from './formulario.js';

document.documentElement.classList.add('js');

renderizarTodo(perfil);
iniciarTema();
iniciarHeader();
iniciarNavegacion();
iniciarCarta();
iniciarAnimaciones();
iniciarTerminal();
iniciarFormulario();

document.getElementById('anio-actual').textContent = new Date().getFullYear();

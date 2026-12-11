// menu.js — Menú responsive compartido por todas las páginas.
// PASO 1. DOM
const botonMenu = document.querySelector('#boton-menu');
const navegacion = document.querySelector('#navegacion');
const textoMenu = document.querySelector('#texto-menu');
const submenu = document.querySelector('#resolver');

// PASO 2. Mismo límite que la media query del CSS.
const pantallaMovil = window.matchMedia('(max-width: 600px)');

// PASO 3. Abrir o cerrar el menú.
function cambiarMenu(abrir) {
  navegacion.hidden = pantallaMovil.matches && !abrir;
  botonMenu.setAttribute('aria-expanded', String(abrir));
  botonMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  textoMenu.textContent = abrir ? 'Cerrar' : 'Menú';
  if (!abrir) submenu.open = false;
}

// PASO 4. Clic en el botón hamburguesa.
botonMenu.addEventListener('click', function () {
  const estaAbierto = botonMenu.getAttribute('aria-expanded') === 'true';
  cambiarMenu(!estaAbierto);
});

// PASO 5. Cerrar al elegir un enlace; si apunta a una sección de la misma página, llevar el foco allí.
navegacion.addEventListener('click', function (evento) {
  const enlace = evento.target.closest('a');
  if (!enlace) return;
  cambiarMenu(false);

  const mismaPagina = enlace.pathname === window.location.pathname;
  const destino = (mismaPagina && enlace.hash) ? document.querySelector(enlace.hash) : null;
  if (destino) {
    destino.setAttribute('tabindex', '-1');
    destino.focus({ preventScroll: true });
  }
});

// La marca también cierra la navegación.
document.querySelector('.brand').addEventListener('click', function () {
  cambiarMenu(false);
});

// PASO 6. Escape cierra el menú móvil o el desplegable.
document.addEventListener('keydown', function (evento) {
  if (evento.key !== 'Escape') return;
  if (pantallaMovil.matches && !navegacion.hidden) {
    cambiarMenu(false);
    botonMenu.focus();
  } else if (submenu.open) {
    submenu.open = false;
    submenu.querySelector('summary').focus();
  }
});

// PASO 7. Evitar estados incorrectos al cambiar de tamaño de pantalla.
function ajustarPantalla() {
  const focoEstabaEnNavegacion = navegacion.contains(document.activeElement);
  const focoEstabaEnBoton = document.activeElement === botonMenu;
  cambiarMenu(false);
  if (pantallaMovil.matches && focoEstabaEnNavegacion) {
    botonMenu.focus();
  } else if (!pantallaMovil.matches && focoEstabaEnBoton) {
    navegacion.querySelector('a').focus();
  }
}
pantallaMovil.addEventListener('change', ajustarPantalla);

// PASO 8. Estado inicial.
ajustarPantalla();

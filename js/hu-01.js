/**
 * HU-01: Condiciones reales en CTAs
 * Este script selecciona los elementos CTA de la landing page y ajusta
 * dinámicamente su contenido y atributos para mostrar la condición comercial real.
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. SELECCIÓN DE ELEMENTOS DEL DOM
  // Seleccionamos el botón de la sección de planes (HU-01.html #planes)
  const ctaPlanMensual = document.querySelector('#planes .results .btn');

  // Seleccionamos el botón de envío del formulario de checkout (HU-01.html #checkout)
  const btnCheckout = document.querySelector('#checkout .form button[type="submit"]');

  // Seleccionamos el texto del precio arriba del formulario
  const precioDetalle = document.querySelector('#checkout .price strong');

  // 2. CONFIGURACIÓN DE CONDICIONES COMERCIALES (Simulación del sistema)
  // El sistema conoce si la oferta es un pago directo o incluye prueba gratuita
  const planConfig = {
    nombre: "Plan mensual nivel 1",
    precio: "2,99 US$/mes",
    tienePruebaGratis: false, // Cambiar a true si tuviera prueba de 7 días
    diasPrueba: 7
  };

  // 3. LÓGICA DE ACTUALIZACIÓN Y RESPUESTA AL USUARIO
  // Verificar y actualizar el CTA del plan si existe en la página
  if (ctaPlanMensual) {
    if (planConfig.tienePruebaGratis) {
      // Escenario A: Prueba gratuita
      ctaPlanMensual.textContent = `Obtener descuento (Incluye prueba gratuita de ${planConfig.diasPrueba} días, luego ${planConfig.precio})`;
    } else {
      // Escenario B: Pago directo sin prueba gratuita (Criterio HU-01)
      // Garantizamos que no use la palabra 'gratis' y muestre el precio exacto
      ctaPlanMensual.textContent = `Comenzar ${planConfig.nombre} por ${planConfig.precio}`;
    }
  }

  // Verificar y actualizar el botón del formulario de pago
  if (btnCheckout) {
    btnCheckout.textContent = `Pagar ${planConfig.precio} (simulado)`;
  }

  // 4. EVENTO: Validación en tiempo de interacción (Submit del Formulario)
  const formularioCheckout = document.querySelector('#checkout .form');
  if (formularioCheckout) {
    formularioCheckout.addEventListener('submit', function (e) {
      const checkboxAcepto = document.getElementById('acepto');
      
      // Verificación de seguridad previa al cobro/simulación
      if (checkboxAcepto && !checkboxAcepto.checked) {
        e.preventDefault(); // Evita el envío si no confirma la lectura
        alert('Por favor, confirma que entiendes que es una simulación antes de continuar.');
      }
    });
  }
});
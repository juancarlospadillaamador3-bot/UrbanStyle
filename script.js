$(document).ready(function () {
  // Activar los tooltips y popovers de Bootstrap.
  $('[data-toggle="tooltip"]').tooltip();
  $('[data-toggle="popover"]').popover();

  // Cambiar la velocidad automática del carrusel (4500 milisegundos).
  $('#portadaCarrusel').carousel({
    interval: 4500,
    pause: 'hover',
    wrap: true
  });

  // Formulario de ejemplo: no envía información a un servidor.
  $('#formRegistro').on('submit', function (event) {
    event.preventDefault();
    $('#mensajeRegistro').removeClass('d-none');
    this.reset();
  });
});

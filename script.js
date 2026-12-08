
document.addEventListener('DOMContentLoaded', function () {
  /* ===== GALERÍA GLIGHTBOX ===== */
  if (typeof GLightbox === 'function') {
    GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true
    });
  }

  var body = document.body;
  var toggleBtn = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');

  /* ===== MODO OSCURO ===== */
  function guardarTema(valor) {
    try { localStorage.setItem('theme', valor); } catch (e) {}
  }

  function leerTema() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function aplicarTema(oscuro) {
    body.classList.toggle('dark', oscuro);
    themeIcon.classList.toggle('fa-moon', !oscuro);
    themeIcon.classList.toggle('fa-sun', oscuro);
    toggleBtn.setAttribute(
      'aria-label',
      oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );
  }

  var guardado = leerTema();
  var prefiereOscuro = window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  aplicarTema(guardado ? guardado === 'dark' : prefiereOscuro);

  toggleBtn.addEventListener('click', function () {
    var oscuro = !body.classList.contains('dark');
    aplicarTema(oscuro);
    guardarTema(oscuro ? 'dark' : 'light');
  });

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var alCambiar = function (e) {
      if (!leerTema()) { aplicarTema(e.matches); }
    };

    if (mq.addEventListener) { mq.addEventListener('change', alCambiar); }
    else if (mq.addListener) { mq.addListener(alCambiar); }
  }

  /* ===== SCROLL SUAVE ===== */
  var menu = document.getElementById('menuPrincipal');

  document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
    enlace.addEventListener('click', function (e) {
      var destino = enlace.getAttribute('href');
      if (destino.length < 2) { return; }

      var seccion = document.querySelector(destino);
      if (!seccion) { return; }

      e.preventDefault();
      seccion.scrollIntoView({ behavior: 'smooth' });

      if (menu && menu.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ===== FORMULARIO ===== */
  var formulario = document.getElementById('contactForm');

  if (formulario) {
    formulario.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('¡Mensaje enviado! 📧');
      formulario.reset();
    });
  }

  /* ===== SPOTIFY: OCULTAR Y MOSTRAR ===== */
  var spotify = document.getElementById('spotifyWidget');
  var ocultarSpotify = document.getElementById('spotifyHide');
  var mostrarSpotify = document.getElementById('spotifyShow');
  var zonaArrastre = document.getElementById('spotifyDragHandle');

  if (spotify && ocultarSpotify && mostrarSpotify && zonaArrastre) {

    ocultarSpotify.addEventListener('click', function () {
      spotify.hidden = true;
      mostrarSpotify.hidden = false;
    });

    mostrarSpotify.addEventListener('click', function () {
      spotify.hidden = false;
      mostrarSpotify.hidden = true;
    });

    /* ===== SPOTIFY: ARRASTRAR CON MOUSE O DEDO ===== */
    var moviendo = false;
    var desplazamientoX = 0;
    var desplazamientoY = 0;

    zonaArrastre.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) { return; }
      if (e.button !== 0 && e.pointerType === 'mouse') { return; }

      var rect = spotify.getBoundingClientRect();

      desplazamientoX = e.clientX - rect.left;
      desplazamientoY = e.clientY - rect.top;

      moviendo = true;
      zonaArrastre.setPointerCapture(e.pointerId);
      e.preventDefault();
    });

    zonaArrastre.addEventListener('pointermove', function (e) {
      if (!moviendo) { return; }

      var maxX = window.innerWidth - spotify.offsetWidth;
      var maxY = window.innerHeight - spotify.offsetHeight;

      var nuevaX = Math.max(0, Math.min(
        e.clientX - desplazamientoX, maxX
      ));

      var nuevaY = Math.max(0, Math.min(
        e.clientY - desplazamientoY, maxY
      ));

      spotify.style.left = nuevaX + 'px';
      spotify.style.top = nuevaY + 'px';
      spotify.style.right = 'auto';
      spotify.style.bottom = 'auto';
    });

    function terminarArrastre() {
      moviendo = false;
    }

    zonaArrastre.addEventListener('pointerup', terminarArrastre);
    zonaArrastre.addEventListener('pointercancel', terminarArrastre);
    zonaArrastre.addEventListener('lostpointercapture', terminarArrastre);
  }
});

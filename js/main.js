// Aquí irá el comportamiento del sitio (menú en celular, validación del formulario).

// Esta linea es para mantener actualizados los derechos de autor año con año.
document.getElementById("anio").textContent = new Date().getFullYear();

// Visor de fotos de la galería: ampliar, hacer zoom y navegar entre fotos.
(function () {
  const visor = document.getElementById("visor");
  const enlaces = Array.from(document.querySelectorAll(".galeria a.foto"));

  // Si el navegador no soporta <dialog>, los enlaces abren la foto directamente.
  if (!visor || typeof visor.showModal !== "function" || enlaces.length === 0) {
    return;
  }

  const imagen = document.getElementById("visor-img");
  const texto = document.getElementById("visor-texto");
  const area = visor.querySelector(".visor-area");
  let actual = 0;

  function mostrar(indice) {
    actual = (indice + enlaces.length) % enlaces.length;
    const enlace = enlaces[actual];
    const miniatura = enlace.querySelector("img");
    imagen.classList.remove("zoom");
    area.scrollTo(0, 0);
    imagen.src = enlace.href;
    imagen.alt = miniatura.alt;
    texto.textContent = enlace.querySelector("figcaption").textContent +
      " (" + (actual + 1) + " de " + enlaces.length + ")";
  }

  enlaces.forEach(function (enlace, i) {
    enlace.addEventListener("click", function (evento) {
      evento.preventDefault();
      mostrar(i);
      visor.showModal();
    });
  });

  visor.querySelector(".visor-cerrar").addEventListener("click", function () {
    visor.close();
  });
  visor.querySelector(".visor-ant").addEventListener("click", function () {
    mostrar(actual - 1);
  });
  visor.querySelector(".visor-sig").addEventListener("click", function () {
    mostrar(actual + 1);
  });

  // Tocar la foto alterna entre tamaño ajustado y ampliado.
  imagen.addEventListener("click", function () {
    imagen.classList.toggle("zoom");
  });

  // Cerrar al tocar el fondo oscuro.
  visor.addEventListener("click", function (evento) {
    if (evento.target === visor || evento.target === area) {
      visor.close();
    }
  });

  // Flechas del teclado para cambiar de foto (Esc cierra de forma nativa).
  visor.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") {
      mostrar(actual - 1);
    } else if (evento.key === "ArrowRight") {
      mostrar(actual + 1);
    }
  });
})();

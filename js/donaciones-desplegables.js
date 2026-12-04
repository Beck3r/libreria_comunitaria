// Secciones desplegables tipo acordeon solo una abierta a la vez
(() => {
  const botonesAcordeon = Array.from(document.querySelectorAll(".acordeon-boton"));

  botonesAcordeon.forEach((boton) => {
    boton.addEventListener("click", () => {
      const panel = document.getElementById(boton.getAttribute("aria-controls"));
      const estabaAbierto = boton.getAttribute("aria-expanded") === "true";

      // Cerrar todos
      botonesAcordeon.forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        b.querySelector(".acordeon-icono").textContent = "+";
        document.getElementById(b.getAttribute("aria-controls")).classList.remove("abierto");
      });

      // Abrir el que se clickeó (si estaba cerrado)
      if (!estabaAbierto) {
        boton.setAttribute("aria-expanded", "true");
        boton.querySelector(".acordeon-icono").textContent = "−";
        panel.classList.add("abierto");
      }
    });
  });
})();

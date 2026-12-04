(function () {
  const librosCatalogo = [
    { titulo: "Ingeniería de Software", autor: "Ian Sommerville", categoria: "Intercambio", area: "Software y Tecnología" },
    { titulo: "Crónica de una Muerte Anunciada", autor: "Gabriel García Márquez", categoria: "Donación", area: "Literatura" },
    { titulo: "Cálculo Diferencial e Integral", autor: "Ron Larson", categoria: "Venta", area: "Ciencias" },
    { titulo: "Sociología Contemporánea", autor: "Anthony Giddens", categoria: "Intercambio", area: "Ciencias Sociales" },
    { titulo: "JavaScript: El Lenguaje de la Web", autor: "Douglas Crockford", categoria: "Venta", area: "Software y Tecnología" },
    { titulo: "Rayuela", autor: "Julio Cortázar", categoria: "Donación", area: "Literatura" }
  ];

  const infoPestanas = {
    categorias:
      "<p><strong>Categorías disponibles:</strong> Selecciona una tarjeta para filtrar los libros por <em>Venta</em>, <em>Donación</em> o <em>Intercambio</em>.</p>",
    documentacion:
      "<p><strong>Documentación de la sección:</strong> Guías rápidas sobre el uso de filtros, organización por categoría/área y buenas prácticas en la comunidad.</p>"
  };

  const mapaIdsContadores = {
    "Venta": "cont-venta",
    "Donación": "cont-donacion",
    "Intercambio": "cont-intercambio"
  };

  const selCategoria = document.getElementById("filtro-categoria");
  const selArea = document.getElementById("filtro-area");
  const inpBusqueda = document.getElementById("busqueda-texto");
  const btnReset = document.getElementById("btn-reset-filtros");
  const contenedorLibros = document.getElementById("lista-libros-filtrados");
  const gridCategorias = document.getElementById("grid-resumen-categorias");
  const panelDocumentacion = document.getElementById("panel-documentacion-detalle");
  const botonesPestana = document.querySelectorAll(".boton-pestana");
  const contenidoPestana = document.getElementById("contenido-pestana");

  function mostrarLibros(lista) {
    if (!contenedorLibros) return;
    contenedorLibros.innerHTML = "";

    if (lista.length === 0) {
      contenedorLibros.innerHTML = "<p>No se encontraron libros con los filtros seleccionados.</p>";
      return;
    }

    lista.forEach((libro) => {
      const tarjeta = document.createElement("article");
      tarjeta.setAttribute("data-categoria", libro.categoria);
      tarjeta.setAttribute("data-area", libro.area);
      tarjeta.innerHTML = `
        <h3>${libro.titulo}</h3>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <span class="etiqueta-libro">${libro.categoria}</span>
        <span class="etiqueta-libro">${libro.area}</span>
      `;
      contenedorLibros.appendChild(tarjeta);
    });
  }

  function marcarTarjetaActiva(categoriaActiva) {
    document.querySelectorAll(".tarjeta-categoria-interactiva").forEach((tarjeta) => {
      const esActiva = tarjeta.getAttribute("data-cat-tarjeta") === categoriaActiva;
      tarjeta.classList.toggle("seleccionada", esActiva);
    });
  }

  function aplicarFiltros() {
    if (!selCategoria || !selArea || !inpBusqueda) return;

    const cat = selCategoria.value;
    const area = selArea.value;
    const texto = inpBusqueda.value.trim().toLowerCase();

    const filtrados = librosCatalogo.filter((libro) => {
      const coincideCat = cat === "todas" || libro.categoria === cat;
      const coincideArea = area === "todas" || libro.area === area;
      const coincideTexto =
        texto === "" ||
        libro.titulo.toLowerCase().includes(texto) ||
        libro.autor.toLowerCase().includes(texto);

      return coincideCat && coincideArea && coincideTexto;
    });

    mostrarLibros(filtrados);
    marcarTarjetaActiva(cat);
  }

  function actualizarContadoresCategorias() {
    Object.keys(mapaIdsContadores).forEach((catNombre) => {
      const total = librosCatalogo.filter((l) => l.categoria === catNombre).length;
      const spanCont = document.getElementById(mapaIdsContadores[catNombre]);
      if (spanCont) {
        spanCont.textContent = `${total} ${total === 1 ? "libro" : "libros"}`;
      }
    });
  }

  function cambiarVistaPestana(vista) {
    if (!contenidoPestana || !gridCategorias || !panelDocumentacion) return;
    contenidoPestana.innerHTML = infoPestanas[vista] || "";

    botonesPestana.forEach((b) => {
      b.classList.toggle("activa", b.getAttribute("data-vista") === vista);
    });

    if (vista === "documentacion") {
      gridCategorias.style.display = "none";
      panelDocumentacion.style.display = "block";
    } else {
      gridCategorias.style.display = "grid";
      panelDocumentacion.style.display = "none";
    }
  }

  if (selCategoria) selCategoria.addEventListener("change", aplicarFiltros);
  if (selArea) selArea.addEventListener("change", aplicarFiltros);
  if (inpBusqueda) inpBusqueda.addEventListener("input", aplicarFiltros);

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      selCategoria.value = "todas";
      selArea.value = "todas";
      inpBusqueda.value = "";
      aplicarFiltros();
      cambiarVistaPestana("categorias");
    });
  }

  document.querySelectorAll(".tarjeta-categoria-interactiva").forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
      const catElegida = tarjeta.getAttribute("data-cat-tarjeta");
      if (selCategoria) {
        selCategoria.value = selCategoria.value === catElegida ? "todas" : catElegida;
      }
      aplicarFiltros();
    });
  });

  botonesPestana.forEach((boton) => {
    boton.addEventListener("click", () => {
      cambiarVistaPestana(boton.getAttribute("data-vista"));
    });
  });

  actualizarContadoresCategorias();
  cambiarVistaPestana("categorias");
  mostrarLibros(librosCatalogo);
})();
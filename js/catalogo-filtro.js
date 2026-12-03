/* =========================================================
   Módulo de Catálogo y Filtros - Librería Comunitaria
   Archivo: js/catalogo-filtro.js
   ========================================================= */

const CLAVE_STORAGE = "libreria_comunitaria_libros";

const LIBROS_INICIALES = [
  {
    id: 1,
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    modalidad: "venta",
    estado: "como-nuevo",
    fecha: "2026-11-10",
    precio: 12.5,
    disponible: true
  },
  {
    id: 2,
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    modalidad: "donacion",
    estado: "bueno",
    fecha: "2026-11-15",
    precio: 0,
    disponible: true
  },
  {
    id: 3,
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    modalidad: "intercambio",
    estado: "usado",
    fecha: "2026-11-22",
    precio: 0,
    disponible: true
  },
  {
    id: 4,
    titulo: "La casa de los espíritus",
    autor: "Isabel Allende",
    modalidad: "venta",
    estado: "bueno",
    fecha: "2026-11-28",
    precio: 9.0,
    disponible: true
  }
];

function obtenerLibros() {
  const datosGuardados = localStorage.getItem(CLAVE_STORAGE);
  if (!datosGuardados) {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(LIBROS_INICIALES));
    return [...LIBROS_INICIALES];
  }
  try {
    return JSON.parse(datosGuardados);
  } catch (error) {
    return [...LIBROS_INICIALES];
  }
}

function formatearModalidad(modalidad) {
  const etiquetas = {
    venta: "Venta",
    intercambio: "Intercambio",
    donacion: "Donación"
  };
  return etiquetas[modalidad] || modalidad;
}

function formatearEstado(estado) {
  const estados = {
    "como-nuevo": "Como nuevo",
    bueno: "Buen estado",
    usado: "Usado con detalles"
  };
  return estados[estado] || estado;
}

function renderizarTarjetasCatalogo() {
  const contenedor = document.getElementById("contenedor-catalogo");
  const inputBuscar = document.getElementById("input-buscar");
  const selectModalidad = document.getElementById("filtro-modalidad");

  if (!contenedor) return;

  const textoBusqueda = (inputBuscar ? inputBuscar.value : "").trim().toLowerCase();
  const modalidadSeleccionada = selectModalidad ? selectModalidad.value : "todos";
  const esVistaCompacta = contenedor.getAttribute("data-vista") === "compacta";

  const libros = obtenerLibros();

  const filtrados = libros.filter((libro) => {
    if (!libro.disponible) return false;

    const coincideTexto =
      libro.titulo.toLowerCase().includes(textoBusqueda) ||
      libro.autor.toLowerCase().includes(textoBusqueda);

    const coincideModalidad =
      modalidadSeleccionada === "todos" || libro.modalidad === modalidadSeleccionada;

    return coincideTexto && coincideModalidad;
  });

  contenedor.innerHTML = "";

  if (filtrados.length === 0) {
    const mensajeVacio = document.createElement("p");
    mensajeVacio.textContent = "No se encontraron libros disponibles con los filtros seleccionados.";
    contenedor.appendChild(mensajeVacio);
    return;
  }

  filtrados.forEach((libro) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-libro";

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta-modalidad";
    etiqueta.textContent = formatearModalidad(libro.modalidad);

    const titulo = document.createElement("h3");
    titulo.textContent = libro.titulo;

    const autor = document.createElement("p");
    autor.textContent = `Autor: ${libro.autor}`;

    const precioTexto =
      libro.modalidad === "venta"
        ? `Precio: $${Number(libro.precio).toFixed(2)} USD`
        : "Sin costo (Donación / Intercambio)";

    const precio = document.createElement("p");
    precio.innerHTML = `<strong>${precioTexto}</strong>`;

    tarjeta.appendChild(etiqueta);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(autor);

    if (!esVistaCompacta) {
      const estado = document.createElement("p");
      estado.textContent = `Estado: ${formatearEstado(libro.estado)}`;

      const fecha = document.createElement("p");
      fecha.textContent = `Registrado: ${libro.fecha}`;

      tarjeta.appendChild(estado);
      tarjeta.appendChild(fecha);
    }

    tarjeta.appendChild(precio);
    contenedor.appendChild(tarjeta);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const inputBuscar = document.getElementById("input-buscar");
  const selectModalidad = document.getElementById("filtro-modalidad");
  const btnLimpiar = document.getElementById("btn-limpiar-filtros");
  const btnToggleVista = document.getElementById("btn-toggle-vista");
  const contenedor = document.getElementById("contenedor-catalogo");

  if (inputBuscar) {
    inputBuscar.addEventListener("input", renderizarTarjetasCatalogo);
  }

  if (selectModalidad) {
    selectModalidad.addEventListener("change", renderizarTarjetasCatalogo);
  }

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      if (inputBuscar) inputBuscar.value = "";
      if (selectModalidad) selectModalidad.value = "todos";
      renderizarTarjetasCatalogo();
    });
  }

  if (btnToggleVista && contenedor) {
    btnToggleVista.addEventListener("click", () => {
      const vistaActual = contenedor.getAttribute("data-vista");
      const nuevaVista = vistaActual === "compacta" ? "normal" : "compacta";
      contenedor.setAttribute("data-vista", nuevaVista);
      renderizarTarjetasCatalogo();
    });
  }

  renderizarTarjetasCatalogo();
});
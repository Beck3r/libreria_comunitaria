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
    categoria: "literatura",
    propietario: "Ricardo León",
    correo: "ricardo@gmail.com",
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
    categoria: "literatura",
    propietario: "María Lopez",
    correo: "maria@gmail.com",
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
    categoria: "literatura",
    propietario: "Carlos Perez",
    correo: "perez@gmail.com",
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
    categoria: "literatura",
    propietario: "Ana Torres",
    correo: "torres@gmail.com",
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
    const libros = JSON.parse(datosGuardados);

    const librosActualizados = libros.map((libro) => {
      const libroInicial = LIBROS_INICIALES.find(
        (inicial) => String(inicial.id) === String(libro.id)
      );

      const categoriaFalta =
        !libro.categoria || libro.categoria === "otros";

      const propietarioFalta =
        !libro.propietario ||
        libro.propietario === "No registrado" ||
        libro.propietario === "Propietario de la comunidad";

      const correoFalta =
        !libro.correo ||
        libro.correo === "No disponible" ||
        libro.correo === "No registrado";

      return {
        ...libro,
        categoria: categoriaFalta
          ? (libroInicial?.categoria || "otros")
          : libro.categoria,
        propietario: propietarioFalta
          ? (libroInicial?.propietario || "No registrado")
          : libro.propietario,
        correo: correoFalta
          ? (libroInicial?.correo || "No disponible")
          : libro.correo
      };
    });

    localStorage.setItem(
      CLAVE_STORAGE,
      JSON.stringify(librosActualizados)
    );

    return librosActualizados;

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
function formatearCategoria(categoria) {
  const categorias = {
    literatura: "Literatura",
    "ciencia-ficcion": "Ciencia ficción",
    historia: "Historia",
    educacion: "Educación",
    tecnologia: "Tecnología",
    "desarrollo-personal": "Desarrollo personal",
    otros: "Otros"
  };

  return categorias[categoria] || "Sin categoría";
}

function renderizarTarjetasCatalogo() {
  const contenedor = document.getElementById("contenedor-catalogo");
  const inputBuscar = document.getElementById("input-buscar");
  const selectModalidad = document.getElementById("filtro-modalidad");
  const selectCategoria = document.getElementById("filtro-categoria");

  if (!contenedor) return;

  const textoBusqueda = (inputBuscar ? inputBuscar.value : "").trim().toLowerCase();
  const modalidadSeleccionada = selectModalidad ? selectModalidad.value : "todos";
  const categoriaSeleccionada = selectCategoria ? selectCategoria.value : "todas";
  const esVistaCompacta = contenedor.getAttribute("data-vista") === "compacta";

  const libros = obtenerLibros();

  const filtrados = libros.filter((libro) => {
    if (!libro.disponible) return false;

    const coincideTexto =
      libro.titulo.toLowerCase().includes(textoBusqueda) ||
      libro.autor.toLowerCase().includes(textoBusqueda);
    
      const coincideModalidad = modalidadSeleccionada === "todos" || libro.modalidad === modalidadSeleccionada;
      const coincideCategoria = categoriaSeleccionada === "todas" || libro.categoria === categoriaSeleccionada;
      return coincideTexto && coincideModalidad && coincideCategoria;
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
    const categoria = document.createElement("p");
    categoria.textContent = `Categoría: ${formatearCategoria(libro.categoria)}`;
    const propietario = document.createElement("p");
    propietario.textContent = `Publicado por: ${libro.propietario || "No registrado"}`;

    const precioTexto =
      libro.modalidad === "venta"
        ? `Precio: $${Number(libro.precio).toFixed(2)} USD`
        : "Sin costo (Donación / Intercambio)";

    const precio = document.createElement("p");
    precio.innerHTML = `<strong>${precioTexto}</strong>`;

    tarjeta.appendChild(etiqueta);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(autor);
    tarjeta.appendChild(categoria);
    tarjeta.appendChild(propietario);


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
  const selectCategoria = document.getElementById("filtro-categoria");
  const btnLimpiar = document.getElementById("btn-limpiar-filtros");
  const btnToggleVista = document.getElementById("btn-toggle-vista");
  const contenedor = document.getElementById("contenedor-catalogo");

  if (inputBuscar) {
    inputBuscar.addEventListener("input", renderizarTarjetasCatalogo);
  }

  if (selectModalidad) {
    selectModalidad.addEventListener("change", renderizarTarjetasCatalogo);
  }
  
  if (selectCategoria) {
    selectCategoria.addEventListener("change", renderizarTarjetasCatalogo);
  }

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      if (inputBuscar) inputBuscar.value = "";
      if (selectModalidad) selectModalidad.value = "todos";
      if (selectCategoria) selectCategoria.value = "todas";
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
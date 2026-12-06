const STORAGE_KEY_RESENAS = "communy_books_resenas_v1";

const RESENAS_INICIALES = [
  {
    id: "res-1",
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    lector: "Valeria Mendoza",
    valoracion: 5,
    modalidad: "Intercambio",
    estadoEjemplar: "Excelente",
    fecha: "2026-11-18",
    comentario: "Ejemplar en excelente estado. Una lectura inolvidable ideal para intercambiar en la comunidad.",
    recomienda: true
  },
  {
    id: "res-2",
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    lector: "Mateo Andrade",
    valoracion: 5,
    modalidad: "Donación",
    estadoEjemplar: "Bueno",
    fecha: "2026-11-22",
    comentario: "Corto, profundo y perfecto para lectores jóvenes o para regalar en encuentros vecinales.",
    recomienda: true
  },
  {
    id: "res-3",
    titulo: "Crónica de una muerte anunciada",
    autor: "Gabriel García Márquez",
    lector: "Sofía Cevallos",
    valoracion: 4,
    modalidad: "Venta económica",
    estadoEjemplar: "Bueno",
    fecha: "2026-11-25",
    comentario: "Ritmo ágil que atrapa desde las primeras páginas; tiene un leve desgaste en las esquinas de la portada.",
    recomienda: true
  },
  {
    id: "res-4",
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    lector: "Diego Paredes",
    valoracion: 3,
    modalidad: "Intercambio",
    estadoEjemplar: "Bueno",
    fecha: "2026-11-28",
    comentario: "Propuesta experimental exigente; conviene leerla con calma y elegir el orden de lectura.",
    recomienda: false
  },
  {
    id: "res-5",
    titulo: "Ensayo sobre la ceguera",
    autor: "José Saramago",
    lector: "Camila Suárez",
    valoracion: 2,
    modalidad: "Lectura comunitaria",
    estadoEjemplar: "Regular",
    fecha: "2026-12-01",
    comentario: "Tema potente, pero la puntuación continua y el desgaste del lomo requieren lectura pausada.",
    recomienda: false
  }
];

function obtenerResenas() {
  const guardado = localStorage.getItem(STORAGE_KEY_RESENAS);
  if (!guardado) {
    localStorage.setItem(STORAGE_KEY_RESENAS, JSON.stringify(RESENAS_INICIALES));
    return [...RESENAS_INICIALES];
  }
  try {
    const parsed = JSON.parse(guardado);
    return Array.isArray(parsed) ? parsed : [...RESENAS_INICIALES];
  } catch {
    localStorage.setItem(STORAGE_KEY_RESENAS, JSON.stringify(RESENAS_INICIALES));
    return [...RESENAS_INICIALES];
  }
}

function guardarResenas(lista) {
  localStorage.setItem(STORAGE_KEY_RESENAS, JSON.stringify(lista));
}

function formatearEstrellas(valor) {
  const num = Number(valor) || 0;
  const llenas = "★".repeat(Math.max(0, Math.min(5, num)));
  const vacias = "☆".repeat(Math.max(0, 5 - num));
  return `${llenas}${vacias} (${num}/5)`;
}

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

function configurarMenuMovil() {
  const botonMenu = document.getElementById("boton-menu-movil");
  const navMenu = document.getElementById("menu-navegacion");
  if (!botonMenu || !navMenu) return;

  botonMenu.addEventListener("click", () => {
    const estaAbierto = navMenu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(estaAbierto));
  });
}

/* =========================
   VISTA PÚBLICA Y FILTROS
   ========================= */
let refrescarVistaResenasGlobal = null;

function inicializarVistaResenas() {
  const contenedorLista = document.getElementById("contenedor-lista-resenas");
  const contadorTexto = document.getElementById("contador-resenas");
  const botonesGrupo = document.getElementById("botones-valoracion");
  const selectValoracion = document.getElementById("select-filtro-valoracion");
  const inputBuscar = document.getElementById("input-buscar-resena");
  const btnLimpiar = document.getElementById("btn-limpiar-filtros");
  const btnToggleRec = document.getElementById("btn-toggle-recomendaciones");
  const panelRec = document.getElementById("panel-recomendaciones");

  if (!contenedorLista) return;

  let filtroValoracionActual = "todas";
  let textoBusquedaActual = "";

  function coincideValoracion(valoracion, filtro) {
    const num = Number(valoracion);
    if (filtro === "todas") return true;
    if (filtro === "baja") return num >= 1 && num <= 2;
    return num === Number(filtro);
  }

  function renderizarResenasFiltradas() {
    const todas = obtenerResenas();
    const consulta = textoBusquedaActual.trim().toLowerCase();

    const filtradas = todas.filter((item) => {
      const pasaEstrellas = coincideValoracion(item.valoracion, filtroValoracionActual);
      const pasaTexto =
        !consulta ||
        item.titulo.toLowerCase().includes(consulta) ||
        item.autor.toLowerCase().includes(consulta) ||
        item.lector.toLowerCase().includes(consulta) ||
        item.comentario.toLowerCase().includes(consulta);
      return pasaEstrellas && pasaTexto;
    });

    if (contadorTexto) {
      contadorTexto.textContent = `Mostrando ${filtradas.length} de ${todas.length} reseñas registradas.`;
    }

    if (filtradas.length === 0) {
      contenedorLista.innerHTML = `
        <article class="tarjeta-resena" data-valoracion="0">
          <h3>No hay reseñas con este filtro</h3>
          <p>Prueba seleccionando otra valoración o limpia la búsqueda para ver más opiniones.</p>
        </article>
      `;
      return;
    }

    contenedorLista.innerHTML = filtradas
      .map(
        (resena) => `
        <article class="tarjeta-resena" data-valoracion="${escaparHTML(String(resena.valoracion))}">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem;">
              <span class="estrellas-valoracion">${formatearEstrellas(resena.valoracion)}</span>
              <span class="etiqueta-modalidad">${escaparHTML(resena.modalidad)}</span>
            </div>
            <h3 style="margin: 0.25rem 0; color: #0f172a;">${escaparHTML(resena.titulo)}</h3>
            <p style="font-size: 0.9rem; color: #475569; margin-bottom: 0.35rem;">
              <strong>Autor:</strong> ${escaparHTML(resena.autor)} &bull; <strong>Lector:</strong> ${escaparHTML(resena.lector)}
            </p>
            <p style="font-size: 0.85rem; color: #475569; margin-bottom: 0.5rem;">
              <strong>Estado:</strong> ${escaparHTML(resena.estadoEjemplar || "Bueno")}
            </p>
            <p>${escaparHTML(resena.comentario)}</p>
          </div>
          <div style="font-size: 0.85rem; color: #64748b; border-top: 1px solid #f1f5f9; padding-top: 0.5rem; display: flex; justify-content: space-between;">
            <span>${resena.recomienda ? "✔ Recomendado" : "No recomendado"}</span>
            <span>${escaparHTML(resena.fecha)}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  refrescarVistaResenasGlobal = renderizarResenasFiltradas;

  function sincronizarControlesValoracion(nuevoValor) {
    filtroValoracionActual = nuevoValor;
    if (selectValoracion) {
      selectValoracion.value = nuevoValor;
    }
    if (botonesGrupo) {
      const botones = botonesGrupo.querySelectorAll(".boton-filtro-estrella");
      botones.forEach((btn) => {
        btn.classList.toggle("activo", btn.dataset.valoracion === nuevoValor);
      });
    }
    renderizarResenasFiltradas();
  }

  if (botonesGrupo) {
    botonesGrupo.addEventListener("click", (evento) => {
      const boton = evento.target.closest(".boton-filtro-estrella");
      if (!boton) return;
      sincronizarControlesValoracion(boton.dataset.valoracion || "todas");
    });
  }

  if (selectValoracion) {
    selectValoracion.addEventListener("change", (evento) => {
      sincronizarControlesValoracion(evento.target.value);
    });
  }

  if (inputBuscar) {
    inputBuscar.addEventListener("input", (evento) => {
      textoBusquedaActual = evento.target.value;
      renderizarResenasFiltradas();
    });
  }

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      textoBusquedaActual = "";
      if (inputBuscar) inputBuscar.value = "";
      sincronizarControlesValoracion("todas");
    });
  }

  if (btnToggleRec && panelRec) {
    btnToggleRec.addEventListener("click", () => {
      const oculto = panelRec.classList.toggle("oculto");
      btnToggleRec.textContent = oculto ? "Mostrar recomendaciones" : "Ocultar recomendaciones";
    });
  }

  renderizarResenasFiltradas();
}

/* =========================
   PANEL CRUD
   ========================= */
function inicializarCrudResenas() {
  const form = document.getElementById("form-crud-resenas");
  const contenedorTabla = document.getElementById("lista-crud-resenas");
  const alertaError = document.getElementById("alerta-error-crud");
  const alertaExito = document.getElementById("alerta-exito-crud");
  const btnCancelar = document.getElementById("btn-cancelar-edicion");
  const btnGuardar = document.getElementById("btn-guardar-resena");

  if (!form || !contenedorTabla) return;

  const campoId = document.getElementById("campo-id-resena");
  const campoTitulo = document.getElementById("campo-titulo-libro");
  const campoAutor = document.getElementById("campo-autor-libro");
  const campoLector = document.getElementById("campo-lector-resena");
  const campoValoracion = document.getElementById("campo-valoracion-resena");
  const campoModalidad = document.getElementById("campo-modalidad-resena");
  const campoFecha = document.getElementById("campo-fecha-resena");
  const campoComentario = document.getElementById("campo-comentario-resena");
  const campoRecomienda = document.getElementById("campo-recomienda-libro");

  const erroresMap = {
    titulo: document.getElementById("error-titulo-libro"),
    autor: document.getElementById("error-autor-libro"),
    lector: document.getElementById("error-lector-resena"),
    valoracion: document.getElementById("error-valoracion-resena"),
    modalidad: document.getElementById("error-modalidad-resena"),
    estado: document.getElementById("error-estado-ejemplar"),
    fecha: document.getElementById("error-fecha-resena"),
    comentario: document.getElementById("error-comentario-resena")
  };

  function obtenerEstadoSeleccionado() {
    const seleccionado = form.querySelector('input[name="estadoEjemplar"]:checked');
    return seleccionado ? seleccionado.value : "";
  }

  function establecerEstadoSeleccionado(valor) {
    const radios = form.querySelectorAll('input[name="estadoEjemplar"]');
    radios.forEach((radio) => {
      radio.checked = radio.value === valor;
    });
  }

  function limpiarErroresCampos() {
    Object.values(erroresMap).forEach((el) => {
      if (el) el.textContent = "";
    });
  }

  function mostrarErrorCampo(clave, mensaje) {
    if (erroresMap[clave]) {
      erroresMap[clave].textContent = mensaje;
    }
  }

  function mostrarError(mensaje) {
    if (alertaExito) alertaExito.style.display = "none";
    if (alertaError) {
      alertaError.textContent = mensaje;
      alertaError.style.display = "block";
    }
  }

  function mostrarExito(mensaje) {
    if (alertaError) alertaError.style.display = "none";
    if (alertaExito) {
      alertaExito.textContent = mensaje;
      alertaExito.style.display = "block";
    }
  }

  function limpiarAlertas() {
    if (alertaError) alertaError.style.display = "none";
    if (alertaExito) alertaExito.style.display = "none";
    limpiarErroresCampos();
  }

  function resetearFormulario() {
    form.reset();
    if (campoId) campoId.value = "";
    establecerEstadoSeleccionado("");
    if (campoRecomienda) campoRecomienda.checked = true;
    if (btnGuardar) btnGuardar.textContent = "Guardar reseña";
    limpiarAlertas();
  }

  function esFechaValida(valorFecha) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valorFecha);
    if (!match) return false;
    const anio = Number(match[1]);
    const mes = Number(match[2]);
    const dia = Number(match[3]);
    if (anio < 1900 || anio > 2100 || mes < 1 || mes > 12 || dia < 1 || dia > 31) {
      return false;
    }
    const fechaObj = new Date(anio, mes - 1, dia);
    return (
      fechaObj.getFullYear() === anio &&
      fechaObj.getMonth() === mes - 1 &&
      fechaObj.getDate() === dia
    );
  }

  function validarDatosFormulario() {
    limpiarErroresCampos();

    const titulo = (campoTitulo?.value || "").trim();
    const autor = (campoAutor?.value || "").trim();
    const lector = (campoLector?.value || "").trim();
    const valoracionRaw = (campoValoracion?.value || "").trim();
    const valoracionNum = Number(valoracionRaw);
    const modalidad = (campoModalidad?.value || "").trim();
    const estadoEjemplar = obtenerEstadoSeleccionado();
    const fecha = (campoFecha?.value || "").trim();
    const comentario = (campoComentario?.value || "").trim();
    const recomienda = Boolean(campoRecomienda?.checked);

    const patronNombrePersona = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s.'-]+$/;
    const mensajes = [];

    if (!titulo) {
      const msg = "El título del libro es obligatorio.";
      mostrarErrorCampo("titulo", msg);
      mensajes.push(msg);
    } else if (titulo.length < 2 || titulo.length > 120) {
      const msg = "El título debe tener entre 2 y 120 caracteres.";
      mostrarErrorCampo("titulo", msg);
      mensajes.push(msg);
    }

    if (!autor) {
      const msg = "El nombre del autor es obligatorio.";
      mostrarErrorCampo("autor", msg);
      mensajes.push(msg);
    } else if (autor.length < 2 || autor.length > 80) {
      const msg = "El autor debe tener entre 2 y 80 caracteres.";
      mostrarErrorCampo("autor", msg);
      mensajes.push(msg);
    }

    if (!lector) {
      const msg = "El nombre del lector es obligatorio.";
      mostrarErrorCampo("lector", msg);
      mensajes.push(msg);
    } else if (!patronNombrePersona.test(lector) || lector.length < 2) {
      const msg = "Ingresa un nombre de lector válido (solo letras y espacios, mínimo 2 caracteres).";
      mostrarErrorCampo("lector", msg);
      mensajes.push(msg);
    }

    if (!valoracionRaw) {
      const msg = "La valoración numérica es obligatoria.";
      mostrarErrorCampo("valoracion", msg);
      mensajes.push(msg);
    } else if (!Number.isInteger(valoracionNum) || valoracionNum < 1 || valoracionNum > 5) {
      const msg = "La valoración debe ser un número entero entre 1 y 5.";
      mostrarErrorCampo("valoracion", msg);
      mensajes.push(msg);
    }

    if (!modalidad) {
      const msg = "Debes seleccionar una modalidad.";
      mostrarErrorCampo("modalidad", msg);
      mensajes.push(msg);
    }

    if (!estadoEjemplar) {
      const msg = "Debes seleccionar el estado físico del ejemplar.";
      mostrarErrorCampo("estado", msg);
      mensajes.push(msg);
    }

    if (!fecha) {
      const msg = "La fecha de la reseña es obligatoria.";
      mostrarErrorCampo("fecha", msg);
      mensajes.push(msg);
    } else if (!esFechaValida(fecha)) {
      const msg = "Ingresa una fecha válida con formato AAAA-MM-DD.";
      mostrarErrorCampo("fecha", msg);
      mensajes.push(msg);
    }

    if (!comentario) {
      const msg = "El comentario de la reseña es obligatorio.";
      mostrarErrorCampo("comentario", msg);
      mensajes.push(msg);
    } else if (comentario.length < 8 || comentario.length > 500) {
      const msg = "El comentario debe tener entre 8 y 500 caracteres.";
      mostrarErrorCampo("comentario", msg);
      mensajes.push(msg);
    }

    if (mensajes.length > 0) {
      return {
        valido: false,
        error: `Revisa los campos del formulario (${mensajes.length} observación(es)): ${mensajes[0]}`
      };
    }

    return {
      valido: true,
      datos: {
        titulo,
        autor,
        lector,
        valoracion: valoracionNum,
        modalidad,
        estadoEjemplar,
        fecha,
        comentario,
        recomienda
      }
    };
  }

  function renderizarTablaCrud() {
    const registros = obtenerResenas();

    if (registros.length === 0) {
      contenedorTabla.innerHTML = "<p>No hay reseñas registradas aún. Crea la primera desde el formulario.</p>";
      return;
    }

    contenedorTabla.innerHTML = `
      <table class="tabla-resenas-crud">
        <thead>
          <tr>
            <th>Libro / Autor</th>
            <th>Lector</th>
            <th>Valoración</th>
            <th>Modalidad / Estado</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${registros
            .map(
              (item) => `
            <tr>
              <td>
                <strong>${escaparHTML(item.titulo)}</strong><br />
                <span style="color: #64748b; font-size: 0.82rem;">${escaparHTML(item.autor)}</span>
              </td>
              <td>${escaparHTML(item.lector)}</td>
              <td>${formatearEstrellas(item.valoracion)}</td>
              <td>
                ${escaparHTML(item.modalidad)}<br />
                <span style="color: #64748b; font-size: 0.82rem;">Estado: ${escaparHTML(item.estadoEjemplar || "Bueno")}</span>
              </td>
              <td>${escaparHTML(item.fecha)}</td>
              <td>
                <div class="acciones-fila-crud">
                  <button type="button" class="btn-mini-editar" data-accion="editar" data-id="${escaparHTML(item.id)}">
                    Editar
                  </button>
                  <button type="button" class="btn-mini-eliminar" data-accion="eliminar" data-id="${escaparHTML(item.id)}">
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  function actualizarTodo() {
    renderizarTablaCrud();
    if (typeof refrescarVistaResenasGlobal === "function") {
      refrescarVistaResenasGlobal();
    }
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const resultado = validarDatosFormulario();

    if (!resultado.valido) {
      mostrarError(resultado.error);
      return;
    }

    const listaActual = obtenerResenas();
    const idEditando = (campoId?.value || "").trim();

    if (idEditando) {
      const actualizada = listaActual.map((item) =>
        item.id === idEditando ? { ...item, ...resultado.datos } : item
      );
      guardarResenas(actualizada);
      mostrarExito("Reseña actualizada correctamente.");
    } else {
      const nuevaResena = {
        id: `res-${Date.now()}`,
        ...resultado.datos
      };
      listaActual.unshift(nuevaResena);
      guardarResenas(listaActual);
      mostrarExito("Nueva reseña registrada correctamente.");
    }

    actualizarTodo();
    form.reset();
    if (campoId) campoId.value = "";
    establecerEstadoSeleccionado("");
    if (campoRecomienda) campoRecomienda.checked = true;
    if (btnGuardar) btnGuardar.textContent = "Guardar reseña";
    if (alertaError) alertaError.style.display = "none";
    limpiarErroresCampos();
  });

  if (btnCancelar) {
    btnCancelar.addEventListener("click", () => {
      resetearFormulario();
    });
  }

  contenedorTabla.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton) return;

    const accion = boton.dataset.accion;
    const id = boton.dataset.id;
    const listaActual = obtenerResenas();

    if (accion === "editar") {
      const encontrada = listaActual.find((item) => item.id === id);
      if (!encontrada) return;

      limpiarAlertas();
      if (campoId) campoId.value = encontrada.id;
      if (campoTitulo) campoTitulo.value = encontrada.titulo;
      if (campoAutor) campoAutor.value = encontrada.autor;
      if (campoLector) campoLector.value = encontrada.lector;
      if (campoValoracion) campoValoracion.value = String(encontrada.valoracion);
      if (campoModalidad) campoModalidad.value = encontrada.modalidad;
      establecerEstadoSeleccionado(encontrada.estadoEjemplar || "");
      if (campoFecha) campoFecha.value = encontrada.fecha;
      if (campoComentario) campoComentario.value = encontrada.comentario;
      if (campoRecomienda) campoRecomienda.checked = Boolean(encontrada.recomienda);
      if (btnGuardar) btnGuardar.textContent = "Actualizar reseña";
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (accion === "eliminar") {
      const filtrada = listaActual.filter((item) => item.id !== id);
      guardarResenas(filtrada);
      if ((campoId?.value || "") === id) {
        resetearFormulario();
      }
      actualizarTodo();
      mostrarExito("Reseña eliminada del registro.");
    }
  });

  renderizarTablaCrud();
}

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuMovil();
  inicializarVistaResenas();
  inicializarCrudResenas();
});
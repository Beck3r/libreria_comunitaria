document.addEventListener("DOMContentLoaded", function () {
  var CLAVE_CATEGORIAS = "librovecino_categorias_crud_v1";

  var categoriasIniciales = [
    {
      id: "cat-venta",
      nombre: "Venta",
      modalidad: "Venta",
      maxEjemplares: 10,
      prioridad: "Media",
      activa: true,
      descripcion: "Libros a precio accesible entre miembros de la comunidad."
    },
    {
      id: "cat-donacion",
      nombre: "Donación",
      modalidad: "Donación",
      maxEjemplares: 15,
      prioridad: "Alta",
      activa: true,
      descripcion: "Ejemplares cedidos de forma gratuita para fomentar la lectura."
    },
    {
      id: "cat-intercambio",
      nombre: "Intercambio",
      modalidad: "Intercambio",
      maxEjemplares: 8,
      prioridad: "Alta",
      activa: true,
      descripcion: "Trueque directo de libros entre lectores de la misma zona."
    }
  ];

  var librosCatalogo = [
    { titulo: "Ingeniería de Software", autor: "Ian Sommerville", categoria: "Intercambio", area: "Software y Tecnología" },
    { titulo: "Crónica de una Muerte Anunciada", autor: "Gabriel García Márquez", categoria: "Donación", area: "Literatura" },
    { titulo: "Cálculo Diferencial e Integral", autor: "Ron Larson", categoria: "Venta", area: "Ciencias" },
    { titulo: "Sociología Contemporánea", autor: "Anthony Giddens", categoria: "Intercambio", area: "Ciencias Sociales" },
    { titulo: "JavaScript: El Lenguaje de la Web", autor: "Douglas Crockford", categoria: "Venta", area: "Software y Tecnología" },
    { titulo: "Rayuela", autor: "Julio Cortázar", categoria: "Donación", area: "Literatura" }
  ];

  var infoPestanas = {
    categorias:
      "<p><strong>Categorías disponibles:</strong> Selecciona una tarjeta para filtrar los libros por <em>Venta</em>, <em>Donación</em> o <em>Intercambio</em>.</p>",
    documentacion:
      "<p><strong>Documentación de la sección:</strong> Guías rápidas sobre el uso de filtros, organización por categoría/área y buenas prácticas en la comunidad.</p>"
  };

  var mapaIdsContadores = {
    "Venta": "cont-venta",
    "Donación": "cont-donacion",
    "Intercambio": "cont-intercambio"
  };

  var selCategoria = document.getElementById("filtro-categoria");
  var selArea = document.getElementById("filtro-area");
  var inpBusqueda = document.getElementById("busqueda-texto");
  var btnReset = document.getElementById("btn-reset-filtros");
  var contenedorLibros = document.getElementById("lista-libros-filtrados");
  var gridCategorias = document.getElementById("grid-resumen-categorias");
  var panelDocumentacion = document.getElementById("panel-documentacion-detalle");
  var botonesPestana = document.querySelectorAll(".boton-pestana");
  var contenidoPestana = document.getElementById("contenido-pestana");

  // Elementos del CRUD de categorías
  var formCategoria = document.getElementById("form-crud-categoria");
  var inputIdCategoria = document.getElementById("id-categoria-edicion");
  var inputNombreCategoria = document.getElementById("input-nombre-categoria");
  var selectModalidadBase = document.getElementById("select-modalidad-base");
  var inputMaxEjemplares = document.getElementById("input-max-ejemplares");
  var radiosPrioridad = document.querySelectorAll('input[name="prioridadCategoria"]');
  var inputDescripcionCategoria = document.getElementById("input-descripcion-categoria");
  var checkCategoriaActiva = document.getElementById("check-categoria-activa");
  var mensajeCrudCategoria = document.getElementById("mensaje-crud-categoria");
  var btnGuardarCategoria = document.getElementById("btn-guardar-categoria");
  var btnCancelarEdicion = document.getElementById("btn-cancelar-edicion-categoria");
  var cuerpoTablaCategorias = document.getElementById("cuerpo-tabla-categorias");

  // Menú móvil
  var botonMenuMovil = document.getElementById("boton-menu-movil");
  var menuNavegacion = document.getElementById("menu-navegacion");
  if (botonMenuMovil && menuNavegacion) {
    botonMenuMovil.addEventListener("click", function () {
      var estaAbierto = menuNavegacion.classList.toggle("abierto");
      botonMenuMovil.setAttribute("aria-expanded", String(estaAbierto));
    });
  }

  function mostrarMensajeCrud(texto, tipo) {
    if (!mensajeCrudCategoria) return;
    mensajeCrudCategoria.textContent = texto;
    mensajeCrudCategoria.className = "mensaje-feedback " + (tipo || "exito");
  }

  function obtenerPrioridadSeleccionada() {
    for (var i = 0; i < radiosPrioridad.length; i++) {
      if (radiosPrioridad[i].checked) {
        return radiosPrioridad[i].value;
      }
    }
    return "Media";
  }

  function establecerPrioridadSeleccionada(valor) {
    var asignado = false;
    radiosPrioridad.forEach(function (radio) {
      var coincide = radio.value === valor;
      radio.checked = coincide;
      if (coincide) asignado = true;
    });
    if (!asignado && radiosPrioridad.length > 1) {
      radiosPrioridad[1].checked = true;
    }
  }

  function obtenerCategorias() {
    try {
      var raw = localStorage.getItem(CLAVE_CATEGORIAS);
      if (!raw) {
        localStorage.setItem(CLAVE_CATEGORIAS, JSON.stringify(categoriasIniciales));
        return categoriasIniciales.slice();
      }
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
      return categoriasIniciales.slice();
    } catch (error) {
      console.error("Error al leer categorías desde localStorage:", error);
      return categoriasIniciales.slice();
    }
  }

  function guardarCategorias(lista) {
    try {
      localStorage.setItem(CLAVE_CATEGORIAS, JSON.stringify(lista));
    } catch (error) {
      console.error("Error al guardar categorías en localStorage:", error);
      mostrarMensajeCrud("No se pudieron guardar los cambios en localStorage.", "error");
    }
  }

  function sincronizarSelectorFiltroCategorias(categorias) {
    if (!selCategoria) return;
    var valorActual = selCategoria.value || "todas";
    var modalidadesBase = ["Venta", "Donación", "Intercambio"];
    var opciones = [{ value: "todas", label: "Todas las categorías" }];

    modalidadesBase.forEach(function (mod) {
      opciones.push({ value: mod, label: mod });
    });

    categorias.forEach(function (cat) {
      var yaExiste = opciones.some(function (op) {
        return op.label.toLowerCase() === cat.nombre.toLowerCase();
      });
      if (!yaExiste) {
        opciones.push({ value: cat.modalidad, label: cat.nombre });
      }
    });

    selCategoria.innerHTML = "";
    opciones.forEach(function (op) {
      var opt = document.createElement("option");
      opt.value = op.value;
      opt.textContent = op.label;
      if (op.value === valorActual) {
        opt.selected = true;
      }
      selCategoria.appendChild(opt);
    });
  }

  function renderizarTarjetasCategorias(categorias) {
    if (!gridCategorias) return;
    gridCategorias.innerHTML = "";

    categorias.forEach(function (cat) {
      var tarjeta = document.createElement("div");
      tarjeta.className = "tarjeta-categoria-interactiva";
      tarjeta.setAttribute("data-cat-tarjeta", cat.modalidad);

      var total = librosCatalogo.filter(function (l) {
        return l.categoria === cat.modalidad;
      }).length;

      var idContador = mapaIdsContadores[cat.modalidad] || "";

      tarjeta.innerHTML =
        "<h3>" + cat.nombre + "</h3>" +
        "<p>" + cat.descripcion + "</p>" +
        '<span class="contador-libros-cat"' + (idContador ? ' id="' + idContador + '"' : "") + ">" +
        total + " " + (total === 1 ? "libro" : "libros") +
        "</span>";

      tarjeta.addEventListener("click", function () {
        var catElegida = tarjeta.getAttribute("data-cat-tarjeta");
        if (selCategoria) {
          selCategoria.value = selCategoria.value === catElegida ? "todas" : catElegida;
        }
        aplicarFiltros();
      });

      gridCategorias.appendChild(tarjeta);
    });
  }

  function renderizarTablaCategorias() {
    try {
      if (!cuerpoTablaCategorias) return;
      var categorias = obtenerCategorias();
      cuerpoTablaCategorias.innerHTML = "";

      if (categorias.length === 0) {
        cuerpoTablaCategorias.innerHTML =
          '<tr><td colspan="5" style="text-align: center; color: #64748b; padding: 1.25rem;">No hay categorías registradas.</td></tr>';
        return;
      }

      categorias.forEach(function (cat) {
        var maxEj = cat.maxEjemplares !== undefined ? cat.maxEjemplares : 5;
        var prio = cat.prioridad || "Media";
        var estadoTxt = cat.activa === false ? "Inactiva" : "Activa";

        var fila = document.createElement("tr");
        fila.innerHTML =
          "<td><strong>" + cat.nombre + "</strong></td>" +
          "<td>" + cat.descripcion + "</td>" +
          '<td><span class="etiqueta-libro">' + cat.modalidad + "</span></td>" +
          "<td>Máx: " + maxEj + " | Prioridad: " + prio + " | " + estadoTxt + "</td>" +
          '<td><div class="acciones-fila-crud">' +
          '<button type="button" class="boton-secundario btn-editar-categoria" data-id="' + cat.id + '">Editar</button>' +
          '<button type="button" class="boton-peligro btn-eliminar-categoria" data-id="' + cat.id + '">Eliminar</button>' +
          "</div></td>";
        cuerpoTablaCategorias.appendChild(fila);
      });

      cuerpoTablaCategorias.querySelectorAll(".btn-editar-categoria").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idEditar = btn.getAttribute("data-id");
          var lista = obtenerCategorias();
          var encontrada = lista.find(function (item) {
            return item.id === idEditar;
          });
          if (encontrada) {
            if (inputIdCategoria) inputIdCategoria.value = encontrada.id;
            if (inputNombreCategoria) inputNombreCategoria.value = encontrada.nombre;
            if (selectModalidadBase) selectModalidadBase.value = encontrada.modalidad;
            if (inputMaxEjemplares) {
              inputMaxEjemplares.value = encontrada.maxEjemplares !== undefined ? encontrada.maxEjemplares : 5;
            }
            establecerPrioridadSeleccionada(encontrada.prioridad || "Media");
            if (inputDescripcionCategoria) inputDescripcionCategoria.value = encontrada.descripcion;
            if (checkCategoriaActiva) checkCategoriaActiva.checked = encontrada.activa !== false;
            if (btnGuardarCategoria) btnGuardarCategoria.textContent = "Actualizar categoría";
            mostrarMensajeCrud('Editando "' + encontrada.nombre + '".', "exito");
          }
        });
      });

      cuerpoTablaCategorias.querySelectorAll(".btn-eliminar-categoria").forEach(function (btn) {
        btn.addEventListener("click", function () {
          try {
            var idEliminar = btn.getAttribute("data-id");
            var lista = obtenerCategorias();
            var encontrada = lista.find(function (item) {
              return item.id === idEliminar;
            });
            if (!encontrada) return;

            var confirmar = confirm(
              '¿Estás seguro de que deseas eliminar la categoría "' + encontrada.nombre + '"?'
            );
            if (!confirmar) return;

            var nuevaLista = lista.filter(function (item) {
              return item.id !== idEliminar;
            });
            guardarCategorias(nuevaLista);

            if (inputIdCategoria && inputIdCategoria.value === idEliminar) {
              limpiarFormularioCrud();
            }

            refrescarTodoCategorias();
            mostrarMensajeCrud('Categoría "' + encontrada.nombre + '" eliminada.', "exito");
          } catch (error) {
            console.error("Error al eliminar categoría:", error);
            mostrarMensajeCrud("No se pudo eliminar la categoría.", "error");
          }
        });
      });
    } catch (error) {
      console.error("Error al renderizar tabla de categorías:", error);
    }
  }

  function limpiarFormularioCrud() {
    if (formCategoria) formCategoria.reset();
    if (inputIdCategoria) inputIdCategoria.value = "";
    establecerPrioridadSeleccionada("Media");
    if (checkCategoriaActiva) checkCategoriaActiva.checked = true;
    if (btnGuardarCategoria) btnGuardarCategoria.textContent = "Guardar categoría";
    if (mensajeCrudCategoria) {
      mensajeCrudCategoria.textContent = "";
      mensajeCrudCategoria.className = "mensaje-feedback";
    }
  }

  function validarFormularioCrud(datos) {
    if (datos.nombre.length < 2) {
      return "El nombre de la categoría debe tener al menos 2 caracteres.";
    }
    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s-]+$/.test(datos.nombre)) {
      return "El nombre de la categoría solo puede contener letras, espacios y guiones.";
    }
    if (["Venta", "Donación", "Intercambio"].indexOf(datos.modalidad) === -1) {
      return "Selecciona una modalidad válida.";
    }
    if (datos.maxEjemplares === "" || isNaN(datos.maxEjemplaresNum) || !Number.isInteger(datos.maxEjemplaresNum)) {
      return "Ingresa un número entero válido para el límite de ejemplares.";
    }
    if (datos.maxEjemplaresNum < 1 || datos.maxEjemplaresNum > 20) {
      return "El límite de ejemplares debe estar entre 1 y 20.";
    }
    if (["Alta", "Media", "Baja"].indexOf(datos.prioridad) === -1) {
      return "Selecciona un nivel de prioridad válido.";
    }
    if (datos.descripcion.length < 5) {
      return "La descripción debe tener al menos 5 caracteres.";
    }
    return null;
  }

  function mostrarLibros(lista) {
    if (!contenedorLibros) return;
    contenedorLibros.innerHTML = "";

    if (lista.length === 0) {
      contenedorLibros.innerHTML = "<p>No se encontraron libros con los filtros seleccionados.</p>";
      return;
    }

    lista.forEach(function (libro) {
      var tarjeta = document.createElement("article");
      tarjeta.setAttribute("data-categoria", libro.categoria);
      tarjeta.setAttribute("data-area", libro.area);
      tarjeta.innerHTML =
        "<h3>" + libro.titulo + "</h3>" +
        "<p><strong>Autor:</strong> " + libro.autor + "</p>" +
        '<span class="etiqueta-libro">' + libro.categoria + "</span>" +
        '<span class="etiqueta-libro">' + libro.area + "</span>";
      contenedorLibros.appendChild(tarjeta);
    });
  }

  function marcarTarjetaActiva(categoriaActiva) {
    document.querySelectorAll(".tarjeta-categoria-interactiva").forEach(function (tarjeta) {
      var esActiva = tarjeta.getAttribute("data-cat-tarjeta") === categoriaActiva;
      tarjeta.classList.toggle("seleccionada", esActiva);
    });
  }

  function aplicarFiltros() {
    if (!selCategoria || !selArea || !inpBusqueda) return;

    var cat = selCategoria.value;
    var area = selArea.value;
    var texto = inpBusqueda.value.trim().toLowerCase();

    var filtrados = librosCatalogo.filter(function (libro) {
      var coincideCat = cat === "todas" || libro.categoria === cat;
      var coincideArea = area === "todas" || libro.area === area;
      var coincideTexto =
        texto === "" ||
        libro.titulo.toLowerCase().includes(texto) ||
        libro.autor.toLowerCase().includes(texto);

      return coincideCat && coincideArea && coincideTexto;
    });

    mostrarLibros(filtrados);
    marcarTarjetaActiva(cat);
  }

  function actualizarContadoresCategorias() {
    Object.keys(mapaIdsContadores).forEach(function (catNombre) {
      var total = librosCatalogo.filter(function (l) {
        return l.categoria === catNombre;
      }).length;
      var spanCont = document.getElementById(mapaIdsContadores[catNombre]);
      if (spanCont) {
        spanCont.textContent = total + " " + (total === 1 ? "libro" : "libros");
      }
    });
  }

  function cambiarVistaPestana(vista) {
    if (!contenidoPestana || !gridCategorias || !panelDocumentacion) return;
    contenidoPestana.innerHTML = infoPestanas[vista] || "";

    botonesPestana.forEach(function (b) {
      b.classList.toggle("activa", b.getAttribute("data-vista") === vista);
    });

    if (vista === "documentacion") {
      gridCategorias.style.display = "none";
      panelDocumentacion.style.display = "block";
    } else {
      gridCategorias.style.display = "grid";
      panelDocumentacion.style.display = "none";
      renderizarTarjetasCategorias(obtenerCategorias());
      actualizarContadoresCategorias();
      marcarTarjetaActiva(selCategoria ? selCategoria.value : "todas");
    }
  }

  function refrescarTodoCategorias() {
    var categorias = obtenerCategorias();
    sincronizarSelectorFiltroCategorias(categorias);
    renderizarTarjetasCategorias(categorias);
    renderizarTablaCategorias();
    actualizarContadoresCategorias();
    aplicarFiltros();
  }

  if (formCategoria) {
    formCategoria.addEventListener("submit", function (e) {
      e.preventDefault();
      try {
        var idEdicion = inputIdCategoria ? inputIdCategoria.value.trim() : "";
        var nombre = inputNombreCategoria ? inputNombreCategoria.value.trim() : "";
        var modalidad = selectModalidadBase ? selectModalidadBase.value : "Venta";
        var maxEjemplaresRaw = inputMaxEjemplares ? inputMaxEjemplares.value.trim() : "";
        var maxEjemplaresNum = Number(maxEjemplaresRaw);
        var prioridad = obtenerPrioridadSeleccionada();
        var descripcion = inputDescripcionCategoria ? inputDescripcionCategoria.value.trim() : "";
        var activa = checkCategoriaActiva ? Boolean(checkCategoriaActiva.checked) : true;

        var errorValidacion = validarFormularioCrud({
          nombre: nombre,
          modalidad: modalidad,
          maxEjemplares: maxEjemplaresRaw,
          maxEjemplaresNum: maxEjemplaresNum,
          prioridad: prioridad,
          descripcion: descripcion
        });

        if (errorValidacion) {
          mostrarMensajeCrud(errorValidacion, "error");
          return;
        }

        var categorias = obtenerCategorias();
        if (idEdicion) {
          categorias = categorias.map(function (item) {
            if (item.id === idEdicion) {
              return {
                id: item.id,
                nombre: nombre,
                modalidad: modalidad,
                maxEjemplares: maxEjemplaresNum,
                prioridad: prioridad,
                activa: activa,
                descripcion: descripcion
              };
            }
            return item;
          });
          guardarCategorias(categorias);
          limpiarFormularioCrud();
          refrescarTodoCategorias();
          mostrarMensajeCrud("Categoría actualizada correctamente.", "exito");
        } else {
          var nuevaCat = {
            id: "cat-" + Date.now(),
            nombre: nombre,
            modalidad: modalidad,
            maxEjemplares: maxEjemplaresNum,
            prioridad: prioridad,
            activa: activa,
            descripcion: descripcion
          };
          categorias.push(nuevaCat);
          guardarCategorias(categorias);
          limpiarFormularioCrud();
          refrescarTodoCategorias();
          mostrarMensajeCrud("Nueva categoría creada correctamente.", "exito");
        }
      } catch (error) {
        console.error("Error al guardar categoría:", error);
        mostrarMensajeCrud("Ocurrió un error al guardar la categoría.", "error");
      }
    });
  }

  if (btnCancelarEdicion) {
    btnCancelarEdicion.addEventListener("click", limpiarFormularioCrud);
  }

  if (selCategoria) selCategoria.addEventListener("change", aplicarFiltros);
  if (selArea) selArea.addEventListener("change", aplicarFiltros);
  if (inpBusqueda) inpBusqueda.addEventListener("input", aplicarFiltros);

  if (btnReset) {
    btnReset.addEventListener("click", function () {
      if (selCategoria) selCategoria.value = "todas";
      if (selArea) selArea.value = "todas";
      if (inpBusqueda) inpBusqueda.value = "";
      aplicarFiltros();
      cambiarVistaPestana("categorias");
    });
  }

  botonesPestana.forEach(function (boton) {
    boton.addEventListener("click", function () {
      cambiarVistaPestana(boton.getAttribute("data-vista"));
    });
  });

  refrescarTodoCategorias();
  cambiarVistaPestana("categorias");
  mostrarLibros(librosCatalogo);
});
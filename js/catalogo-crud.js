/* =========================================================
   Módulo CRUD de Libros - Librería Comunitaria
   Archivo: js/catalogo-crud.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const formLibro = document.getElementById("form-libro");
  const inputId = document.getElementById("libro-id");
  const inputTitulo = document.getElementById("titulo-libro");
  const inputAutor = document.getElementById("autor-libro");
  const selectCategoria = document.getElementById("categoria-libro");
  const inputPropietario = document.getElementById("propietario-libro");
  const inputCorreo = document.getElementById("correo-propietario");
  const radiosModalidad = document.querySelectorAll('input[name="modalidad"]');
  const selectEstado = document.getElementById("estado-libro");
  const inputFecha = document.getElementById("fecha-ingreso");
  const inputPrecio = document.getElementById("precio-libro");
  const checkDisponible = document.getElementById("disponible-libro");
  const btnGuardar = document.getElementById("btn-guardar-libro");
  const btnCancelar = document.getElementById("btn-cancelar-edicion");
  const divErrores = document.getElementById("errores-formulario");
  const cuerpoTabla = document.getElementById("cuerpo-tabla-libros");

  function guardarLibrosStorage(lista) {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(lista));
  }

  function obtenerModalidadSeleccionada() {
    const seleccionado = document.querySelector('input[name="modalidad"]:checked');
    return seleccionado ? seleccionado.value : "";
  }

  // Ajustar precio a 0 automáticamente si es donación o intercambio
  radiosModalidad.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.value === "donacion" || radio.value === "intercambio") {
        inputPrecio.value = "0";
      }
    });
  });

  function validarFormulario() {
    const errores = [];
    const titulo = inputTitulo.value.trim();
    const autor = inputAutor.value.trim();
    const categoria = selectCategoria.value;
    const propietario = inputPropietario.value.trim();
    const correo = inputCorreo.value.trim();
    const modalidad = obtenerModalidadSeleccionada();
    const estado = selectEstado.value;
    const fecha = inputFecha.value;
    const precioTexto = inputPrecio.value.trim();
    const precio = Number(precioTexto);

    if (titulo.length < 2) {
      errores.push("El título debe tener al menos 2 caracteres.");
    }

    if (autor.length < 3) {
      errores.push("El nombre del autor debe tener al menos 3 caracteres.");
    }
    if (!categoria) {
       errores.push("Selecciona una categoría para el libro.");
      }

    if (propietario.length < 3) {
      errores.push("El nombre del propietario debe tener al menos 3 caracteres.");
    }
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!expresionCorreo.test(correo)) {
      errores.push("Ingresa un correo electrónico válido.");
    }

    if (!modalidad) {
      errores.push("Selecciona una modalidad (Venta, Intercambio o Donación).");
    }

    if (!estado) {
      errores.push("Selecciona el estado del ejemplar.");
    }

    if (!fecha) {
      errores.push("Ingresa la fecha de registro.");
    } else {
      const fechaSeleccionada = new Date(fecha + "T00:00:00");
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);

      if (Number.isNaN(fechaSeleccionada.getTime())) {
        errores.push("La fecha ingresada no es válida.");
      } else if (fechaSeleccionada > hoy) {
        errores.push("La fecha de registro no puede ser futura.");
      }
    }


    if (precioTexto === "" || !Number.isFinite(precio) || precio < 0) {
        errores.push("El precio debe ser un número válido mayor o igual a 0.");
    } else if (!/^\d+(\.\d{1,2})?$/.test(precioTexto)) {
       errores.push("El precio debe tener máximo dos decimales.");
    } else if (modalidad === "venta" && precio <= 0) {
      errores.push("Para la modalidad Venta, el precio debe ser mayor a 0.");
    } else if ((modalidad === "donacion" || modalidad === "intercambio") && precio !== 0) {
      errores.push("Para Donación o Intercambio, el precio debe ser 0.");
    }

    return errores;
  }

  function mostrarErrores(errores) {
    divErrores.innerHTML = "";
    if (errores.length === 0) return;

    const lista = document.createElement("ul");
    errores.forEach((err) => {
      const item = document.createElement("li");
      item.textContent = err;
      lista.appendChild(item);
    });
    divErrores.appendChild(lista);
  }

  function limpiarFormulario() {
    formLibro.reset();
    inputId.value = "";
    divErrores.innerHTML = "";
    btnGuardar.textContent = "Guardar libro";
  }

  function cargarLibroParaEditar(id) {
    const libros = obtenerLibros();
    const libro = libros.find((item) => item.id === id);
    if (!libro) return;

    inputId.value = libro.id;
    inputTitulo.value = libro.titulo;
    inputAutor.value = libro.autor;
    selectCategoria.value = libro.categoria || "";
    inputPropietario.value = libro.propietario || "";
    inputCorreo.value = libro.correo || "";

    radiosModalidad.forEach((radio) => {
      radio.checked = radio.value === libro.modalidad;
    });

    selectEstado.value = libro.estado;
    inputFecha.value = libro.fecha;
    inputPrecio.value = libro.precio;
    checkDisponible.checked = Boolean(libro.disponible);

    divErrores.innerHTML = "";
    btnGuardar.textContent = "Actualizar libro";
    formLibro.scrollIntoView({ behavior: "smooth" });
  }

  function eliminarLibro(id) {
    const confirmar = window.confirm("¿Seguro que deseas eliminar este libro del catálogo?");
    if (!confirmar) return;

    const librosActualizados = obtenerLibros().filter((libro) => libro.id !== id);
    guardarLibrosStorage(librosActualizados);

    if (Number(inputId.value) === id) {
      limpiarFormulario();
    }

    renderizarTablaLibros();
    renderizarTarjetasCatalogo();
  }

  function renderizarTablaLibros() {
    if (!cuerpoTabla) return;

    const libros = obtenerLibros();
    cuerpoTabla.innerHTML = "";

    if (libros.length === 0) {
      const filaVacia = document.createElement("tr");
      const celda = document.createElement("td");
      celda.colSpan = 11;
      celda.textContent = "No hay libros registrados en el catálogo.";
      filaVacia.appendChild(celda);
      cuerpoTabla.appendChild(filaVacia);
      return;
    }

    libros.forEach((libro) => {
      const fila = document.createElement("tr");

      const datos = [
        libro.titulo,
        libro.autor,
        libro.categoria || "Sin categoría",
        libro.propietario || "No registrado",
        libro.correo || "No registrado",
        formatearModalidad(libro.modalidad),
        formatearEstado(libro.estado),
        libro.fecha,
        `$${Number(libro.precio).toFixed(2)}`,
        libro.disponible ? "Sí" : "No"
      ];

      datos.forEach((valor) => {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
      });

      const celdaAcciones = document.createElement("td");
      celdaAcciones.className = "acciones-formulario";
      celdaAcciones.style.marginTop = "0";

      const btnEditar = document.createElement("button");
      btnEditar.type = "button";
      btnEditar.className = "btn-secundario";
      btnEditar.textContent = "Editar";
      btnEditar.addEventListener("click", () => cargarLibroParaEditar(libro.id));

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn-secundario";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => eliminarLibro(libro.id));

      celdaAcciones.appendChild(btnEditar);
      celdaAcciones.appendChild(btnEliminar);
      fila.appendChild(celdaAcciones);

      cuerpoTabla.appendChild(fila);
    });
  }

  formLibro.addEventListener("submit", (event) => {
    event.preventDefault();

    const errores = validarFormulario();
    if (errores.length > 0) {
      mostrarErrores(errores);
      return;
    }

    const libros = obtenerLibros();
    const idEdicion = inputId.value ? Number(inputId.value) : null;

    const datosLibro = {
      id: idEdicion || Date.now(),
      titulo: inputTitulo.value.trim(),
      autor: inputAutor.value.trim(),
      categoria: selectCategoria.value,
      propietario: inputPropietario.value.trim(),
      correo: inputCorreo.value.trim(),
      modalidad: obtenerModalidadSeleccionada(),
      estado: selectEstado.value,
      fecha: inputFecha.value,
      precio: Number(inputPrecio.value),
      disponible: checkDisponible.checked
    };

    if (idEdicion) {
      const indice = libros.findIndex((item) => item.id === idEdicion);
      if (indice !== -1) {
        libros[indice] = datosLibro;
      }
    } else {
      libros.push(datosLibro);
    }

    guardarLibrosStorage(libros);
    limpiarFormulario();
    renderizarTablaLibros();
    renderizarTarjetasCatalogo();
  });

  btnCancelar.addEventListener("click", () => {
    limpiarFormulario();
  });

  renderizarTablaLibros();
});
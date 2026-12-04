(() => {
  const CLAVE_SOLICITUDES = "librovecino_solicitudes_v1";
  const CLAVE_SESION = "librovecino_usuario_activo_v1";

  // --- Acordeón (solo uno abierto a la vez) ---
  const botonesAcordeon = Array.from(document.querySelectorAll(".acordeon-boton"));

  botonesAcordeon.forEach((boton) => {
    boton.addEventListener("click", () => {
      const panel = document.getElementById(boton.getAttribute("aria-controls"));
      const estabaAbierto = boton.getAttribute("aria-expanded") === "true";

      botonesAcordeon.forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        b.querySelector(".acordeon-icono").textContent = "+";
        document.getElementById(b.getAttribute("aria-controls")).classList.remove("abierto");
      });

      if (!estabaAbierto) {
        boton.setAttribute("aria-expanded", "true");
        boton.querySelector(".acordeon-icono").textContent = "−";
        panel.classList.add("abierto");
      }
    });
  });

  // --- Elementos del formulario ---
  const form = document.getElementById("form-solicitud");
  const campos = {
    nombre: document.getElementById("sol-nombre"),
    correo: document.getElementById("sol-correo"),
    libro: document.getElementById("sol-libro"),
    tipo: document.getElementById("sol-tipo"),
    ofrecido: document.getElementById("sol-ofrecido"),
    sector: document.getElementById("sol-sector"),
    mensaje: document.getElementById("sol-mensaje"),
    normas: document.getElementById("sol-normas")
  };
  const grupoOfrecido = document.getElementById("grupo-ofrecido");
  const contador = document.getElementById("contador-mensaje");
  const mensajeForm = document.getElementById("mensaje-solicitud");
  const btnLimpiar = document.getElementById("btn-limpiar-solicitud");
  const listaSolicitudes = document.getElementById("lista-solicitudes");

  // --- Utilidades ---
  function mostrarError(nombre, texto) {
    const span = document.getElementById(`error-sol-${nombre}`);
    if (span) span.textContent = texto;
    if (campos[nombre] && campos[nombre].type !== "checkbox") {
      campos[nombre].classList.toggle("invalido", texto !== "");
    }
  }

  function mostrarMensaje(texto, tipo) {
    mensajeForm.textContent = texto;
    mensajeForm.className = `mensaje-feedback ${tipo}`;
  }

  function limpiarErrores() {
    Object.keys(campos).forEach((n) => mostrarError(n, ""));
  }

  // --- Validaciones ---
  function validar() {
    limpiarErrores();
    let valido = true;

    const nombre = campos.nombre.value.trim();
    const correo = campos.correo.value.trim();
    const libro = campos.libro.value.trim();
    const tipo = campos.tipo.value;
    const ofrecido = campos.ofrecido.value.trim();
    const sector = campos.sector.value.trim();
    const mensaje = campos.mensaje.value.trim();

    if (nombre.length < 3) {
      mostrarError("nombre", "Ingresa tu nombre (mínimo 3 caracteres).");
      valido = false;
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(nombre)) {
      mostrarError("nombre", "El nombre solo puede tener letras.");
      valido = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      mostrarError("correo", "Ingresa un correo válido.");
      valido = false;
    }

    if (libro.length < 2) {
      mostrarError("libro", "Escribe el título del libro.");
      valido = false;
    }

    if (tipo === "") {
      mostrarError("tipo", "Selecciona el tipo de solicitud.");
      valido = false;
    }

    if (tipo === "Intercambio" && ofrecido.length < 2) {
      mostrarError("ofrecido", "Indica qué libro ofreces a cambio.");
      valido = false;
    }

    if (sector.length < 2) {
      mostrarError("sector", "Indica tu sector o barrio.");
      valido = false;
    }

    if (mensaje.length < 10) {
      mostrarError("mensaje", "El mensaje debe tener al menos 10 caracteres.");
      valido = false;
    }

    if (!campos.normas.checked) {
      mostrarError("normas", "Debes aceptar las normas para continuar.");
      valido = false;
    }

    return valido;
  }

  // --- Almacenamiento ---
  function obtenerSolicitudes() {
    try {
      const raw = localStorage.getItem(CLAVE_SOLICITUDES);
      const lista = raw ? JSON.parse(raw) : [];
      return Array.isArray(lista) ? lista : [];
    } catch {
      return [];
    }
  }

  function guardarSolicitudes(lista) {
    localStorage.setItem(CLAVE_SOLICITUDES, JSON.stringify(lista));
  }

  // --- Mostrar solicitudes ---
  function renderizarSolicitudes() {
    const solicitudes = obtenerSolicitudes();
    listaSolicitudes.innerHTML = "";

    if (solicitudes.length === 0) {
      const vacio = document.createElement("p");
      vacio.className = "vacio";
      vacio.textContent = "Todavía no has enviado ninguna solicitud.";
      listaSolicitudes.appendChild(vacio);
      return;
    }

    solicitudes.forEach((sol) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "solicitud-item" + (sol.estado === "Completada" ? " completada" : "");

      const titulo = document.createElement("h3");
      titulo.textContent = sol.libro;

      const estado = document.createElement("span");
      estado.className = "solicitud-estado";
      estado.textContent = sol.estado;

      const pTipo = document.createElement("p");
      pTipo.textContent = `Tipo: ${sol.tipo}` + (sol.ofrecido ? ` (ofreces: ${sol.ofrecido})` : "");

      const pSolicitante = document.createElement("p");
      pSolicitante.textContent = `Solicitante: ${sol.nombre} - ${sol.sector}`;

      const pMensaje = document.createElement("p");
      pMensaje.textContent = `"${sol.mensaje}"`;

      const fila = document.createElement("div");
      fila.className = "fila-botones";

      const btnEstado = document.createElement("button");
      btnEstado.type = "button";
      btnEstado.className = "boton-secundario";
      btnEstado.textContent = sol.estado === "Pendiente" ? "Marcar completada" : "Volver a pendiente";
      btnEstado.addEventListener("click", () => cambiarEstado(sol.id));

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "boton-peligro";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => eliminarSolicitud(sol.id));

      fila.append(btnEstado, btnEliminar);
      tarjeta.append(titulo, estado, pTipo, pSolicitante, pMensaje, fila);
      listaSolicitudes.appendChild(tarjeta);
    });
  }

  function cambiarEstado(id) {
    const lista = obtenerSolicitudes().map((s) =>
      s.id === id ? { ...s, estado: s.estado === "Pendiente" ? "Completada" : "Pendiente" } : s
    );
    guardarSolicitudes(lista);
    renderizarSolicitudes();
  }

  function eliminarSolicitud(id) {
    if (!window.confirm("¿Seguro que quieres eliminar esta solicitud?")) return;
    guardarSolicitudes(obtenerSolicitudes().filter((s) => s.id !== id));
    renderizarSolicitudes();
  }

  // --- Eventos ---
  campos.tipo.addEventListener("change", () => {
    const esIntercambio = campos.tipo.value === "Intercambio";
    grupoOfrecido.style.display = esIntercambio ? "flex" : "none";
    if (!esIntercambio) {
      campos.ofrecido.value = "";
      mostrarError("ofrecido", "");
    }
  });

  campos.mensaje.addEventListener("input", () => {
    contador.textContent = `${campos.mensaje.value.length} / 200`;
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validar()) {
      mostrarMensaje("Revisa los campos marcados en rojo.", "error");
      return;
    }

    const solicitud = {
      id: `sol-${Date.now()}`,
      nombre: campos.nombre.value.trim(),
      correo: campos.correo.value.trim(),
      libro: campos.libro.value.trim(),
      tipo: campos.tipo.value,
      ofrecido: campos.tipo.value === "Intercambio" ? campos.ofrecido.value.trim() : "",
      sector: campos.sector.value.trim(),
      mensaje: campos.mensaje.value.trim(),
      estado: "Pendiente"
    };

    const lista = obtenerSolicitudes();
    lista.push(solicitud);
    guardarSolicitudes(lista);

    form.reset();
    grupoOfrecido.style.display = "none";
    contador.textContent = "0 / 200";
    renderizarSolicitudes();
    mostrarMensaje("Solicitud enviada correctamente.", "exito");
  });

  btnLimpiar.addEventListener("click", () => {
    form.reset();
    grupoOfrecido.style.display = "none";
    contador.textContent = "0 / 200";
    limpiarErrores();
    mensajeForm.textContent = "";
    mensajeForm.className = "mensaje-feedback";
  });

  // --- Autocompletar con el usuario activo (si existe) ---
  try {
    const activo = JSON.parse(localStorage.getItem(CLAVE_SESION));
    if (activo) {
      campos.nombre.value = activo.nombre || "";
      campos.correo.value = activo.correo || "";
      campos.sector.value = activo.zona || "";
    }
  } catch {
    // si falla, el formulario queda vacío
  }

  renderizarSolicitudes();
})();

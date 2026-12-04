(() => {
  const CLAVE_USUARIOS = "librovecino_usuarios_v1";
  const CLAVE_SESION = "librovecino_usuario_activo_v1";

  const usuariosIniciales = [
    {
      id: "usr-1",
      nombre: "Valeria Andrade",
      correo: "valeria.andrade@ejemplo.com",
      zona: "Centro",
      preferencia: "Intercambio y Donación"
    },
    {
      id: "usr-2",
      nombre: "Diego Zambrano",
      correo: "diego.zambrano@ejemplo.com",
      zona: "Kennedy Norte",
      preferencia: "Donación de Libros"
    }
  ];

  // --- Navegación responsiva ---
  const botonMenuMovil = document.getElementById("boton-menu-movil");
  const menuNavegacion = document.getElementById("menu-navegacion");

  if (botonMenuMovil && menuNavegacion) {
    botonMenuMovil.addEventListener("click", () => {
      const estaAbierto = menuNavegacion.classList.toggle("abierto");
      botonMenuMovil.setAttribute("aria-expanded", String(estaAbierto));
    });
  }

  // --- Carrusel de imágenes / destacados ---
  const carruselContenedor = document.getElementById("carrusel-principal");
  const diapositivas = Array.from(document.querySelectorAll(".carrusel-diapositiva"));
  const indicadores = Array.from(document.querySelectorAll(".indicador-punto"));
  const btnAnterior = document.getElementById("btn-slide-anterior");
  const btnSiguiente = document.getElementById("btn-slide-siguiente");

  const INTERVALO_AUTOPLAY_MS = 3000;
  let indiceActual = 0;
  let temporizadorAutoplay = null;

  function mostrarDiapositiva(nuevoIndice) {
    if (diapositivas.length === 0) return;
    indiceActual = (nuevoIndice + diapositivas.length) % diapositivas.length;

    diapositivas.forEach((slide, idx) => {
      slide.classList.toggle("activa", idx === indiceActual);
    });

    indicadores.forEach((punto, idx) => {
      punto.classList.toggle("activo", idx === indiceActual);
    });
  }

  function detenerAutoplay() {
    if (temporizadorAutoplay !== null) {
      clearInterval(temporizadorAutoplay);
      temporizadorAutoplay = null;
    }
  }

  function iniciarAutoplay() {
    detenerAutoplay();
    if (diapositivas.length <= 1) return;
    temporizadorAutoplay = setInterval(() => {
      mostrarDiapositiva(indiceActual + 1);
    }, INTERVALO_AUTOPLAY_MS);
  }

  if (btnAnterior) {
    btnAnterior.addEventListener("click", () => {
      mostrarDiapositiva(indiceActual - 1);
      iniciarAutoplay();
    });
  }

  if (btnSiguiente) {
    btnSiguiente.addEventListener("click", () => {
      mostrarDiapositiva(indiceActual + 1);
      iniciarAutoplay();
    });
  }

  indicadores.forEach((punto) => {
    punto.addEventListener("click", () => {
      const indice = Number(punto.dataset.indice);
      if (!Number.isNaN(indice)) {
        mostrarDiapositiva(indice);
        iniciarAutoplay();
      }
    });
  });

  if (carruselContenedor) {
    carruselContenedor.addEventListener("mouseenter", detenerAutoplay);
    carruselContenedor.addEventListener("mouseleave", iniciarAutoplay);
  }

  // Inicialización del carrusel
  mostrarDiapositiva(0);
  iniciarAutoplay();

  // --- Gestión de usuarios ---
  function obtenerUsuarios() {
    try {
      const raw = localStorage.getItem(CLAVE_USUARIOS);
      if (!raw) {
        localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuariosIniciales));
        return [...usuariosIniciales];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...usuariosIniciales];
    } catch {
      return [...usuariosIniciales];
    }
  }

  function guardarUsuarios(lista) {
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
  }

  function obtenerUsuarioActivo() {
    try {
      const raw = localStorage.getItem(CLAVE_SESION);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function establecerUsuarioActivo(usuario) {
    if (usuario) {
      localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
    } else {
      localStorage.removeItem(CLAVE_SESION);
    }
    renderizarEstadoUsuario();
  }

  const selectUsuarios = document.getElementById("select-usuario-existente");
  const formUsuario = document.getElementById("form-gestion-usuario");
  const inputNombre = document.getElementById("input-nombre-usuario");
  const inputCorreo = document.getElementById("input-correo-usuario");
  const inputZona = document.getElementById("input-zona-usuario");
  const selectPreferencia = document.getElementById("select-preferencia-usuario");
  const mensajeUsuario = document.getElementById("mensaje-usuario");

  const etiquetaHeader = document.getElementById("etiqueta-usuario-actual");
  const tarjetaPerfil = document.getElementById("tarjeta-perfil-activo");
  const perfilNombre = document.getElementById("perfil-nombre");
  const perfilCorreo = document.getElementById("perfil-correo");
  const perfilZona = document.getElementById("perfil-zona");
  const perfilRol = document.getElementById("perfil-rol");
  const btnCambiarRol = document.getElementById("btn-cambiar-rol");
  const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
  const btnLimpiarForm = document.getElementById("btn-limpiar-form-usuario");

  function mostrarMensaje(texto, tipo = "exito") {
    if (!mensajeUsuario) return;
    mensajeUsuario.textContent = texto;
    mensajeUsuario.className = `mensaje-feedback ${tipo}`;
  }

  function poblarSelectorUsuarios(usuarios, activoId = "") {
    if (!selectUsuarios) return;
    selectUsuarios.innerHTML = '<option value="">-- Seleccionar usuario existente --</option>';

    usuarios.forEach((usr) => {
      const opcion = document.createElement("option");
      opcion.value = usr.id;
      opcion.textContent = `${usr.nombre} (${usr.zona})`;
      if (usr.id === activoId) {
        opcion.selected = true;
      }
      selectUsuarios.appendChild(opcion);
    });
  }

  function renderizarEstadoUsuario() {
    const usuarios = obtenerUsuarios();
    const activo = obtenerUsuarioActivo();

    poblarSelectorUsuarios(usuarios, activo ? activo.id : "");

    if (etiquetaHeader) {
      etiquetaHeader.textContent = activo ? `Hola, ${activo.nombre}` : "Invitado";
    }

    if (tarjetaPerfil) {
      if (activo) {
        tarjetaPerfil.style.display = "block";
        if (perfilNombre) perfilNombre.textContent = `Nombre: ${activo.nombre}`;
        if (perfilCorreo) perfilCorreo.textContent = `Correo: ${activo.correo}`;
        if (perfilZona) perfilZona.textContent = `Sector: ${activo.zona}`;
        if (perfilRol) perfilRol.textContent = `Modalidad: ${activo.preferencia}`;
      } else {
        tarjetaPerfil.style.display = "none";
      }
    }
  }

  if (selectUsuarios) {
    selectUsuarios.addEventListener("change", () => {
      const usuarios = obtenerUsuarios();
      const seleccionado = usuarios.find((u) => u.id === selectUsuarios.value);
      if (seleccionado) {
        establecerUsuarioActivo(seleccionado);
        if (inputNombre) inputNombre.value = seleccionado.nombre;
        if (inputCorreo) inputCorreo.value = seleccionado.correo;
        if (inputZona) inputZona.value = seleccionado.zona;
        if (selectPreferencia) selectPreferencia.value = seleccionado.preferencia;
        mostrarMensaje(`Sesión iniciada como ${seleccionado.nombre}.`, "exito");
      }
    });
  }

  if (formUsuario) {
    formUsuario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nombre = inputNombre ? inputNombre.value.trim() : "";
      const correo = inputCorreo ? inputCorreo.value.trim() : "";
      const zona = inputZona ? inputZona.value.trim() : "";
      const preferencia = selectPreferencia ? selectPreferencia.value : "Intercambio y Donación";

      if (nombre.length < 3) {
        mostrarMensaje("Ingresa un nombre válido (al menos 3 caracteres).", "error");
        return;
      }

      const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
      if (!correoValido) {
        mostrarMensaje("Ingresa un correo electrónico válido.", "error");
        return;
      }

      if (zona.length < 2) {
        mostrarMensaje("Indica tu sector o barrio.", "error");
        return;
      }

      const usuarios = obtenerUsuarios();
      const indiceExistente = usuarios.findIndex(
        (u) => u.correo.toLowerCase() === correo.toLowerCase()
      );

      let usuarioGuardado;
      if (indiceExistente >= 0) {
        usuarioGuardado = {
          ...usuarios[indiceExistente],
          nombre,
          correo,
          zona,
          preferencia
        };
        usuarios[indiceExistente] = usuarioGuardado;
      } else {
        usuarioGuardado = {
          id: `usr-${Date.now()}`,
          nombre,
          correo,
          zona,
          preferencia
        };
        usuarios.push(usuarioGuardado);
      }

      guardarUsuarios(usuarios);
      establecerUsuarioActivo(usuarioGuardado);
      mostrarMensaje("Perfil guardado y activado correctamente.", "exito");
    });
  }

  if (btnCambiarRol) {
    btnCambiarRol.addEventListener("click", () => {
      const activo = obtenerUsuarioActivo();
      if (!activo) return;

      const opciones = ["Intercambio y Donación", "Donación de Libros", "Venta Económica"];
      const actualIdx = opciones.indexOf(activo.preferencia);
      const siguientePref = opciones[(actualIdx + 1) % opciones.length];

      const actualizado = { ...activo, preferencia: siguientePref };
      const usuarios = obtenerUsuarios().map((u) =>
        u.id === actualizado.id ? actualizado : u
      );

      guardarUsuarios(usuarios);
      establecerUsuarioActivo(actualizado);
      if (selectPreferencia) selectPreferencia.value = siguientePref;
      mostrarMensaje(`Modalidad actualizada a: ${siguientePref}.`, "exito");
    });
  }

  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", () => {
      establecerUsuarioActivo(null);
      if (formUsuario) formUsuario.reset();
      mostrarMensaje("Sesión cerrada.", "exito");
    });
  }

  if (btnLimpiarForm) {
    btnLimpiarForm.addEventListener("click", () => {
      if (formUsuario) formUsuario.reset();
      if (mensajeUsuario) {
        mensajeUsuario.textContent = "";
        mensajeUsuario.className = "mensaje-feedback";
      }
    });
  }

  // Inicialización
  mostrarDiapositiva(0);
  renderizarEstadoUsuario();
})();
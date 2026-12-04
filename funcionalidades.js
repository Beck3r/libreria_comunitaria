<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", function () {
  // Claves de LocalStorage y datos iniciales
  var CLAVE_USUARIOS = "librovecino_usuarios_v1";
  var CLAVE_SESION = "librovecino_usuario_activo_v1";

  var usuariosIniciales = [
=======
(() => {
  const CLAVE_USUARIOS = "librovecino_usuarios_v1";
  const CLAVE_SESION = "librovecino_usuario_activo_v1";

  const usuariosIniciales = [
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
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

<<<<<<< HEAD
  // 1. Menú Móvil

  var botonMenuMovil = document.getElementById("boton-menu-movil");
  var menuNavegacion = document.getElementById("menu-navegacion");

  if (botonMenuMovil && menuNavegacion) {
    botonMenuMovil.addEventListener("click", function () {
      menuNavegacion.classList.toggle("abierto");
      var estaAbierto = menuNavegacion.classList.contains("abierto");
      botonMenuMovil.setAttribute("aria-expanded", estaAbierto);
    });
  }

  // 2. Carrusel de Imágenes

  var carruselContenedor = document.getElementById("carrusel-principal");
  var diapositivas = document.querySelectorAll(".carrusel-diapositiva");
  var indicadores = document.querySelectorAll(".indicador-punto");
  var btnAnterior = document.getElementById("btn-slide-anterior");
  var btnSiguiente = document.getElementById("btn-slide-siguiente");

  var indiceActual = 0;
  var temporizador = null;

  function mostrarDiapositiva(indice) {
    if (diapositivas.length === 0) return;

    if (indice >= diapositivas.length) {
      indiceActual = 0;
    } else if (indice < 0) {
      indiceActual = diapositivas.length - 1;
    } else {
      indiceActual = indice;
    }

    for (var i = 0; i < diapositivas.length; i++) {
      diapositivas[i].classList.remove("activa");
    }
    for (var j = 0; j < indicadores.length; j++) {
      indicadores[j].classList.remove("activo");
    }

    diapositivas[indiceActual].classList.add("activa");
    if (indicadores[indiceActual]) {
      indicadores[indiceActual].classList.add("activo");
    }
  }

  function siguienteDiapositiva() {
    mostrarDiapositiva(indiceActual + 1);
  }

  function anteriorDiapositiva() {
    mostrarDiapositiva(indiceActual - 1);
=======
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
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
  }

  function iniciarAutoplay() {
    detenerAutoplay();
<<<<<<< HEAD
    temporizador = setInterval(siguienteDiapositiva, 3000);
  }

  function detenerAutoplay() {
    if (temporizador) {
      clearInterval(temporizador);
      temporizador = null;
    }
  }

  if (btnSiguiente) {
    btnSiguiente.addEventListener("click", function () {
      siguienteDiapositiva();
      iniciarAutoplay();
    });
  }

  if (btnAnterior) {
    btnAnterior.addEventListener("click", function () {
      anteriorDiapositiva();
=======
    if (diapositivas.length <= 1) return;
    temporizadorAutoplay = setInterval(() => {
      mostrarDiapositiva(indiceActual + 1);
    }, INTERVALO_AUTOPLAY_MS);
  }

  if (btnAnterior) {
    btnAnterior.addEventListener("click", () => {
      mostrarDiapositiva(indiceActual - 1);
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
      iniciarAutoplay();
    });
  }

<<<<<<< HEAD
  indicadores.forEach(function (punto, i) {
    punto.addEventListener("click", function () {
      mostrarDiapositiva(i);
      iniciarAutoplay();
    });
=======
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
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
  });

  if (carruselContenedor) {
    carruselContenedor.addEventListener("mouseenter", detenerAutoplay);
    carruselContenedor.addEventListener("mouseleave", iniciarAutoplay);
  }

<<<<<<< HEAD
  // 3. Funciones de Datos (LocalStorage)

  function obtenerUsuarios() {
    try {
      var datos = localStorage.getItem(CLAVE_USUARIOS);
      if (!datos) {
        localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuariosIniciales));
        return usuariosIniciales.slice();
      }
      var lista = JSON.parse(datos);
      if (Array.isArray(lista)) {
        return lista;
      }
      return usuariosIniciales.slice();
    } catch (error) {
      console.error("Error al leer usuarios desde localStorage:", error);
      return usuariosIniciales.slice();
=======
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
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
    }
  }

  function guardarUsuarios(lista) {
<<<<<<< HEAD
    try {
      localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
    } catch (error) {
      console.error("Error al guardar usuarios en localStorage:", error);
      mostrarMensaje("No se pudieron guardar los cambios en el almacenamiento local.", "error");
    }
=======
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
  }

  function obtenerUsuarioActivo() {
    try {
<<<<<<< HEAD
      var datos = localStorage.getItem(CLAVE_SESION);
      if (datos) {
        return JSON.parse(datos);
      }
      return null;
    } catch (error) {
      console.error("Error al leer la sesión activa:", error);
=======
      const raw = localStorage.getItem(CLAVE_SESION);
      return raw ? JSON.parse(raw) : null;
    } catch {
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
      return null;
    }
  }

  function establecerUsuarioActivo(usuario) {
<<<<<<< HEAD
    try {
      if (usuario) {
        localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
      } else {
        localStorage.removeItem(CLAVE_SESION);
      }
    } catch (error) {
      console.error("Error al actualizar la sesión activa:", error);
    }
    actualizarEstadoPerfil();
  }
 
  // 4. Elementos DOM de Usuarios y Tabla

  var selectUsuarios = document.getElementById("select-usuario-existente");
  var formUsuario = document.getElementById("form-gestion-usuario");
  var inputNombre = document.getElementById("input-nombre-usuario");
  var inputCorreo = document.getElementById("input-correo-usuario");
  var inputZona = document.getElementById("input-zona-usuario");
  var selectPreferencia = document.getElementById("select-preferencia-usuario");
  var mensajeUsuario = document.getElementById("mensaje-usuario");

  var etiquetaHeader = document.getElementById("etiqueta-usuario-actual");
  var tarjetaPerfil = document.getElementById("tarjeta-perfil-activo");
  var perfilNombre = document.getElementById("perfil-nombre");
  var perfilCorreo = document.getElementById("perfil-correo");
  var perfilZona = document.getElementById("perfil-zona");
  var perfilRol = document.getElementById("perfil-rol");
  var btnCambiarRol = document.getElementById("btn-cambiar-rol");
  var btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
  var btnLimpiarForm = document.getElementById("btn-limpiar-form-usuario");
  var cuerpoTablaUsuarios = document.getElementById("cuerpo-tabla-usuarios");

  function mostrarMensaje(texto, tipo) {
    if (!mensajeUsuario) return;
    mensajeUsuario.textContent = texto;
    mensajeUsuario.className = "mensaje-feedback " + (tipo || "exito");
  }

  // 5. Renderizado de Interfaz y Tabla

  function actualizarTabla() {
    try {
      if (!cuerpoTablaUsuarios) return;
      var usuarios = obtenerUsuarios();
      cuerpoTablaUsuarios.innerHTML = "";

      if (usuarios.length === 0) {
        cuerpoTablaUsuarios.innerHTML =
          '<tr><td colspan="5" style="text-align: center; color: #64748b; padding: 1.5rem;">No hay usuarios registrados.</td></tr>';
        return;
      }

      for (var i = 0; i < usuarios.length; i++) {
        var u = usuarios[i];
        var fila = document.createElement("tr");

        fila.innerHTML =
          "<td><strong>" + u.nombre + "</strong></td>" +
          "<td>" + u.correo + "</td>" +
          "<td>" + u.zona + "</td>" +
          "<td>" + u.preferencia + "</td>" +
          '<td style="text-align: center;"><button type="button" class="boton-peligro btn-eliminar-usuario" data-id="' + u.id + '">Eliminar</button></td>';

        cuerpoTablaUsuarios.appendChild(fila);
      }

      // Eventos para eliminar usuarios
      var botonesEliminar = cuerpoTablaUsuarios.querySelectorAll(".btn-eliminar-usuario");
      botonesEliminar.forEach(function (boton) {
        boton.addEventListener("click", function () {
          try {
            var idEliminar = boton.getAttribute("data-id");
            var lista = obtenerUsuarios();
            var usuarioEncontrado = null;

            for (var k = 0; k < lista.length; k++) {
              if (lista[k].id === idEliminar) {
                usuarioEncontrado = lista[k];
                break;
              }
            }

            if (usuarioEncontrado) {
              var confirmar = confirm("¿Estás seguro de que deseas eliminar a " + usuarioEncontrado.nombre + "?");
              if (confirmar) {
                var nuevaLista = lista.filter(function (usr) {
                  return usr.id !== idEliminar;
                });

                guardarUsuarios(nuevaLista);

                var activo = obtenerUsuarioActivo();
                if (activo && activo.id === idEliminar) {
                  establecerUsuarioActivo(null);
                } else {
                  actualizarEstadoPerfil();
                }

                actualizarTabla();
                mostrarMensaje("Usuario eliminado correctamente.", "exito");
              }
            }
          } catch (error) {
            console.error("Error al eliminar usuario:", error);
            mostrarMensaje("Ocurrió un error al intentar eliminar el usuario.", "error");
          }
        });
      });
    } catch (error) {
      console.error("Error al renderizar la tabla de usuarios:", error);
    }
  }

  function actualizarEstadoPerfil() {
    try {
      var usuarios = obtenerUsuarios();
      var activo = obtenerUsuarioActivo();

      // Actualizar Select
      if (selectUsuarios) {
        selectUsuarios.innerHTML = '<option value="">-- Seleccionar usuario existente --</option>';
        for (var i = 0; i < usuarios.length; i++) {
          var opt = document.createElement("option");
          opt.value = usuarios[i].id;
          opt.textContent = usuarios[i].nombre + " (" + usuarios[i].zona + ")";
          if (activo && usuarios[i].id === activo.id) {
            opt.selected = true;
          }
          selectUsuarios.appendChild(opt);
        }
      }

      // Header y tarjeta
      if (etiquetaHeader) {
        etiquetaHeader.textContent = activo ? "Hola, " + activo.nombre : "Invitado";
      }

      if (tarjetaPerfil) {
        if (activo) {
          tarjetaPerfil.style.display = "block";
          if (perfilNombre) perfilNombre.textContent = "Nombre: " + activo.nombre;
          if (perfilCorreo) perfilCorreo.textContent = "Correo: " + activo.correo;
          if (perfilZona) perfilZona.textContent = "Sector: " + activo.zona;
          if (perfilRol) perfilRol.textContent = "Modalidad: " + activo.preferencia;
        } else {
          tarjetaPerfil.style.display = "none";
        }
      }
    } catch (error) {
      console.error("Error al actualizar el estado del perfil:", error);
    }
  }

  // 6. Eventos de Formularios y Acciones

  if (selectUsuarios) {
    selectUsuarios.addEventListener("change", function () {
      try {
        var usuarios = obtenerUsuarios();
        var idSel = selectUsuarios.value;
        var seleccionado = null;

        for (var i = 0; i < usuarios.length; i++) {
          if (usuarios[i].id === idSel) {
            seleccionado = usuarios[i];
            break;
          }
        }

        if (seleccionado) {
          establecerUsuarioActivo(seleccionado);
          if (inputNombre) inputNombre.value = seleccionado.nombre;
          if (inputCorreo) inputCorreo.value = seleccionado.correo;
          if (inputZona) inputZona.value = seleccionado.zona;
          if (selectPreferencia) selectPreferencia.value = seleccionado.preferencia;
          mostrarMensaje("Sesión iniciada como " + seleccionado.nombre + ".", "exito");
        }
      } catch (error) {
        console.error("Error al seleccionar usuario existente:", error);
=======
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
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
      }
    });
  }

  if (formUsuario) {
<<<<<<< HEAD
    formUsuario.addEventListener("submit", function (e) {
      e.preventDefault();

      try {
        var nombre = inputNombre ? inputNombre.value.trim() : "";
        var correo = inputCorreo ? inputCorreo.value.trim() : "";
        var zona = inputZona ? inputZona.value.trim() : "";
        var preferencia = selectPreferencia ? selectPreferencia.value : "Intercambio y Donación";

        if (nombre.length < 3) {
          mostrarMensaje("Ingresa un nombre válido.", "error");
          return;
        }
        if (correo.indexOf("@") === -1) {
          mostrarMensaje("Ingresa un correo electrónico válido.", "error");
          return;
        }
        if (zona.length < 2) {
          mostrarMensaje("Indica tu sector o barrio.", "error");
          return;
        }

        var usuarios = obtenerUsuarios();
        var indiceExistente = -1;

        for (var i = 0; i < usuarios.length; i++) {
          if (usuarios[i].correo.toLowerCase() === correo.toLowerCase()) {
            indiceExistente = i;
            break;
          }
        }

        var usuarioGuardado;
        if (indiceExistente >= 0) {
          // Editar
          usuarios[indiceExistente].nombre = nombre;
          usuarios[indiceExistente].correo = correo;
          usuarios[indiceExistente].zona = zona;
          usuarios[indiceExistente].preferencia = preferencia;
          usuarioGuardado = usuarios[indiceExistente];
        } else {
          // Crear nuevo
          usuarioGuardado = {
            id: "usr-" + Date.now(),
            nombre: nombre,
            correo: correo,
            zona: zona,
            preferencia: preferencia
          };
          usuarios.push(usuarioGuardado);
        }

        guardarUsuarios(usuarios);
        establecerUsuarioActivo(usuarioGuardado);
        actualizarTabla();
        mostrarMensaje("Perfil guardado y activado correctamente.", "exito");
      } catch (error) {
        console.error("Error al guardar o actualizar el usuario:", error);
        mostrarMensaje("Ocurrió un error al guardar el perfil.", "error");
      }
=======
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
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
    });
  }

  if (btnCambiarRol) {
<<<<<<< HEAD
    btnCambiarRol.addEventListener("click", function () {
      try {
        var activo = obtenerUsuarioActivo();
        if (!activo) return;

        var opciones = ["Intercambio y Donación", "Donación de Libros", "Venta Económica"];
        var posActual = opciones.indexOf(activo.preferencia);
        var siguientePref = opciones[(posActual + 1) % opciones.length];

        activo.preferencia = siguientePref;

        var usuarios = obtenerUsuarios();
        for (var i = 0; i < usuarios.length; i++) {
          if (usuarios[i].id === activo.id) {
            usuarios[i].preferencia = siguientePref;
            break;
          }
        }

        guardarUsuarios(usuarios);
        establecerUsuarioActivo(activo);
        if (selectPreferencia) selectPreferencia.value = siguientePref;
        actualizarTabla();
        mostrarMensaje("Modalidad actualizada a: " + siguientePref + ".", "exito");
      } catch (error) {
        console.error("Error al cambiar la modalidad:", error);
        mostrarMensaje("No se pudo cambiar la modalidad.", "error");
      }
=======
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
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
    });
  }

  if (btnCerrarSesion) {
<<<<<<< HEAD
    btnCerrarSesion.addEventListener("click", function () {
      try {
        establecerUsuarioActivo(null);
        if (formUsuario) formUsuario.reset();
        mostrarMensaje("Sesión cerrada.", "exito");
      } catch (error) {
        console.error("Error al cerrar sesión:", error);
      }
=======
    btnCerrarSesion.addEventListener("click", () => {
      establecerUsuarioActivo(null);
      if (formUsuario) formUsuario.reset();
      mostrarMensaje("Sesión cerrada.", "exito");
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
    });
  }

  if (btnLimpiarForm) {
<<<<<<< HEAD
    btnLimpiarForm.addEventListener("click", function () {
=======
    btnLimpiarForm.addEventListener("click", () => {
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108
      if (formUsuario) formUsuario.reset();
      if (mensajeUsuario) {
        mensajeUsuario.textContent = "";
        mensajeUsuario.className = "mensaje-feedback";
      }
    });
  }

<<<<<<< HEAD
  // Carga inicial
  mostrarDiapositiva(0);
  iniciarAutoplay();
  actualizarEstadoPerfil();
  actualizarTabla();
});
=======
  // Inicialización
  mostrarDiapositiva(0);
  renderizarEstadoUsuario();
})();
>>>>>>> 75d5dfda81bc4db7acf86fffb8448bbf5c8aa108

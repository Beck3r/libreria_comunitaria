// Validaciones del formulario de solicitudes
// Recibe los valores y las solicitudes ya guardadas, y regresa  campo: "mensaje" 
window.DonacionesValidaciones = {
  validar(valores, solicitudesExistentes = []) {
    const errores = {};

    const nombre = valores.nombre.trim();
    const correo = valores.correo.trim();
    const libro = valores.libro.trim();
    const ofrecido = valores.ofrecido.trim();
    const sector = valores.sector.trim();
    const mensaje = valores.mensaje.trim();

    const tieneLetras = (texto) => /[A-Za-zÁÉÍÓÚáéíóúÑñÜü]/.test(texto);

    // Nombre: mínimo 3, máximo 50, solo letras
    if (nombre.length < 3) {
      errores.nombre = "Ingresa tu nombre (mínimo 3 caracteres).";
    } else if (nombre.length > 50) {
      errores.nombre = "El nombre no puede pasar de 50 caracteres.";
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(nombre)) {
      errores.nombre = "El nombre solo puede tener letras.";
    }

    // Correo
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      errores.correo = "Ingresa un correo válido.";
    }

    // Título del libro: mínimo 2, máximo 80, con al menos una letra
    if (libro.length < 2) {
      errores.libro = "Escribe el título del libro.";
    } else if (libro.length > 80) {
      errores.libro = "El título no puede pasar de 80 caracteres.";
    } else if (!tieneLetras(libro)) {
      errores.libro = "El título debe tener letras, no solo números o símbolos.";
    }

    // Tipo de solicitud
    if (valores.tipo === "") {
      errores.tipo = "Selecciona el tipo de solicitud.";
    }

    // Libro ofrecido (solo en intercambio)
    if (valores.tipo === "Intercambio") {
      if (ofrecido.length < 2) {
        errores.ofrecido = "Indica qué libro ofreces a cambio.";
      } else if (ofrecido.length > 80) {
        errores.ofrecido = "El título no puede pasar de 80 caracteres.";
      } else if (!tieneLetras(ofrecido)) {
        errores.ofrecido = "El título debe tener letras, no solo números o símbolos.";
      } else if (ofrecido.toLowerCase() === libro.toLowerCase()) {
        errores.ofrecido = "El libro que ofreces no puede ser el mismo que solicitas.";
      }
    }

    // Sector: mínimo 2, máximo 40, solo letras (se permite espacio, / . -)
    if (sector.length < 2) {
      errores.sector = "Indica tu sector o barrio.";
    } else if (sector.length > 40) {
      errores.sector = "El sector no puede pasar de 40 caracteres.";
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s\/.\-]+$/.test(sector)) {
      errores.sector = "El sector solo puede tener letras.";
    }

    // Mensaje: mínimo 10 y con contenido real
    if (mensaje.length < 10) {
      errores.mensaje = "El mensaje debe tener al menos 10 caracteres.";
    } else if (!tieneLetras(mensaje)) {
      errores.mensaje = "El mensaje debe tener palabras, no solo números o símbolos.";
    } else if (/(.)\1{4,}/.test(mensaje.replace(/\s/g, ""))) {
      errores.mensaje = "El mensaje no puede tener el mismo carácter repetido muchas veces.";
    }

    // Normas
    if (!valores.normas) {
      errores.normas = "Debes aceptar las normas para continuar.";
    }

    // Validaciones contra solicitudes ya enviadas (solo las pendientes)
    if (!errores.correo) {
      const pendientesDelCorreo = solicitudesExistentes.filter(
        (s) =>
          s.estado === "Pendiente" &&
          s.correo.toLowerCase() === correo.toLowerCase()
      );

      const mismoLibro = pendientesDelCorreo.some(
        (s) => s.libro.toLowerCase() === libro.toLowerCase()
      );

      if (mismoLibro && !errores.libro) {
        errores.libro = "Ya tienes una solicitud pendiente para este libro.";
      } else if (pendientesDelCorreo.length >= 3) {
        errores.correo = "Este correo ya tiene 3 solicitudes pendientes.";
      }
    }

    return errores;
  }
};

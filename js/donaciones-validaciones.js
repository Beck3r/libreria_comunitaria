// Validaciones del formulario de solicitudes
// Recibe los valores y devuelve un objeto con los errores  campo: mensaje
window.DonacionesValidaciones = {
  validar(valores) {
    const errores = {};

    const nombre = valores.nombre.trim();
    const correo = valores.correo.trim();
    const libro = valores.libro.trim();
    const ofrecido = valores.ofrecido.trim();
    const sector = valores.sector.trim();
    const mensaje = valores.mensaje.trim();

    if (nombre.length < 3) {
      errores.nombre = "Ingresa tu nombre (mínimo 3 caracteres).";
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(nombre)) {
      errores.nombre = "El nombre solo puede tener letras.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      errores.correo = "Ingresa un correo válido.";
    }

    if (libro.length < 2) {
      errores.libro = "Escribe el título del libro.";
    }

    if (valores.tipo === "") {
      errores.tipo = "Selecciona el tipo de solicitud.";
    }

    if (valores.tipo === "Intercambio" && ofrecido.length < 2) {
      errores.ofrecido = "Indica qué libro ofreces a cambio.";
    }

    if (sector.length < 2) {
      errores.sector = "Indica tu sector o barrio.";
    }

    if (mensaje.length < 10) {
      errores.mensaje = "El mensaje debe tener al menos 10 caracteres.";
    }

    if (!valores.normas) {
      errores.normas = "Debes aceptar las normas para continuar.";
    }

    return errores;
  }
};

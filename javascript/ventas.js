// Modulo de ventas y entregas de libros. Ricardo Rivas Maldonado

const formulario = document.getElementById('formulario');
const idInput = document.getElementById('id');
const tipo = document.getElementById('transaccion-tipo');
const libro = document.getElementById('transaccion-libro');
const cliente = document.getElementById('transaccion-cliente');
const fecha = document.getElementById('transaccion-fecha');
const filtroEstado = document.getElementById('filtro-estado');
const precio = document.getElementById('transaccion-precio');
const entrega = document.getElementById('transaccion-entrega');
const estado = document.getElementById('transaccion-estado');
const confirmacion = document.getElementById('transaccion-confirmacion');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const buscador = document.getElementById('buscar');
const titulo = document.getElementById('titulo-formulario');

const preguntas = document.querySelectorAll('.pregunta-boton');
preguntas.forEach(function (boton) {
    boton.addEventListener('click', function () {
        const respuesta = boton.parentElement.querySelector('.respuesta');
        if (respuesta.style.display === 'block') {
            respuesta.style.display = 'none';
        } else {
            respuesta.style.display = 'block';
        }
    });
});

if (formulario) {
    let transacciones = JSON.parse(localStorage.getItem('lc_transacciones')) || [];

document.getElementById('btnNuevo').addEventListener('click', function () {
    limpiarFormulario();
    // Usar el perfil activo del inicio como sugerencia, sin exigir iniciar sesión.
    const usuario = JSON.parse(localStorage.getItem('librovecino_usuario_activo_v1'));
    if (usuario && usuario.nombre) cliente.value = usuario.nombre;
    formulario.style.display = 'block';
});

document.getElementById('btnCancelar').addEventListener('click', function () {
    limpiarFormulario();
    formulario.style.display = 'none';
});

formulario.addEventListener('submit', guardar);
buscador.addEventListener('input', buscar);
filtroEstado.addEventListener('change', buscar);
libro.addEventListener('input', validarLibro);
cliente.addEventListener('input', validarCliente);
tipo.addEventListener('change', validarTipo);
fecha.addEventListener('change', validarFecha);
precio.addEventListener('input', function () { validarPrecio(); calcularTotal(); });
entrega.addEventListener('change', function () { validarEntrega(); calcularTotal(); });
estado.addEventListener('change', validarEstado);
confirmacion.addEventListener('change', validarConfirmacion);
document.querySelectorAll('input[name="metodo"]').forEach(radio => {
    radio.addEventListener('change', validarMetodo);
});

// VALIDACIONES
function validar(campo, correcto, mensaje) {
    const error = document.getElementById('error-' + campo);
    if (correcto) { error.textContent = ''; return true; }
    error.textContent = mensaje;
    return false;
}
function validarTipo() {
    return validar('tipo', tipo.value !== '', 'Seleccione un tipo.');
}

function validarLibro() {
    const tituloLibro = libro.value.trim();
    const tieneLetras = /[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(tituloLibro);

    return validar(
        'libro',
        tituloLibro.length >= 2 && tieneLetras,
        'Ingrese un título válido (mínimo 2 caracteres y al menos una letra).'
    );
}

function validarCliente() {
    return validar('cliente', /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(cliente.value.trim()) && cliente.value.trim().length >= 3, 'Ingrese un nombre válido.');
}
function validarFecha() {
    if (fecha.value === '') {
        return validar('fecha', false, 'Seleccione una fecha.');
    }
    const seleccionada = new Date(fecha.value + 'T00:00:00');
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const minima = new Date('2020-01-01T00:00:00');

    return validar(
        'fecha',
        seleccionada >= minima && seleccionada <= hoy,
        'Ingrese una fecha válida (entre 2020 y hoy).'
    );
}

function precioEsValido() {
    const valor = precio.value.trim();
    const importe = Number(valor);

    return /^\d+(\.\d{1,2})?$/.test(valor) &&
        importe >= 0.01 &&
        importe <= 1000;
}
function validarPrecio() {
    return validar(
        'precio',
        precioEsValido(),
        'Ingrese un precio entre $0.01 y $1000, con máximo dos decimales.'
    );
}
function validarMetodo() {
    return validar('metodo', document.querySelector('input[name="metodo"]:checked') !== null, 'Seleccione un método de pago.');
}
function validarEntrega() {
    return validar('entrega', entrega.value !== '', 'Seleccione una modalidad.');
}
function validarEstado() {
    return validar('estado', estado.value !== '', 'Seleccione un estado.');
}
function validarConfirmacion() {
    return validar('confirmacion', confirmacion.checked, 'Confirme los datos.');
}

// COSTOS
function calcularTotal() {
    let costo = 0;
    if (entrega.value === 'domicilio') costo = 2.50;
    if (entrega.value === 'interprovincial') costo = 5;
    let total = 0;
    if (precioEsValido()) {
        total = Number((Number(precio.value) + costo).toFixed(2));
    }
    
    document.getElementById('trans-total').textContent = '$' + total.toFixed(2);
    return total;
}

function limpiarFormulario() {
    formulario.reset();
    idInput.value = '';
    titulo.textContent = 'Registrar transacción';
    document.getElementById('btnGuardar').textContent = 'Guardar';
    document.querySelectorAll('.error').forEach(error => { error.textContent = ''; });
    calcularTotal();
}

// CREAR Y ACTUALIZAR
function guardar(e) {
    e.preventDefault();
    const validaciones = [validarTipo(), validarLibro(), validarCliente(), validarFecha(), validarPrecio(), 
        validarMetodo(), validarEntrega(), validarEstado(), validarConfirmacion()];
    if (validaciones.includes(false)) return;
    const datos = {
        id: Date.now(), tipo: tipo.value, libro: libro.value.trim(), cliente: cliente.value.trim(),
        fecha: fecha.value, precio: Number(precio.value),
        metodo: document.querySelector('input[name="metodo"]:checked').value,
        entrega: entrega.value, total: calcularTotal(), estado: estado.value, confirmacion: confirmacion.checked
    };
    if (idInput.value) {
        const anterior = transacciones.find(t => String(t.id) === idInput.value);
        if (!anterior) return;
        datos.id = anterior.id;
        transacciones = transacciones.filter(t => t.id !== anterior.id);
    }
    transacciones.push(datos);
    localStorage.setItem('lc_transacciones', JSON.stringify(transacciones));
    limpiarFormulario();
    formulario.style.display = 'none';
    buscar();
}

// MOSTRAR TABLA
function actualizarTabla(lista) {
    cuerpoTabla.innerHTML = '';
    if (lista.length === 0) {
        cuerpoTabla.innerHTML = '<tr><td colspan="11">No hay transacciones para mostrar.</td></tr>';
    }
    lista.forEach(t => {
        const fila = document.createElement('tr');
        let modalidad = t.entrega;
        if (t.entrega === 'encuentro') modalidad = 'Punto de encuentro';
        if (t.entrega === 'domicilio') modalidad = 'Entrega a domicilio';
        if (t.entrega === 'interprovincial') modalidad = 'Envío interprovincial';
        const datos = [t.id, t.tipo, t.libro, t.cliente, t.fecha, '$' + Number(t.precio).toFixed(2), t.metodo, modalidad, '$' + Number(t.total).toFixed(2), t.estado];
        datos.forEach(dato => {
            const celda = document.createElement('td');
            celda.textContent = dato;
            fila.appendChild(celda);
        });
        const acciones = document.createElement('td');
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.className = 'boton-secundario';
        btnEditar.addEventListener('click', function () { editar(t.id); });
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'boton-peligro';
        btnEliminar.addEventListener('click', function () { eliminar(t.id); });
        acciones.appendChild(btnEditar);
        acciones.appendChild(btnEliminar);
        fila.appendChild(acciones);
        cuerpoTabla.appendChild(fila);
    });
}

// BUSCAR
function buscar() {
    const texto = buscador.value.trim().toLowerCase();
    const estadoSeleccionado = filtroEstado.value;

    const resultados = transacciones.filter(function (transaccion) {
        const coincideTexto =
            transaccion.libro.toLowerCase().includes(texto) ||
            transaccion.cliente.toLowerCase().includes(texto);

        const coincideEstado =
            estadoSeleccionado === '' ||
            transaccion.estado === estadoSeleccionado;

        return coincideTexto && coincideEstado;
    });

    actualizarTabla(resultados);
}

// EDITAR

function editar(id) {
    const t = transacciones.find(registro => registro.id === id);
    if (!t) return;
    limpiarFormulario();
    idInput.value = t.id;
    tipo.value = t.tipo;
    libro.value = t.libro;
    cliente.value = t.cliente;
    fecha.value = t.fecha;
    precio.value = t.precio;
    entrega.value = t.entrega;
    estado.value = t.estado;
    confirmacion.checked = t.confirmacion;
    document.querySelectorAll('input[name="metodo"]').forEach(radio => { radio.checked = radio.value === t.metodo; });
    titulo.textContent = 'Editar transacción';
    document.getElementById('btnGuardar').textContent = 'Actualizar';
    calcularTotal();
    formulario.style.display = 'block';
}

// ELIMINAR
function eliminar(id) {
    if (!confirm('¿Desea eliminar esta transacción?')) return;
    transacciones = transacciones.filter(t => t.id !== id);
    localStorage.setItem('lc_transacciones', JSON.stringify(transacciones));
    if (idInput.value === String(id)) {
        limpiarFormulario();
        formulario.style.display = 'none';
    }
    buscar();
}

actualizarTabla(transacciones);
}

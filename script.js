function abrirFormulario() {
    document.getElementById("formularioOverlay").style.display = "flex";
}

function cerrarFormulario() {
    document.getElementById("formularioOverlay").style.display = "none";
}

function enviarFormulario() {
    let nombre = document.getElementById("nombre").value;
    let mail = document.getElementById("mail").value;
    let telefono = document.getElementById("telefono").value;
    let fecha = document.getElementById("fecha").value;
    let personas = document.getElementById("personas").value;
    let lugar = document.getElementById("lugar").value;
    let direccion = document.getElementById("direccion").value;
    let opcion = document.getElementById("opciones").value;

    if (nombre === "" || mail === "" || telefono === "") {
        alert("Por favor completá al menos nombre, mail y teléfono.");
        return;
    }

    alert("¡Consulta enviada! Nos contactaremos con vos a la brevedad, " + nombre + ".");
    cerrarFormulario();
}

let posicionSlider = 0;

function moverSlider(direccion) {
    const grid = document.getElementById("galeriaGrid");
    const totalImagenes = grid.children.length;
    const visibles = 3;
    const maximo = totalImagenes - visibles;

    posicionSlider += direccion;

    if (posicionSlider < 0) posicionSlider = 0;
    if (posicionSlider > maximo) posicionSlider = maximo;

    const ancho = grid.children[0].offsetWidth + 16;
    grid.style.transform = "translateX(-" + (posicionSlider * ancho) + "px)";
}
function enviarReserva() {
    let nombre = document.getElementById("reservaNombre").value;
    let mail = document.getElementById("reservaMail").value;
    let telefono = document.getElementById("reservaTelefono").value;
    let fecha = document.getElementById("reservaFecha").value;
    let horario = document.getElementById("reservaHorario").value;
    let personas = document.getElementById("reservaPersonas").value;

    if (nombre === "" || mail === "" || telefono === "" || fecha === "" || horario === "" || personas === "") {
        alert("Por favor completá todos los campos para realizar la reserva.");
        return;
    }

    alert("¡Reserva enviada correctamente! Te esperamos en Feregotti, " + nombre + ".");
}

function enviarConsulta() {
    alert("¡Consulta enviada correctamente! Nos contactaremos a la brevedad.");
}
let carrito = [];
let totalCarrito = 0;

function agregarAlCarrito(nombre, precio) {
    carrito.push({
        nombre: nombre,
        precio: precio
    });

    mostrarCarrito();
}

function mostrarCarrito() {
    let lista = document.getElementById("listaCarrito");
    let total = document.getElementById("totalCarrito");

    lista.innerHTML = "";
    totalCarrito = 0;

    carrito.forEach(function(producto, index) {
        totalCarrito += producto.precio;

        let item = document.createElement("li");

        item.innerHTML = `
            ${producto.nombre} - $${producto.precio}
            <button onclick="eliminarProducto(${index})">X</button>
        `;

        lista.appendChild(item);
    });

    total.textContent = totalCarrito;
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    mostrarCarrito();
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    alert("¡Compra finalizada correctamente! Total: $" + totalCarrito);

    carrito = [];
    mostrarCarrito();
}

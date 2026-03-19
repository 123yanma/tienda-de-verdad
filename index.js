// ==========================
// VARIABLES
// ==========================
let carrito = [];
let total = 0;

// ==========================
// AGREGAR PRODUCTO
// ==========================
function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;

    actualizarCarrito();

    // Feedback visual
    alert("Producto agregado al carrito 🛒");
}

// ==========================
// ACTUALIZAR CARRITO
// ==========================
function actualizarCarrito() {
    let lista = document.getElementById("lista");
    let totalHTML = document.getElementById("total");
    let contador = document.getElementById("contador");

    lista.innerHTML = "";

    carrito.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${item.nombre} - S/ ${item.precio}
            <button onclick="eliminarProducto(${index})">❌</button>
        `;

        lista.appendChild(li);
    });

    totalHTML.textContent = total;
    contador.textContent = carrito.length;
}

// ==========================
// ELIMINAR PRODUCTO
// ==========================
function eliminarProducto(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);

    actualizarCarrito();
}

// ==========================
// VACIAR CARRITO
// ==========================
function vaciarCarrito() {
    carrito = [];
    total = 0;

    actualizarCarrito();
}

// ==========================
// ABRIR / CERRAR CARRITO
// ==========================
function abrirCarrito() {
    document.getElementById("carrito").classList.add("activo");
    document.getElementById("overlay").style.display = "block";
}

function cerrarCarrito() {
    document.getElementById("carrito").classList.remove("activo");
    document.getElementById("overlay").style.display = "none";
}

// ==========================
// COMPRAR POR WHATSAPP
// ==========================
function comprarWhatsApp() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }

    let numero = "51991186526";

    let mensaje = "🛍️ *PEDIDO - FASHION STORE* 🛍️\n\n";
    mensaje += "Hola, quiero realizar el siguiente pedido:\n\n";

    carrito.forEach((item, index) => {
        mensaje += `${index + 1}. ${item.nombre} - S/ ${item.precio}\n`;
    });

    mensaje += `\n💰 TOTAL: S/ ${total}`;
    mensaje += `\n\n📍 Por favor indicar:\n- Nombre\n- Dirección\n- Método de pago`;

    let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
}

// ==========================
// FILTRO DE PRODUCTOS
// ==========================
function filtrar(categoria) {
    let productos = document.querySelectorAll(".card");

    productos.forEach(producto => {
        if (categoria === "todos") {
            producto.style.display = "block";
        } else {
            if (producto.classList.contains(categoria)) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }
        }
    });
}
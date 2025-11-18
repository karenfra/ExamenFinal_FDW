
function actualizarCarritoNavbar() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const contador = document.getElementById("carrito-count");
    if (contador) contador.textContent = carrito.reduce((sum, p) => sum + p.cantidad, 0);
}

function agregarAlCarrito(nombre, precio, img) {

    if (!nombre || !precio || !img) {
        console.warn("Intento de agregar producto inválido:", nombre, precio, img);
        return;
    }

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let productoExistente = carrito.find(p => p.nombre === nombre);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            nombre: nombre,
            precio: Number(precio),
            img: img,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarCarritoNavbar();
    alert(nombre + " añadido al carrito 🛒");
}

const botones = document.querySelectorAll(".add-to-cart");
if (botones.length > 0) {
    botones.forEach(boton => {
        boton.addEventListener("click", (e) => {
            e.preventDefault();
            const nombre = boton.dataset.nombre;
            const precio = boton.dataset.precio;
            const img = boton.dataset.img;

            agregarAlCarrito(nombre, precio, img);
        });
    });
}

actualizarCarritoNavbar();
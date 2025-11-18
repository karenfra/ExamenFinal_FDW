let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    function agregarAlCarrito(nombreProducto) {
        carrito.push(nombreProducto);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        alert(nombreProducto + " ha sido añadido al carrito 🛒");
    }

    document.querySelectorAll(".add-to-cart").forEach(boton => {
        boton.addEventListener("click", (e) => {
            e.preventDefault(); 
            const producto = e.target.getAttribute("data-producto");
            agregarAlCarrito(producto);
        });
    });
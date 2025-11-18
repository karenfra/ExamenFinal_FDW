function cargarCarrito() {
        const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        const contenedor = document.getElementById("carrito-lista");
        const totalSpan = document.getElementById("carrito-total");

        contenedor.innerHTML = "";

        if (carrito.length === 0) {
            contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
            totalSpan.textContent = "0";
            return;
        }

        let total = 0;

        carrito.forEach((producto, index) => {
            total += producto.precio * producto.cantidad;

            contenedor.innerHTML += `
                <div class="card mb-3 p-3">
                    <div class="d-flex align-items-center">
                        <img src="${producto.img}" class="carrito-img me-3">
                        <div class="flex-grow-1">
                            <h5>${producto.nombre}</h5>
                            <p>Precio: S/ ${producto.precio}</p>
                            <p>Cantidad: 
                                <button class="btn btn-sm btn-secondary" onclick="restarCantidad(${index})">−</button>
                                <strong>${producto.cantidad}</strong>
                                <button class="btn btn-sm btn-secondary" onclick="sumarCantidad(${index})">+</button>
                            </p>
                        </div>
                        <button class="btn btn-danger" onclick="eliminarProducto(${index})">Eliminar</button>
                    </div>
                </div>
            `;
        });

        totalSpan.textContent = total.toFixed(2);
    }

    function guardarCarrito(carrito) {
        localStorage.setItem("carrito", JSON.stringify(carrito));
        cargarCarrito();
    }

    function eliminarProducto(index) {
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        carrito.splice(index, 1);
        guardarCarrito(carrito);
    }

    function vaciarCarrito() {
        localStorage.removeItem("carrito");
        cargarCarrito();
    }

    function sumarCantidad(index) {
        let carrito = JSON.parse(localStorage.getItem("carrito"));
        carrito[index].cantidad++;
        guardarCarrito(carrito);
    }

    function restarCantidad(index) {
        let carrito = JSON.parse(localStorage.getItem("carrito"));
        if (carrito[index].cantidad > 1) {
            carrito[index].cantidad--;
        }
        guardarCarrito(carrito);
    }

    cargarCarrito();
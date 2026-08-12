//Selección Precisa mediante querySelector y getElementById
const formProducto = document.getElementById("form-producto");
const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const inputFiltro = document.getElementById("filtro");
const listaProductos = document.getElementById("lista-productos");
const feedback = document.getElementById("feedback");

//Punto de partida: Array de objetos inicial
let productos = [
    { id: 1, nombre: "Teclado mecánico", precio: 45000 },
    { id: 2, nombre: "Mouse inalámbrico", precio: 22000 },
    { id: 3, nombre: "Monitor 24''", precio: 180000 }
];

//Renderizado Dinámico con innerHTML y backticks
function renderizarProductos(arrayAmostrar) {
    listaProductos.innerHTML = ""; // Limpia el contenedor antes de dibujar

    arrayAmostrar.forEach((prod) => {
        const li = document.createElement("li");
        li.innerHTML = `
        <span>${prod.nombre} - $${prod.precio.toLocaleString()}</span>
        <button class="btn-eliminar" data-id="${prod.id}">Eliminar</button>
        `;
        listaProductos.appendChild(li);
    });

    // Asignar eventos de click a los botones de eliminar generados dinámicamente
    const botonesEliminar = document.querySelectorAll(".btn-eliminar");
    botonesEliminar.forEach((btn) => {
        btn.addEventListener("click", eliminarProducto);
    });
}

// Feedback visual dinámico
function mostrarFeedback(mensaje, tipo) {
    feedback.textContent = mensaje;
    feedback.className = `feedback-msg ${tipo}`;
    
    setTimeout(() => {
        feedback.className = "feedback-msg";
        feedback.textContent = "";
    }, 2500);
}

// Codigo para agregar producto (sin recargar la página)
formProducto.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita la recarga de página por defecto

    const nuevoNombre = inputNombre.value.trim();
    const nuevoPrecio = Number(inputPrecio.value);

    if (nuevoNombre && nuevoPrecio > 0) {
        const nuevoProducto = {
        id: Date.now(), // ID único basado en timestamp
        nombre: nuevoNombre,
        precio: nuevoPrecio
        };

        productos.push(nuevoProducto);
        renderizarProductos(productos);
        mostrarFeedback(`Producto "${nuevoNombre}" agregado correctamente.`, "exito");

        formProducto.reset(); // Limpieza de los inputs del formulario
  }
});

// Evento para eliminar un ítem por ID
function eliminarProducto(e) {
    const idAEliminar = Number(e.target.dataset.id);
    const productoEliminado = productos.find((p) => p.id === idAEliminar);

    productos = productos.filter((prod) => prod.id !== idAEliminar);
    renderizarProductos(productos);

    if (productoEliminado) {
        mostrarFeedback(`Producto "${productoEliminado.nombre}" eliminado.`, "eliminado");
    }
}

// Evento de teclado (input/keyup) para filtrar la lista dinámicamente
inputFiltro.addEventListener("input", (e) => {
    const busqueda = e.target.value.toLowerCase();
    const productosFiltrados = productos.filter((p) =>
        p.nombre.toLowerCase().includes(busqueda)
    );
    renderizarProductos(productosFiltrados);
});

// Frinal
renderizarProductos(productos);
// Lista de productos
const productos = [
  { id: 1, nombre: "Camiseta", precio: 2500 },
  { id: 2, nombre: "Pantalón", precio: 4200 },
  { id: 3, nombre: "Zapatillas", precio: 8500 },
  { id: 4, nombre: "Buzo", precio: 6000 },
  { id: 5, nombre: "Gorra", precio: 1500 },
  { id: 6, nombre: "Campera", precio: 12000 },
  { id: 7, nombre: "Short", precio: 3000 },
  { id: 8, nombre: "Mochila", precio: 5000 }
];

// Cargar carrito desde LocalStorage o iniciar vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Mostrar productos en pantalla
function mostrarProductos() {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";
  productos.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <h3>${p.nombre}</h3>
      <p>Precio: $${p.precio}</p>
      <button onclick="agregarAlCarrito(${p.id})">Agregar</button>
    `;
    contenedor.appendChild(div);
  });
}

// Agregar un producto al carrito
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  guardarCarrito();
  mostrarCarrito();
}

// Mostrar el carrito en pantalla
function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalEl = document.getElementById("total");
  lista.innerHTML = "";

  let total = 0;
  carrito.forEach((p, index) => {
    total += p.precio;
    const li = document.createElement("li");
    li.textContent = `${p.nombre} - $${p.precio}`;
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.onclick = () => eliminarDelCarrito(index);
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });

  totalEl.textContent = `Total: $${total}`;
}

// Eliminar producto del carrito
function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  mostrarCarrito();
}

// Guardar carrito en LocalStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Finalizar compra
document.getElementById("finalizar").addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("El carrito está vacío");
    return;
  }
  alert("¡Gracias por tu compra!");
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
});

// Inicializar
mostrarProductos();
mostrarCarrito();

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("detalle-producto");

  // Obtener el ID desde la URL
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));

  if (isNaN(id)) {
    contenedor.innerHTML = "<p class='text-center mt-5'>Producto no encontrado.</p>";
    return;
  }

  // Cargar productos desde el mismo JSON
  fetch("../assets/data/productos_hombre.json")
    .then(res => res.json())
    .then(productos => {
      const producto = productos[id];
      if (!producto) {
        contenedor.innerHTML = "<p class='text-center mt-5'>Producto no encontrado.</p>";
        return;
      }

      contenedor.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}">
        <div class="detalle-info">
          <h1>${producto.nombre}</h1>
          <p class="marca">${producto.marca}</p>
          <p class="precio">S/. ${producto.precio.toFixed(2)}</p>
          <p class="descripcion">${producto.descripcion || "Este producto no tiene descripción disponible."}</p>
          <button id="agregarCarrito">Agregar al carrito</button>
        </div>
      `;

      // 🛒 Carrito funcional (misma lógica que catálogo)
      const btnAgregar = document.getElementById("agregarCarrito");
      btnAgregar.addEventListener("click", () => agregarAlCarrito(producto));
      actualizarContador();
    })
    .catch(err => {
      contenedor.innerHTML = "<p class='text-center mt-5'>Error al cargar el producto.</p>";
      console.error(err);
    });
});

// === SISTEMA DE CARRITO ===
function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(producto) {
  let carrito = obtenerCarrito();
  carrito.push(producto);
  guardarCarrito(carrito);
  actualizarContador();
  renderizarCarrito();
}

function actualizarContador() {
  const contador = document.getElementById("contadorCarrito");
  const carrito = obtenerCarrito();
  if (carrito.length > 0) {
    contador.style.display = "inline-block";
    contador.textContent = carrito.length;
  } else {
    contador.style.display = "none";
  }
}

function renderizarCarrito() {
  const lista = document.getElementById("listaCarrito");
  const total = document.getElementById("total");
  const carrito = obtenerCarrito();

  lista.innerHTML = "";

  carrito.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("d-flex", "align-items-center", "justify-content-between", "border-bottom", "py-2");
    div.innerHTML = `
      <div>
        <strong>${item.nombre}</strong>
        <p class="small mb-0 text-muted">${item.marca}</p>
      </div>
      <div class="text-end">
        <p class="mb-0 fw-bold">S/. ${item.precio.toFixed(2)}</p>
        <button class="btn btn-sm btn-outline-danger eliminar" data-index="${index}">Eliminar</button>
      </div>
    `;
    lista.appendChild(div);
  });

  const totalCompra = carrito.reduce((acc, p) => acc + p.precio, 0);
  total.textContent = totalCompra.toFixed(2);

  // Eliminar productos del carrito
  document.querySelectorAll(".eliminar").forEach(btn => {
    btn.addEventListener("click", e => {
      const index = e.target.dataset.index;
      carrito.splice(index, 1);
      guardarCarrito(carrito);
      renderizarCarrito();
      actualizarContador();
    });
  });
}

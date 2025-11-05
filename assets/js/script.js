// 🛒 --- SISTEMA DE CARRITO DINÁMICO COMPLETO ---
document.addEventListener("DOMContentLoaded", () => {
  const listaCarrito = document.getElementById("listaCarrito");
  const totalEl = document.getElementById("total");

  // 🧺 Cargar carrito desde localStorage o iniciar vacío
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  // 🧮 Renderizar carrito
  function renderCarrito() {
    listaCarrito.innerHTML = "";

    // Si está vacío
    if (carrito.length === 0) {
      listaCarrito.innerHTML = `
        <div class="text-center mt-5">
          <i class="bi bi-bag-x fs-1 text-secondary"></i>
          <p class="mt-2 fw-semibold">Tu carrito está vacío</p>
          <a href="../pages/novedades.html" class="btn btn-dark mt-3 px-4">Explorar productos</a>
        </div>
      `;
      totalEl.textContent = "0.00";
      localStorage.setItem("carrito", JSON.stringify(carrito));
      actualizarContadorCarrito();
      return;
    }

    // Si hay productos
    carrito.forEach((producto, index) => {
      const item = document.createElement("div");
      item.classList.add("producto");
      item.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}">
        <div class="info flex-grow-1">
          <h6 class="fw-bold mb-1">${producto.nombre}</h6>
          <p class="mb-0 small text-muted">${producto.marca}</p>
          <p class="mb-0 small text-muted">Tamaño: ${producto.tamano || "Único"}</p>
          <p class="fw-semibold mb-1">S/. ${(producto.precio * producto.cantidad).toFixed(2)}</p>
          <div class="d-flex align-items-center">
            <button class="btn btn-outline-dark btn-sm restar" data-index="${index}">−</button>
            <span class="mx-2 fw-bold">${producto.cantidad}</span>
            <button class="btn btn-outline-dark btn-sm sumar" data-index="${index}">+</button>
            <button class="btn eliminar ms-3" data-index="${index}">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
        </div>
      `;
      listaCarrito.appendChild(item);
    });

    actualizarTotal();
    actualizarContadorCarrito();
  }

  // 💰 Calcular y actualizar total
  function actualizarTotal() {
    const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    totalEl.textContent = total.toFixed(2);
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }

  // 🔴 Actualizar el contador del carrito
  function actualizarContadorCarrito() {
    const contador = document.getElementById("contadorCarrito");
    if (!contador) return;

    // 🧮 Sumamos todas las cantidades de productos
    const cantidad = carrito.reduce((acc, p) => acc + p.cantidad, 0);
    contador.textContent = cantidad;
    contador.style.display = cantidad > 0 ? "inline" : "none";

    // Pequeña animación visual
    contador.classList.add("actualizado");
    setTimeout(() => contador.classList.remove("actualizado"), 200);
  }

  // ➕ Agregar producto (puedes usar esta función desde cualquier botón)
  function agregarProducto(producto) {
    const existente = carrito.find(p => p.nombre === producto.nombre);
    if (existente) {
      existente.cantidad++;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }

    renderCarrito();

    // 💾 Guardar el carrito en localStorage (permite mantenerlo entre páginas o recargas)
    localStorage.setItem("carrito", JSON.stringify(carrito));

    // 🔴 Actualizar el número del carrito (la burbujita roja)
    actualizarContadorCarrito();
  }

  // ♻️ Manejar clics en el carrito (sumar, restar, eliminar)
  listaCarrito.addEventListener("click", (e) => {
    const index = e.target.dataset.index;

    if (e.target.classList.contains("sumar")) {
      carrito[index].cantidad++;
    } else if (e.target.classList.contains("restar")) {
      carrito[index].cantidad = Math.max(1, carrito[index].cantidad - 1);
    } else if (e.target.closest(".eliminar")) {
      carrito.splice(index, 1);
    }

    renderCarrito();
    localStorage.setItem("carrito", JSON.stringify(carrito));
  });

  // 🔄 Inicializar al cargar la página
  renderCarrito();

  // 💡 Función accesible globalmente
  window.agregarProducto = agregarProducto;

  // 🔄 Mostrar el contador del carrito al cargar la página
  actualizarContadorCarrito();
});


// 🔍 BUSCADOR INTELIGENTE RETROVA
document.addEventListener("DOMContentLoaded", () => {
  const searchForms = document.querySelectorAll("form[role='search']");

  searchForms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='search']");
      const query = input.value.trim().toLowerCase();

      if (!query) return;

      // 🔹 Diccionario de redirecciones
      const rutas = {
        // Categorías generales
        "hombre": "../pages/hombre.html",
        "mujer": "../pages/mujer.html",
        "niño": "../pages/niños.html",
        "niños": "../pages/niños.html",
        "novedades": "../pages/novedades.html",

        // Tipos de prendas
        "casaca": "../pages/hombre.html",
        "casacas": "../pages/hombre.html",
        "polera": "../pages/hombre.html",
        "poleras": "../pages/hombre.html",
        "chaqueta": "../pages/mujer.html",
        "chaquetas": "../pages/mujer.html",

        // Marcas
        "north face": "../pages/catalogo.html",
        "the north face": "../pages/catalogo.html",
        "nike": "../pages/catalogo.html",
        "adidas": "../pages/catalogo.html",
        "puma": "../pages/catalogo.html",
        "retrova": "../index.html"
      };

      // 🔹 Buscar coincidencias
      let destino = null;
      for (const palabra in rutas) {
        if (query.includes(palabra)) {
          destino = rutas[palabra];
          break;
        }
      }

      if (destino) {
        window.location.href = destino;
      } else {
        alert("No encontramos resultados para tu búsqueda. Intenta con otra palabra clave.");
      }

      input.value = "";
    });
  });
});


// ✨ AUTOCOMPLETADO INTELIGENTE RETROVA
document.addEventListener("DOMContentLoaded", () => {
  const inputBusqueda = document.querySelector(".search-bar input[type='search']");
  const sugerenciasDiv = document.getElementById("sugerencias");

  if (!inputBusqueda || !sugerenciasDiv) return;

  // 🔹 Lista de sugerencias
  const sugerencias = [
    { texto: "Casacas hombre", url: "../pages/hombre.html" },
    { texto: "Casacas mujer", url: "../pages/mujer.html" },
    { texto: "Casacas niños", url: "../pages/niños.html" },
    { texto: "Poleras hombre", url: "../pages/hombre.html" },
    { texto: "Poleras mujer", url: "../pages/mujer.html" },
    { texto: "The North Face", url: "../pages/catalogo.html" },
    { texto: "Nike", url: "../pages/catalogo.html" },
    { texto: "Adidas", url: "../pages/catalogo.html" },
    { texto: "Puma", url: "../pages/catalogo.html" },
    { texto: "Novedades", url: "../pages/novedades.html" },
    { texto: "RETROVA", url: "../index.html" }
  ];

  inputBusqueda.addEventListener("input", () => {
    const query = inputBusqueda.value.toLowerCase().trim();
    sugerenciasDiv.innerHTML = "";
    sugerenciasDiv.style.display = "none";

    if (query.length < 2) return;

    // Filtrar coincidencias
    const resultados = sugerencias.filter(s =>
      s.texto.toLowerCase().includes(query)
    );

    if (resultados.length > 0) {
      resultados.forEach(item => {
        const opcion = document.createElement("div");
        opcion.textContent = item.texto;
        opcion.addEventListener("click", () => {
          window.location.href = item.url;
        });
        sugerenciasDiv.appendChild(opcion);
      });
      sugerenciasDiv.style.display = "block";
    }
  });

  // Ocultar sugerencias al hacer clic fuera
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-bar")) {
      sugerenciasDiv.style.display = "none";
    }
  });

  // Redirigir al presionar Enter si hay coincidencia
  inputBusqueda.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const query = inputBusqueda.value.toLowerCase();
      const match = sugerencias.find(s =>
        s.texto.toLowerCase().includes(query)
      );
      if (match) {
        window.location.href = match.url;
      }
    }
  });
});

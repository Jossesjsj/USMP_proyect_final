/* -------------------------------------------------
   CATÁLOGO DE PRODUCTOS - HOMBRE (con filtros + búsqueda)
   Archivo: /assets/js/hombre_styles.js
   ------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  const catalogo = document.getElementById("catalogo");
  const filtroMarca = document.getElementById("filtroMarca");
  const filtroTipo = document.getElementById("filtroTipo");
  const filtroDisponibilidad = document.getElementById("filtroDisponibilidad");
  const barraBusqueda = document.querySelector(".search-bar input[type='search']");

  let productosOriginales = [];

  // 🔹 Cargar productos desde JSON
  fetch("../assets/data/productos_hombre.json")
    .then(res => res.json())
    .then(productos => {
      productosOriginales = productos;
      renderizarProductos(productos);
      cargarOpcionesFiltros(productos);
    })
    .catch(err => console.error("Error al cargar productos:", err));

  // 🔹 Cargar opciones de Marca y Tipo
  function cargarOpcionesFiltros(productos) {
    const marcas = [...new Set(productos.map(p => p.marca))];
    const tipos = [...new Set(productos.map(p => p.tipo))];

    filtroMarca.innerHTML = `<option value="todas">Todas</option>` +
      marcas.map(m => `<option value="${m}">${m}</option>`).join("");

    filtroTipo.innerHTML = `<option value="todas">Todas</option>` +
      tipos.map(t => `<option value="${t}">${t}</option>`).join("");
  }

  // 🔹 Mostrar productos
  function renderizarProductos(productos) {
    catalogo.innerHTML = "";

    if (productos.length === 0) {
      catalogo.innerHTML = `<p class="text-center mt-4">No se encontraron productos con los filtros seleccionados.</p>`;
      return;
    }

    productos.forEach((producto, index) => {
      const div = document.createElement("div");
      div.classList.add("producto");

      div.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}">
        <div class="info">
          <h2>${producto.nombre}</h2>
          <p class="marca">${producto.marca}</p>
          <p class="precio">S/. ${producto.precio.toFixed(2)}</p>
          <button class="btn-ver" data-id="${index}">Ver detalles</button>
        </div>
      `;

      catalogo.appendChild(div);
    });

    // Redirigir al detalle dinámico
    document.querySelectorAll(".btn-ver").forEach(btn => {
      btn.addEventListener("click", e => {
        const id = e.target.getAttribute("data-id");
        window.location.href = `detalle_producto.html?id=${id}`;
      });
    });
  }

  // 🔹 Filtrar según selección y búsqueda
  function aplicarFiltros() {
    let filtrados = [...productosOriginales];

    const marcaSeleccionada = filtroMarca.value;
    const tipoSeleccionado = filtroTipo.value;
    const disponibilidad = filtroDisponibilidad.value;
    const textoBusqueda = barraBusqueda.value.trim().toLowerCase();

    // Filtro por marca
    if (marcaSeleccionada !== "todas") {
      filtrados = filtrados.filter(p => p.marca === marcaSeleccionada);
    }

    // Filtro por tipo
    if (tipoSeleccionado !== "todas") {
      filtrados = filtrados.filter(p => p.tipo === tipoSeleccionado);
    }

    // Filtro por disponibilidad
    if (disponibilidad === "disponible") {
      filtrados = filtrados.filter(p => p.disponible === true);
    } else if (disponibilidad === "agotado") {
      filtrados = filtrados.filter(p => p.disponible === false);
    }

    // 🔎 Filtro por texto de búsqueda
    if (textoBusqueda) {
      filtrados = filtrados.filter(p =>
        p.nombre.toLowerCase().includes(textoBusqueda) ||
        p.marca.toLowerCase().includes(textoBusqueda) ||
        p.tipo.toLowerCase().includes(textoBusqueda)
      );
    }

    renderizarProductos(filtrados);
  }

  // 🔹 Eventos de filtros y búsqueda
  filtroMarca.addEventListener("change", aplicarFiltros);
  filtroTipo.addEventListener("change", aplicarFiltros);
  filtroDisponibilidad.addEventListener("change", aplicarFiltros);

  // 🔹 Buscar mientras se escribe
  if (barraBusqueda) {
    barraBusqueda.addEventListener("input", aplicarFiltros);
  }
});

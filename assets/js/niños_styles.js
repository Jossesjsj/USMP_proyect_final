document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("catalogo");
  const filtroDisponibilidad = document.getElementById("filtroDisponibilidad");
  const filtroMarca = document.getElementById("filtroMarca");
  const filtroTipo = document.getElementById("filtroTipo"); // 🆕 Nuevo filtro

  let productos = [];

  // 🚀 Cargar productos desde JSON
  fetch("../../assets/data/productos_niños.json")
    .then(response => {
      if (!response.ok) throw new Error("Error al cargar productos");
      return response.json();
    })
    .then(data => {
      productos = data;
      mostrarProductos(productos);
      cargarMarcas(productos);
      cargarTipos(productos); // 🆕 Cargar tipos únicos
    })
    .catch(error => {
      console.error("Error cargando productos:", error);
      contenedor.innerHTML = `<p class="text-center text-danger mt-5">No se pudieron cargar los productos 😢</p>`;
    });

  // 🎨 Mostrar productos
  function mostrarProductos(lista) {
    contenedor.innerHTML = "";

    lista.forEach(prod => {
      const div = document.createElement("div");
      div.classList.add("producto");

      div.innerHTML = `
        <img src="${prod.img}" alt="${prod.nombre}">
        <div class="info">
          <h2>${prod.nombre}</h2>
          <p class="marca">${prod.marca}</p>
          ${prod.tipo ? `<p class="text-muted small">${prod.tipo}</p>` : ""} <!-- 🆕 Mostrar tipo -->
          <p class="precio">S/. ${prod.precio.toFixed(2)}</p>
          <button class="btn btn-dark w-100 ${!prod.disponible ? "disabled" : ""}"
            onclick='agregarProducto(${JSON.stringify(prod).replace(/"/g, "&quot;")})'>
            ${prod.disponible ? "Agregar al carrito" : "Agotado"}
          </button>
        </div>
      `;
      contenedor.appendChild(div);
    });
  }

  // 🧠 Aplicar filtros
  filtroDisponibilidad.addEventListener("change", aplicarFiltros);
  filtroMarca.addEventListener("change", aplicarFiltros);
  filtroTipo.addEventListener("change", aplicarFiltros); // 🆕 Escuchar cambio en tipo

  function aplicarFiltros() {
    let filtrados = productos;

    const disponibilidad = filtroDisponibilidad.value;
    const marca = filtroMarca.value;
    const tipo = filtroTipo.value;

    if (disponibilidad === "disponible") {
      filtrados = filtrados.filter(p => p.disponible);
    } else if (disponibilidad === "agotado") {
      filtrados = filtrados.filter(p => !p.disponible);
    }

    if (marca !== "todas") {
      filtrados = filtrados.filter(p => p.marca === marca);
    }

    if (tipo !== "todos") { // 🆕 Filtro por tipo
      filtrados = filtrados.filter(p => p.tipo === tipo);
    }

    mostrarProductos(filtrados);
  }

  // 🏷️ Cargar marcas únicas
  function cargarMarcas(lista) {
    const marcas = [...new Set(lista.map(p => p.marca))];
    filtroMarca.innerHTML = `<option value="todas">Todas</option>`;
    marcas.forEach(marca => {
      filtroMarca.innerHTML += `<option value="${marca}">${marca}</option>`;
    });
  }

  // 🆕 Cargar tipos únicos
  function cargarTipos(lista) {
    const tipos = [...new Set(lista.map(p => p.tipo).filter(Boolean))];
    filtroTipo.innerHTML = `<option value="todos">Todos</option>`;
    tipos.forEach(tipo => {
      filtroTipo.innerHTML += `<option value="${tipo}">${tipo}</option>`;
    });
  }
});

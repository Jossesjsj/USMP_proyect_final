document.addEventListener("DOMContentLoaded", async () => {
  const catalogo = document.getElementById("catalogo");
  const filtroDisponibilidad = document.getElementById("filtroDisponibilidad");
  const filtroMarca = document.getElementById("filtroMarca");

  let productos = [];

  const res = await fetch("../assets/data/productos_novedades.json");
  productos = await res.json();

  const marcas = [...new Set(productos.map(p => p.marca))];
  filtroMarca.innerHTML = `<option value="todas">Todas</option>` +
    marcas.map(m => `<option value="${m}">${m}</option>`).join("");

  function mostrarProductos(lista) {
    catalogo.innerHTML = "";
    lista.forEach(p => {
      catalogo.innerHTML += `
        <div class="card producto position-relative">
          ${p.nuevo ? `<span class="badge bg-danger position-absolute top-0 start-0 m-2">Nuevo</span>` : ""}
          <img src="${p.img}" class="card-img-top" alt="${p.nombre}">
          <div class="card-body">
            <h5 class="card-title">${p.nombre}</h5>
            <p class="text-muted mb-1">${p.marca}</p>
            <p class="precio">S/. ${p.precio.toFixed(2)}</p>
            <button class="btn btn-dark w-100" onclick='agregarProducto(${JSON.stringify(p)})'>Agregar al carrito</button>
          </div>
        </div>`;
    });
  }

  mostrarProductos(productos);

  function aplicarFiltros() {
    const disp = filtroDisponibilidad.value;
    const marca = filtroMarca.value;

    const filtrados = productos.filter(p => {
      let matchDisp = disp === "todas" || (disp === "disponible" && p.disponible) || (disp === "agotado" && !p.disponible);
      let matchMarca = marca === "todas" || p.marca === marca;
      return matchDisp && matchMarca;
    });

    mostrarProductos(filtrados);
  }

  filtroDisponibilidad.addEventListener("change", aplicarFiltros);
  filtroMarca.addEventListener("change", aplicarFiltros);
});

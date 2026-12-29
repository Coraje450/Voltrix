const PRODUCTOS = {
    fuente: { nombre: "Fuente ROG Strix 850G Gundam", precio: 189 },
    raton: { nombre: "Ratón MSI Versa Frieren", precio: 99 },
    placa: { nombre: "Placa ROG X870E-H Hatsune Miku", precio: 529 },
    grafica: { nombre: "Gráfica ROG Strix RTX 3080 EVA", precio: 999 },
    torre: { nombre: "Torre ROG Hyperion EVA-02", precio: 499 },
    refrigeracion: { nombre: "Refrigeración ROG Ryujin III EVA-02", precio: 399 }
};

// La cesta se guarda en el navegador y empieza vacía
function leer() {
  try { return JSON.parse(localStorage.getItem("voltix-cesta")) || {}; }
  catch (e) { return {}; }
}

function guardar(cesta) {
  try { localStorage.setItem("voltix-cesta", JSON.stringify(cesta)); }
  catch (e) { alert("El navegador no permite guardar la cesta."); }
  pintar();
}

function cambiar(id, cantidad) {
  const cesta = leer();
  if (cantidad > 0) cesta[id] = Math.min(cantidad, 99);
  else delete cesta[id];
  guardar(cesta);
}

function pintar() {
  const cesta = leer();
  const ids = Object.keys(cesta).filter(id => PRODUCTOS[id]);
  const unidades = ids.reduce((s, id) => s + cesta[id], 0);
  const total = ids.reduce((s, id) => s + cesta[id] * PRODUCTOS[id].precio, 0);
  document.getElementById("contador").textContent = unidades;

  const lineas = document.getElementById("lineas");
  if (!lineas) return;

 lineas.innerHTML = ids.length ? ids.map(id => `
    <div class="linea">
      <strong>${PRODUCTOS[id].nombre}</strong>
      <input type="number" min="1" max="99" value="${cesta[id]}" aria-label="Cantidad"
             onchange="cambiar('${id}', Math.floor(Number(this.value)))">
      <strong>${cesta[id] * PRODUCTOS[id].precio} €</strong>
      <button class="secundario" onclick="cambiar('${id}', 0)">Eliminar</button>
    </div>`).join("")
    : '<p>La cesta está vacía. <a href="procesadores.html">Ver procesadores</a></p>';

  document.getElementById("total").textContent = total + " €";
  document.getElementById("comprar").disabled = !ids.length;
}

document.querySelectorAll("[data-id]").forEach(boton => {
  boton.addEventListener("click", () => {
    const id = boton.dataset.id;
    cambiar(id, (leer()[id] || 0) + 1);
    boton.textContent = "Añadido ✓";
    setTimeout(() => boton.textContent = "Añadir a la cesta", 1000);
  });
});

const comprar = document.getElementById("comprar");
if (comprar) comprar.addEventListener("click", () => {
  guardar({});
  document.getElementById("confirmacion").hidden = false;
});

const formulario = document.getElementById("contacto");
if (formulario) formulario.addEventListener("submit", e => {
  e.preventDefault();
  formulario.reset();
  document.getElementById("enviado").hidden = false;
});

window.addEventListener("pageshow", pintar);
pintar();

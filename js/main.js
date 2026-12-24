"use strict";
{
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const pesos = (n) => "$" + Number(n).toLocaleString("es-AR");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const buscarProducto = (id) => PRODUCTOS.find((p) => p.id === id);
  const enlaceWA = (texto) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;

  /* ---------- Imagen de cada producto (foto propia o dibujo) ---------- */
  const imagen = (p) => {
    const d = DIBUJOS[p.dibujo] || DIBUJOS.heladera;
    const dentro = p.foto
      ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy">`
      : `<svg viewBox="0 0 120 120" aria-hidden="true">${d.svg}</svg>`;
    return `<div class="foto" style="--fondo:${d.fondo}">${dentro}</div>`;
  };

  /* ---------- Catálogo ---------- */
  const categorias = ["Todos", ...new Set(PRODUCTOS.map((p) => p.categoria))];
  let categoria = "Todos";
  const limpio = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function pintarCatalogo() {
    const texto = limpio($("buscar").value.trim());
    const orden = $("ordenar").value;
    const visibles = PRODUCTOS.filter((p) =>
      (categoria === "Todos" || p.categoria === categoria) &&
      limpio(`${p.nombre} ${p.detalle} ${p.categoria}`).includes(texto));
    if (orden) visibles.sort((a, b) => (orden === "menor" ? a.precio - b.precio : b.precio - a.precio));

    $("filtros").innerHTML = categorias.map((c) =>
      `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === categoria}">${esc(c)}</button>`).join("");
    $("resultado").textContent = visibles.length === 1 ? "1 producto" : `${visibles.length} productos`;
    $("grilla").innerHTML = visibles.map((p) => `
      <article class="producto" style="view-transition-name:p-${esc(p.id)}">
        ${imagen(p)}
        <h3>${esc(p.nombre)}</h3>
        <p>${esc(p.detalle)}</p>
        <p class="precio">${pesos(p.precio)}</p>
        <button class="boton" type="button" data-agregar="${esc(p.id)}" aria-label="Agregar ${esc(p.nombre)} a mi lista">Agregar a mi lista</button>
      </article>`).join("") ||
      `<p class="vacio">No encontramos productos con esa búsqueda. Probá con otra palabra o elegí “Todos”.</p>`;
  }
  // Los productos se deslizan a su nuevo lugar al filtrar u ordenar
  const reacomodar = () =>
    document.startViewTransition && !calmo ? document.startViewTransition(pintarCatalogo) : pintarCatalogo();

  function elegirCategoria(c) {
    categoria = c;
    reacomodar();
  }
  $("filtros").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    const conTeclado = e.detail === 0;
    elegirCategoria(b.dataset.cat);
    if (conTeclado) setTimeout(() => document.querySelector("#filtros [aria-pressed=true]")?.focus(), 60);
  });
  $("buscar").addEventListener("input", pintarCatalogo);
  $("ordenar").addEventListener("change", reacomodar);

  /* ---------- Mi lista ---------- */
  let lista = {};
  try { lista = JSON.parse(localStorage.getItem("mi-lista")) || {}; } catch { /* sin guardado */ }
  for (const id in lista) if (!buscarProducto(id)) delete lista[id];

  function pintarLista() {
    try { localStorage.setItem("mi-lista", JSON.stringify(lista)); } catch { /* sin guardado */ }
    const filas = Object.entries(lista).map(([id, n]) => ({ p: buscarProducto(id), n }));
    const total = filas.reduce((s, { p, n }) => s + p.precio * n, 0);
    $("contador").textContent = filas.reduce((s, f) => s + f.n, 0);
    $("total").textContent = pesos(total);
    $("pie-lista").hidden = !filas.length;
    $("items").innerHTML = filas.map(({ p, n }) => `
      <div class="item">${imagen(p)}
        <div><b>${esc(p.nombre)}</b>${pesos(p.precio * n)}</div>
        <div class="cantidad">
          <button type="button" data-cambio="-1" data-id="${esc(p.id)}" aria-label="Quitar uno de ${esc(p.nombre)}">−</button>
          <span>${n}</span>
          <button type="button" data-cambio="1" data-id="${esc(p.id)}" aria-label="Sumar uno de ${esc(p.nombre)}">+</button>
        </div>
      </div>`).join("") || `<p class="vacio">Todavía no agregaste productos. Elegilos en el catálogo y van a aparecer acá.</p>`;
    $("wa-lista").href = enlaceWA(
      "Hola, quiero consultar por:\n" + filas.map(({ p, n }) => `- ${n} x ${p.nombre}`).join("\n") +
      `\nTotal estimado: ${pesos(total)}`);
  }

  function volarALista(foto) {
    if (calmo || !foto.animate) return;
    const a = foto.getBoundingClientRect(), b = $("abrir-lista").getBoundingClientRect();
    const copia = document.createElement("div");
    copia.className = "vuela";
    copia.append(foto.firstElementChild.cloneNode(true));
    copia.style.left = a.left + a.width / 2 - 45 + "px";
    copia.style.top = a.top + a.height / 2 - 45 + "px";
    document.body.append(copia);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    copia.animate([
      { transform: "scale(1.8)" },
      { transform: `translate(${dx / 2}px,${dy / 2 - 90}px) scale(1.2) rotate(-12deg)`, offset: 0.5 },
      { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0.6 },
    ], { duration: 650, easing: "ease-in-out" }).onfinish = () => copia.remove();
  }

  $("grilla").addEventListener("click", (e) => {
    const b = e.target.closest("[data-agregar]");
    if (!b) return;
    lista[b.dataset.agregar] = (lista[b.dataset.agregar] || 0) + 1;
    pintarLista();
    volarALista(b.closest(".producto").querySelector(".foto"));
    b.textContent = "Agregado";
    b.classList.add("puesto");
    setTimeout(() => { b.textContent = "Agregar a mi lista"; b.classList.remove("puesto"); }, 1400);
    $("contador").classList.remove("salta");
    void $("contador").offsetWidth;
    $("contador").classList.add("salta");
  });
  $("items").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cambio]");
    if (!b) return;
    const { id, cambio } = b.dataset;
    lista[id] += Number(cambio);
    if (lista[id] < 1) delete lista[id];
    pintarLista();
    (document.querySelector(`#items [data-id="${id}"][data-cambio="${cambio}"]`) || $("cerrar-lista")).focus();
  });
  $("abrir-lista").addEventListener("click", () => $("lista").showModal());
  $("cerrar-lista").addEventListener("click", () => $("lista").close());
  $("lista").addEventListener("click", (e) => { if (e.target === $("lista")) $("lista").close(); });

  /* ---------- Cocina interactiva de la portada ---------- */
  const mensajes = {
    heladera: ["Heladera abierta.", "Cocina", "Ver productos de cocina"],
    lavarropas: ["Lavarropas en marcha.", "Lavado", "Ver productos de lavado"],
    cocina: ["Horno prendido.", "Cocina", "Ver productos de cocina"],
    pava: ["Calentando agua para el mate.", "Pequeños", "Ver pequeños electrodomésticos"],
    licuadora: ["Licuado en camino.", "Pequeños", "Ver pequeños electrodomésticos"],
  };
  function tocar(g) {
    const activo = g.classList.toggle("activo");
    g.setAttribute("aria-pressed", activo);
    const tipo = g.dataset.tipo;
    if (tipo === "luz") {
      document.querySelector(".portada").classList.toggle("noche", activo);
      $("pista").textContent = activo ? "Luz apagada. Abrí la heladera o prendé el horno." : "Luz prendida.";
      return;
    }
    const [texto, cat, enlace] = mensajes[tipo];
    $("pista").innerHTML = activo
      ? `${texto} <a href="#catalogo" data-ir="${cat}">${enlace}</a>`
      : "Apagado. Probá con otro aparato.";
  }
  document.querySelectorAll(".aparato").forEach((g) => {
    g.addEventListener("click", () => tocar(g));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(g); }
    });
  });
  $("pista").addEventListener("click", (e) => {
    const a = e.target.closest("[data-ir]");
    if (a) { categoria = a.dataset.ir; $("buscar").value = ""; pintarCatalogo(); }
  });

  /* ---------- Contacto ---------- */
  $("wa-contacto").href = enlaceWA("Hola, quiero que me ayuden a elegir un electrodoméstico.");
  $("datos").innerHTML = [["Zona de entrega", NEGOCIO.zona], ["Dirección", NEGOCIO.direccion], ["Horario", NEGOCIO.horario]]
    .map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join("");

  pintarCatalogo();
  pintarLista();
}

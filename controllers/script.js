document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initTips();
  initCarrusel();
  initCatalogo();
  initSimulador();
});

function initNavToggle(){
  const toggle = document.getElementById("navtoggle");
  const nav = document.getElementById("mainnav");
  if(!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const abierto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const CATALOGO = [
  {
    cultivo: "arroz",
    perfil: "natural",
    tipo: "semilla",
    nombre: "Semilla de arroz para parcela pequeña",
    descripcion: "Semilla lista para siembra en huertas o parcelas familiares, en presentación pequeña.",
    descuento: 0,
     imagen: "./img/semilla_de_arroz_pers-natural.png",
    presentaciones: [
      { presentacion: "Bolsa de 5 kg", precioNum: 35000, unidad: "por bolsa" }
    ]
  },
  {
    cultivo: "arroz",
    perfil: "natural",
    tipo: "fertilizante",
    nombre: "Fertilizante compuesto 15-15-15",
    descripcion: "Fertilizante de uso general para el crecimiento del arroz, en presentación para pequeños cultivadores.",
    descuento: 10,
    imagen: "./img/promo-arroz-nutrimon.jpg",
    presentaciones: [
      { presentacion: "1 kg", precioNum: 15000, unidad: "por kilo" },
      { presentacion: "Bulto de 25 kg", precioNum: 110000, unidad: "por bulto" }
    ]
  },
  {
    cultivo: "arroz",
    perfil: "empresa",
    tipo: "semilla",
    nombre: "Semilla certificada de arroz",
    descripcion: "Semilla de alta germinación con ficha técnica, para siembra a gran escala.",
    descuento: 0,
    imagen:"./img/semilla_de_arroz_enpresa.jpg",
    presentaciones: [
      { presentacion: "Bulto de 40 kg", precioNum: 160000, unidad: "por bulto" },
      { presentacion: "1 kg", precioNum: 4500, unidad: "por kilo" }
    ]
  },
  {
    cultivo: "arroz",
    perfil: "empresa",
    tipo: "fertilizante",
    nombre: "Fertilizante NPK a granel para arroz",
    descripcion: "Suministro por volumen para fincas y asociaciones de productores de arroz.",
    descuento: 8,
    imagen:"./img/fertilizante-NPK.png",
    presentaciones: [
      { presentacion: "Tonelada", precioNum: 3700000, unidad: "por tonelada" },
      { presentacion: "1 kg", precioNum: 20000, unidad: "por kilo" }
    ]
  },
  {
    cultivo: "arroz",
    perfil: "empresa",
    tipo: "fitosanitario",
    nombre: "Fungicida sistémico para arroz",
    descripcion: "Control preventivo y curativo de enfermedades foliares en cultivos extensivos de arroz.",
    descuento: 5,
      imagen:"./img/fungicida-arroz-galon.png",
    presentaciones: [
      { presentacion: "Galón", precioNum: 1000000, unidad: "por galón" },
      { presentacion: "1 litro", precioNum: 280000, unidad: "por litro" }
    ]
  },
  {
    cultivo: "platano",
    perfil: "natural",
    tipo: "semilla",
    nombre: "Colino de plátano hartón",
    descripcion: "Material de siembra sano y seleccionado, ideal para renovar unas pocas matas en el solar o la parcela.",
    descuento: 0,
      imagen:"./img/colino-platano-harton.webp",
    presentaciones: [
      { presentacion: "Unidad", precioNum: 3000, unidad: "por unidad" }
    ]
  },
  {
    cultivo: "platano",
    perfil: "natural",
    tipo: "fertilizante",
    nombre: "Fertilizante orgánico para plátano",
    descripcion: "Acondicionador de suelo orgánico mineral para el desarrollo de la mata, apto para cultivos pequeños o de traspatio.",
    descuento: 15,
    imagen: "./img/promo-platano-avisana.jpg",
    presentaciones: [
      { presentacion: "Bulto de 40 kg", precioNum: 50000, unidad: "por bulto" }
    ]
  },
  {
    cultivo: "platano",
    perfil: "empresa",
    tipo: "semilla",
    nombre: "Colinos in vitro certificados",
    descripcion: "Material vegetal libre de plagas, propagado en laboratorio, para renovación o ampliación de cultivo.",
    descuento: 0,
      imagen:"./img/colinos-in-vitro-certificados.png",
    presentaciones: [
      { presentacion: "Lote de 200 unidades", precioNum: 650000, unidad: "por lote" }
    ]
  },
  {
    cultivo: "platano",
    perfil: "empresa",
    tipo: "fitosanitario",
    nombre: "Nematicida para plátano",
    descripcion: "Control de nemátodos en el suelo para proteger el sistema radicular en cultivos tecnificados.",
    descuento: 0,
      imagen:"./img/nematicida-platano.jpg",
    presentaciones: [
      { presentacion: "1 litro", precioNum: 40000, unidad: "por litro" }
    ]
  },
  {
    cultivo: "platano",
    perfil: "empresa",
    tipo: "fertilizante",
    nombre: "Fertilizante compuesto para plátano",
    descripcion: "Suministro concentrado para fincas de plátano de exportación o procesamiento.",
    descuento: 0,
      imagen:"./img/fertilizante-platano-50k.jpg",
    presentaciones: [
      { presentacion: "Bulto de 50 kg", precioNum: 140000, unidad: "por bulto" }
    ]
  }
];

const HERRAMIENTAS = [
  {
    nombre: "Machete 18 pulgadas",
    descripcion: "Herramienta manual para deshije, limpieza y corte, útil tanto en el cultivo de arroz como de plátano.",
    imagen:"./img/macheta.jpg",
    presentaciones: [
      { presentacion: "18 pulgadas", precioNum: 17000, unidad: "por unidad" }
    ]
  },
  {
    nombre: "Fumigadora manual",
    descripcion: "Fumigadora de espalda de accionamiento manual para aplicación de fertilizantes líquidos y fitosanitarios.",
    imagen:"./img/fumigadora-manual.jpg",
    presentaciones: [
      { presentacion: "Capacidad 20 litros", precioNum: 240000, unidad: "por unidad" }
    ]
  },
  {
    nombre: "Fumigadora a motor a gasolina 2T",
    descripcion: "Fumigadora motorizada para aplicaciones de mayor volumen en cultivos extensivos de arroz o plátano.",
    imagen:"./img/fumigadora-motor.webp",
    presentaciones: [
      { presentacion: "Almacenamiento 25 litros", precioNum: 680000, unidad: "por unidad" }
    ]
  }
];

const TIPS = [
  { cultivo: "arroz", texto: "En Casanare la temporada de lluvias va de abril a noviembre, por eso la mayor parte de la siembra de arroz se concentra en el primer semestre, aprovechando el agua de las sabanas inundables." },
  { cultivo: "platano", texto: "El plátano se adapta bien a los suelos de sabana de Casanare siempre que tengan buen drenaje; en la época seca (diciembre a marzo) conviene reforzar el manejo de humedad." },
  { cultivo: "arroz", texto: "El ICA fija cada semestre las fechas oficiales de venta y siembra de semilla de arroz en Casanare para proteger la sanidad del cultivo; conviene confirmarlas antes de comprar semilla." },
  { cultivo: "platano", texto: "El plátano no depende de una cosecha fija: el primer racimo llega entre 9 y 12 meses después de la siembra y luego la producción sigue de forma escalonada todo el año." },
  { cultivo: "arroz", texto: "En Casanare el primer semestre concentra la mayor parte del área sembrada de arroz; el segundo semestre es mucho más reducido por la menor disponibilidad de agua." },
  { cultivo: "platano", texto: "Mantener coberturas vegetales entre las matas ayuda a conservar la humedad del suelo en la época seca, típica de diciembre a marzo en la región." },
  { cultivo: "arroz", texto: "El arroz necesita una lámina de agua constante en etapas críticas como el macollamiento y la floración, clave en el sistema de secano de las sabanas de Casanare." }
];

function precioFinal(producto, indicePresentacion){
  const pres = producto.presentaciones[indicePresentacion || 0];
  return Math.round(pres.precioNum * (1 - (producto.descuento || 0) / 100));
}

function formatoCOPint(numero){
  if(!isFinite(numero)) return "$0";
  return "$" + Math.round(numero).toLocaleString("es-CO");
}

let filtroCultivo = "todos";
let filtroPerfil = "todos";

function initCatalogo(){
  const cont = document.getElementById("cards");
  if(!cont) return;

  renderCards(cont);
  renderHerramientas();

  document.querySelectorAll("[data-filter-cultivo]").forEach(btn => {
    btn.addEventListener("click", () => {
      filtroCultivo = btn.dataset.filterCultivo;
      actualizarChips("[data-filter-cultivo]", btn);
      renderCards(cont);
    });
  });

  document.querySelectorAll("[data-filter-perfil]").forEach(btn => {
    btn.addEventListener("click", () => {
      filtroPerfil = btn.dataset.filterPerfil;
      actualizarChips("[data-filter-perfil]", btn);
      renderCards(cont);
    });
  });
}

function actualizarChips(selector, activo){
  document.querySelectorAll(selector).forEach(b => b.classList.remove("is-active"));
  activo.classList.add("is-active");
}

function renderCards(cont){
  const items = CATALOGO.filter(p =>
    (filtroCultivo === "todos" || p.cultivo === filtroCultivo) &&
    (filtroPerfil === "todos" || p.perfil === filtroPerfil)
  );

  if(items.length === 0){
    cont.innerHTML = `<p class="cards__empty">No hay productos que coincidan con este filtro todavía.</p>`;
    return;
  }

  cont.innerHTML = items.map((p, i) => cardHTML(p, i)).join("");

  cont.querySelectorAll(".card").forEach(card => {
    const abrir = () => abrirModalProducto(items[parseInt(card.dataset.index, 10)]);
    card.addEventListener("click", abrir);
    card.addEventListener("keydown", e => {
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); abrir(); }
    });
  });
}

function presentacionesHTML(p){
  return p.presentaciones.map((pres, i) => {
    const tieneDescuento = (p.descuento || 0) > 0;
    const precioHTML = tieneDescuento
      ? `${formatoCOPint(precioFinal(p, i))} <span class="card__precio-tachado">${formatoCOPint(pres.precioNum)}</span>`
      : `${formatoCOPint(pres.precioNum)}`;
    return `
      <div class="card__presentacion">
        <span class="card__presentacion-nombre">${pres.presentacion}<em>${pres.unidad}</em></span>
        <span class="card__precio">${precioHTML}</span>
      </div>
    `;
  }).join("");
}

function cardHTML(p, i){
  const etiquetaCultivo = p.cultivo === "arroz" ? "Arroz" : "Plátano";
  const claseCultivo = `card__cultivo--${p.cultivo}`;
  const etiquetaPerfil = p.perfil === "natural" ? "Persona natural" : "Empresa";
  const tieneDescuento = (p.descuento || 0) > 0;

  return `
    <article class="card" data-index="${i}" tabindex="0" role="button" aria-label="Ver imagen de ${p.nombre}">
      <div class="card__top">
        <span class="card__cultivo ${claseCultivo}">${etiquetaCultivo}</span>
        <span class="card__perfil">${etiquetaPerfil}</span>
      </div>
      ${tieneDescuento ? `<span class="card__oferta">-${p.descuento}%</span>` : ""}
      <h3>${p.nombre}</h3>
      <p>${p.descripcion}</p>
      <div class="card__presentaciones">
        ${presentacionesHTML(p)}
      </div>
    </article>
  `;
}

function renderHerramientas(){
  const cont = document.getElementById("cardsHerramientas");
  if(!cont) return;
  cont.innerHTML = HERRAMIENTAS.map((h, i) => herramientaCardHTML(h, i)).join("");

  cont.querySelectorAll(".card").forEach(card => {
    const abrir = () => abrirModalProducto(HERRAMIENTAS[parseInt(card.dataset.index, 10)], true);
    card.addEventListener("click", abrir);
    card.addEventListener("keydown", e => {
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); abrir(); }
    });
  });
}

function herramientaCardHTML(h, i){
  return `
    <article class="card card--herramienta" data-index="${i}" tabindex="0" role="button" aria-label="Ver imagen de ${h.nombre}">
      <div class="card__top">
        <span class="card__cultivo card__cultivo--herramienta">Herramienta</span>
      </div>
      <h3>${h.nombre}</h3>
      <p>${h.descripcion}</p>
      <div class="card__presentaciones">
        ${presentacionesHTML(h)}
      </div>
    </article>
  `;
}
function ofertaDestacada(cultivo){
  const candidatos = CATALOGO.filter(p => p.cultivo === cultivo && (p.descuento || 0) > 0);
  if(candidatos.length === 0) return null;
  return candidatos.reduce((mejor, p) => (p.descuento > mejor.descuento ? p : mejor), candidatos[0]);
}

function iconoArroz(){
  return `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 92V40" stroke="#5C8A63" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 40C50 40 30 34 26 18C42 18 50 40 50 40Z" fill="#D9A441"/>
    <path d="M50 46C50 46 70 40 74 24C58 24 50 46 50 46Z" fill="#D9A441"/>
    <path d="M50 54C50 54 32 50 27 36C41 36 50 54 50 54Z" fill="#D9A441"/>
    <path d="M50 60C50 60 68 56 73 42C59 42 50 60 50 60Z" fill="#D9A441"/>
    <circle cx="50" cy="16" r="5" fill="#B25A2A"/>
  </svg>`;
}

function iconoPlatano(){
  return `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 30C22 30 30 70 55 78C80 86 88 62 84 50" stroke="#5C8A63" stroke-width="6" stroke-linecap="round"/>
    <path d="M22 30C22 30 40 26 46 34" stroke="#2F4A3C" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="60" cy="56" rx="10" ry="20" transform="rotate(35 60 56)" fill="#D9A441"/>
    <ellipse cx="47" cy="45" rx="9" ry="17" transform="rotate(35 47 45)" fill="#D9A441"/>
    <ellipse cx="70" cy="68" rx="9" ry="17" transform="rotate(35 70 68)" fill="#D9A441"/>
  </svg>`;
}

let indiceTip = 0;
let totalTips = 0;

function initTips(){
  const tarjeta = document.getElementById("tipsTarjeta");
  const dots = document.getElementById("tipsDots");
  if(!tarjeta || !dots) return;

  totalTips = TIPS.length;
  if(totalTips === 0) return;

  dots.innerHTML = TIPS.map((_, i) => `<button type="button" class="tips-carrusel__dot" data-i="${i}" aria-label="Ver tip ${i + 1}"></button>`).join("");

  dots.querySelectorAll("button").forEach(dot => {
    dot.addEventListener("click", () => {
      indiceTip = parseInt(dot.dataset.i, 10);
      actualizarTip();
    });
  });

  actualizarTip();

  if(totalTips > 1){
    setInterval(() => {
      indiceTip = (indiceTip + 1) % totalTips;
      actualizarTip();
    }, 5000);
  }
}

function actualizarTip(){
  const tarjeta = document.getElementById("tipsTarjeta");
  if(!tarjeta) return;
  const tip = TIPS[indiceTip];
  const icono = tip.cultivo === "arroz" ? iconoArroz() : iconoPlatano();
  const etiqueta = tip.cultivo === "arroz" ? "Arroz" : "Plátano";
  const claseCultivo = `tips-carrusel__cultivo--${tip.cultivo}`;

  tarjeta.classList.remove("is-girando");
  void tarjeta.offsetWidth;
  tarjeta.innerHTML = `
    <div class="tips-carrusel__icono">${icono}</div>
    <div class="tips-carrusel__contenido">
      <span class="tips-carrusel__cultivo ${claseCultivo}">${etiqueta}</span>
      <p>${tip.texto}</p>
    </div>
  `;
  tarjeta.classList.add("is-girando");

  document.querySelectorAll(".tips-carrusel__dot").forEach((dot, i) => {
    dot.classList.toggle("is-active", i === indiceTip);
  });
}

let indicePromo = 0;
let totalPromo = 0;

function initCarrusel(){
  const pista = document.getElementById("promoPista");
  const dots = document.getElementById("promoDots");
  if(!pista || !dots) return;

  const items = [ofertaDestacada("arroz"), ofertaDestacada("platano")].filter(Boolean);
  totalPromo = items.length;

  if(totalPromo === 0){
    pista.innerHTML = `<p class="cards__empty">No hay ofertas activas por el momento.</p>`;
    dots.innerHTML = "";
    return;
  }

  pista.innerHTML = items.map(slidePromoHTML).join("");
  dots.innerHTML = items.map((_, i) => `<button type="button" class="promo-carrusel__dot" data-i="${i}" aria-label="Ir a la oferta ${i + 1}"></button>`).join("");

  pista.querySelectorAll(".promo-carrusel__slide").forEach(slide => {
    slide.addEventListener("click", () => irACatalogo(slide.dataset.cultivo));
    slide.addEventListener("keydown", e => {
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        irACatalogo(slide.dataset.cultivo);
      }
    });
  });

  dots.querySelectorAll("button").forEach(dot => {
    dot.addEventListener("click", () => {
      indicePromo = parseInt(dot.dataset.i, 10);
      actualizarCarrusel();
    });
  });

  const btnPrev = document.getElementById("promoPrev");
  const btnNext = document.getElementById("promoNext");
  if(btnPrev) btnPrev.addEventListener("click", () => moverCarrusel(-1));
  if(btnNext) btnNext.addEventListener("click", () => moverCarrusel(1));

  actualizarCarrusel();

  if(totalPromo > 1){
    setInterval(() => moverCarrusel(1), 6000);
  }
}

function slidePromoHTML(p){
  const etiquetaCultivo = p.cultivo === "arroz" ? "Arroz" : "Plátano";
  const imagenHTML = p.imagen
    ? `<img src="${p.imagen}" alt="${p.nombre}" loading="lazy">`
    : (p.cultivo === "arroz" ? iconoArroz() : iconoPlatano());

  return `
    <article class="promo-carrusel__slide" data-cultivo="${p.cultivo}" role="button" tabindex="0">
      <div class="promo-carrusel__img">
        ${imagenHTML}
        <span class="promo-carrusel__badge">-${p.descuento}%</span>
      </div>
      <div class="promo-carrusel__info">
        <span class="promo-carrusel__etiqueta">Oferta de la semana · ${etiquetaCultivo}</span>
        <h3>${p.nombre}</h3>
        <div class="promo-carrusel__precios">
          <span class="promo-carrusel__precio">${formatoCOPint(precioFinal(p, 0))}</span>
          <span class="promo-carrusel__precio-tachado">${formatoCOPint(p.presentaciones[0].precioNum)}</span>
        </div>
      </div>
    </article>
  `;
}

function moverCarrusel(direccion){
  if(totalPromo === 0) return;
  indicePromo = (indicePromo + direccion + totalPromo) % totalPromo;
  actualizarCarrusel();
}

function actualizarCarrusel(){
  const pista = document.getElementById("promoPista");
  if(pista) pista.style.transform = `translateX(-${indicePromo * 100}%)`;

  document.querySelectorAll(".promo-carrusel__dot").forEach((dot, i) => {
    dot.classList.toggle("is-active", i === indicePromo);
  });
}

function irACatalogo(cultivo){
  filtroCultivo = cultivo;
  const chip = document.querySelector(`[data-filter-cultivo="${cultivo}"]`);
  if(chip) actualizarChips("[data-filter-cultivo]", chip);
  renderCards(document.getElementById("cards"));
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
}

function initSimulador(){
  const form = document.getElementById("simForm");
  if(!form) return;

  form.addEventListener("input", calcularSimulacion);
  document.getElementById("cultivo").addEventListener("change", () => {
    ajustarEtiquetas();
    poblarSelectoresCatalogo();
  });

  ajustarEtiquetas();
  initSelectorCatalogo();
  calcularSimulacion();
}

function ajustarEtiquetas(){
  const cultivo = document.getElementById("cultivo").value;
  const unidad = cultivo === "arroz" ? "kg" : "kg";
  document.getElementById("labelRendimiento").textContent = `Rendimiento esperado (${unidad} por hectárea)`;
  document.getElementById("labelPrecio").textContent = `Precio de venta esperado (COP por ${unidad})`;
}

const carritos = {
  semilla: [],
  insumos: []
};

function variantesCatalogoPara(grupo){
  const cultivo = document.getElementById("cultivo").value;
  let productos;
  if(grupo === "semilla"){
    productos = CATALOGO.filter(p => p.cultivo === cultivo && p.tipo === "semilla");
  } else {
    productos = CATALOGO.filter(p => p.cultivo === cultivo && (p.tipo === "fertilizante" || p.tipo === "fitosanitario"));
  }

  const variantes = [];
  productos.forEach(producto => {
    producto.presentaciones.forEach((presentacion, indice) => {
      variantes.push({ producto, presentacion, indice });
    });
  });
  return variantes;
}

function poblarSelectoresCatalogo(){
  poblarSelect("selSemilla", variantesCatalogoPara("semilla"));
  poblarSelect("selInsumos", variantesCatalogoPara("insumos"));

  carritos.semilla = [];
  carritos.insumos = [];
  renderCarrito("semilla");
  renderCarrito("insumos");
}

function poblarSelect(idSelect, variantes){
  const select = document.getElementById(idSelect);
  if(!select) return;

  if(variantes.length === 0){
    select.innerHTML = `<option value="">No hay productos disponibles para este cultivo</option>`;
    select.disabled = true;
    return;
  }

  select.disabled = false;
  select.innerHTML = variantes.map((v, i) => {
    const etiquetaDescuento = (v.producto.descuento || 0) > 0 ? ` · -${v.producto.descuento}%` : "";
    return `<option value="${i}">${v.producto.nombre} — ${v.presentacion.presentacion} — ${formatoCOPint(precioFinal(v.producto, v.indice))}${etiquetaDescuento}</option>`;
  }).join("");
}

function initSelectorCatalogo(){
  poblarSelectoresCatalogo();

  document.getElementById("btnAddSemilla").addEventListener("click", () => agregarAlCarrito("semilla"));
  document.getElementById("btnAddInsumos").addEventListener("click", () => agregarAlCarrito("insumos"));
}

function agregarAlCarrito(grupo){
  const select = document.getElementById(grupo === "semilla" ? "selSemilla" : "selInsumos");
  const inputCantidad = document.getElementById(grupo === "semilla" ? "cantSemilla" : "cantInsumos");

  const variantes = variantesCatalogoPara(grupo);
  const indice = parseInt(select.value, 10);
  const cantidad = parseFloat(inputCantidad.value);

  if(isNaN(indice) || !variantes[indice] || !cantidad || cantidad <= 0) return;

  const variante = variantes[indice];
  carritos[grupo].push({
    nombre: variante.producto.nombre,
    presentacion: variante.presentacion.presentacion,
    precioUnitario: precioFinal(variante.producto, variante.indice),
    cantidad
  });

  inputCantidad.value = "";
  renderCarrito(grupo);
}

function quitarDelCarrito(grupo, posicion){
  carritos[grupo].splice(posicion, 1);
  renderCarrito(grupo);
}

function renderCarrito(grupo){
  const lista = document.getElementById(grupo === "semilla" ? "listaSemilla" : "listaInsumos");
  const inputTotal = document.getElementById(grupo === "semilla" ? "semilla" : "insumos");
  if(!lista || !inputTotal) return;

  const items = carritos[grupo];

  lista.innerHTML = items.map((item, i) => {
    const subtotal = item.precioUnitario * item.cantidad;
    return `
      <li>
        <span>${item.cantidad} × ${item.nombre} <em>(${item.presentacion})</em></span>
        <span class="catalogo-selector__subtotal">${formatoCOPint(subtotal)}
          <button type="button" class="catalogo-selector__quitar" data-grupo="${grupo}" data-i="${i}" aria-label="Quitar ${item.nombre}">&times;</button>
        </span>
      </li>
    `;
  }).join("");

  lista.querySelectorAll(".catalogo-selector__quitar").forEach(btn => {
    btn.addEventListener("click", () => quitarDelCarrito(btn.dataset.grupo, parseInt(btn.dataset.i, 10)));
  });

  const total = items.reduce((suma, item) => suma + item.precioUnitario * item.cantidad, 0);
  if(items.length > 0){
    inputTotal.value = total;
  }

  calcularSimulacion();
}

function formatoCOP(numero){
  if(!isFinite(numero)) return "$0";
  return "$" + Math.round(numero).toLocaleString("es-CO");
}

function calcularSimulacion(){
  const cultivo = document.getElementById("cultivo").value;
  const area = parseFloat(document.getElementById("area").value) || 0;

  const semilla = parseFloat(document.getElementById("semilla").value) || 0;
  const preparacion = parseFloat(document.getElementById("preparacion").value) || 0;
  const manoObra = parseFloat(document.getElementById("manoObra").value) || 0;
  const insumos = parseFloat(document.getElementById("insumos").value) || 0;
  const otros = parseFloat(document.getElementById("otros").value) || 0;

  const rendimiento = parseFloat(document.getElementById("rendimiento").value) || 0;
  const precioVenta = parseFloat(document.getElementById("precioVenta").value) || 0;

  const costoPorHa = semilla + preparacion + manoObra + insumos + otros;
  const costoTotal = costoPorHa * area;
  const produccionTotal = rendimiento * area;
  const costoPorKg = produccionTotal > 0 ? costoTotal / produccionTotal : 0;
  const ingresoTotal = produccionTotal * precioVenta;
  const utilidad = ingresoTotal - costoTotal;
  const margen = ingresoTotal > 0 ? (utilidad / ingresoTotal) * 100 : 0;

  document.getElementById("resArea").textContent = area || 0;
  document.getElementById("resCultivo").textContent = cultivo === "arroz" ? "arroz" : "plátano";

  document.getElementById("resCostoTotal").textContent = formatoCOP(costoTotal);
  document.getElementById("resCostoKg").textContent = formatoCOP(costoPorKg) + " / kg";
  document.getElementById("resProduccion").textContent = Math.round(produccionTotal).toLocaleString("es-CO") + " kg";
  document.getElementById("resIngreso").textContent = formatoCOP(ingresoTotal);

  const utilidadBox = document.getElementById("resUtilidadBox");
  document.getElementById("resUtilidad").textContent = formatoCOP(utilidad);
  document.getElementById("resMargen").textContent = `${margen.toFixed(1)}% de margen`;

  utilidadBox.classList.remove("is-positivo", "is-negativo");
  utilidadBox.classList.add(utilidad >= 0 ? "is-positivo" : "is-negativo");

  const categorias = [
    { id: "barraSemilla", cat: "semilla", valor: semilla, texto: "Semilla / material vegetal" },
    { id: "barraPreparacion", cat: "preparacion", valor: preparacion, texto: "Preparación de tierra" },
    { id: "barraManoObra", cat: "manoObra", valor: manoObra, texto: "Mano de obra" },
    { id: "barraInsumos", cat: "insumos", valor: insumos, texto: "Fertilizantes y fitosanitarios" },
    { id: "barraOtros", cat: "otros", valor: otros, texto: "Otros costos" }
  ];

  categorias.forEach(({id, valor, texto}) => {
    const barra = document.getElementById(id);
    if(!barra) return;
    const porcentaje = costoPorHa > 0 ? (valor / costoPorHa) * 100 : 0;
    const fill = barra.querySelector(".desglose__fill");
    const label = barra.querySelector("span");
    fill.style.width = `${Math.max(porcentaje, 2)}%`;
    label.textContent = `${texto} · ${porcentaje.toFixed(0)}%`;
  });
}
function abrirModalProducto(p, esHerramienta = false){
  let modal = document.getElementById("modalProducto");
  if(!modal){
    modal = document.createElement("div");
    modal.id = "modalProducto";
    modal.className = "modal-producto";
    modal.innerHTML = `
      <div class="modal-producto__fondo" data-cerrar></div>
      <div class="modal-producto__caja" role="dialog" aria-modal="true">
        <button type="button" class="modal-producto__cerrar" data-cerrar aria-label="Cerrar">&times;</button>
        <div class="modal-producto__img" id="modalProductoImg"></div>
        <div class="modal-producto__info">
          <span class="modal-producto__cultivo" id="modalProductoCultivo"></span>
          <h3 id="modalProductoNombre"></h3>
          <p id="modalProductoDesc"></p>
          <div class="card__presentaciones" id="modalProductoPresentaciones"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelectorAll("[data-cerrar]").forEach(el => {
      el.addEventListener("click", cerrarModalProducto);
    });
    document.addEventListener("keydown", e => {
      if(e.key === "Escape") cerrarModalProducto();
    });
  }

  const imgCont = document.getElementById("modalProductoImg");
  if(p.imagen){
    imgCont.innerHTML = `<img src="${p.imagen}" alt="${p.nombre}">`;
  } else {
    imgCont.innerHTML = p.cultivo === "platano" ? iconoPlatano() : (p.cultivo === "arroz" ? iconoArroz() : "");
  }

  document.getElementById("modalProductoNombre").textContent = p.nombre;
  document.getElementById("modalProductoDesc").textContent = p.descripcion;
  document.getElementById("modalProductoPresentaciones").innerHTML = presentacionesHTML(p);

  const cultivoEl = document.getElementById("modalProductoCultivo");
  if(!esHerramienta && p.cultivo){
    cultivoEl.textContent = p.cultivo === "arroz" ? "Arroz" : "Plátano";
    cultivoEl.style.display = "inline-block";
  } else {
    cultivoEl.style.display = "none";
  }

  modal.classList.add("is-abierto");
  document.body.classList.add("modal-abierto");
}

function cerrarModalProducto(){
  const modal = document.getElementById("modalProducto");
  if(modal) modal.classList.remove("is-abierto");
  document.body.classList.remove("modal-abierto");
}
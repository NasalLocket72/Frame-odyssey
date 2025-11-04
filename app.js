// utilidades
const $ = (sel) => document.querySelector(sel);
const log = (...a) => console.log("[FrameOdyssey]", ...a);

// Año en footer
$("#year").textContent = new Date().getFullYear();

// Alerta JS (botón en hero)
$("#btnAlerta").addEventListener("click", () => {
  alert("¡Hola, gamer! 🔧 Gracias por visitar Frame Odyssey.");
});

// Cambiar tema (oscuro / claro)
$("#btnToggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("theme--light");
});

// Cambiar estilo agregando/removiendo clases (sobre la tarjeta del hero)
$("#btnToggleClase")?.addEventListener("click", () => {
  $("#accentCard").classList.toggle("accent-card");
  $("#accentCard").classList.toggle("card");
  log("Clases del card:", $("#accentCard").className);
});

/* ===============================
   CONTACTO / CONFIG
   =============================== */
const CONTACTO = {
  whatsapp: "18293603000", // wa.me SIN '+'
  instagram: "https://www.instagram.com/frameodysseyofficial",
  email: "soporte@frameodyssey.com",
  phone: "+1 829 360 3000"
};

/* ===============================
   PRODUCTOS
   =============================== */
const productos = [
  {
    titulo: "Lenovo ThinkPad L15 (Gen 1)",
    desc: "Ryzen 5 PRO 4650U • 16 GB • SSD 256 GB • Pantalla 16\"",
    precio: 24999,
    img: "assets/lenovo-l15-gen1.png",
    badge: "Oferta"
  },
  {
    titulo: "Lenovo ThinkPad L15 (Gen 2)",
    desc: "Intel Core i7-1165G7 • 16 GB • SSD 500 GB • Pantalla 16\"",
    precio: 25999,
    img: "assets/lenovo-l15-gen2.png",
    badge: "Nuevo"
  },
  {
    titulo: "Dell Latitude 7420 (14\")",
    desc: "Intel Core i5 11th • 8 GB • SSD 256 GB • Pantalla 14\"",
    precio: 17999,
    img: "assets/dell-latitude-7420.png"
  },
  {
    titulo: "Acer Aspire 3 (16\")",
    desc: "Ryzen 5 7200U • 16 GB • SSD 1 TB • Pantalla 16\"",
    precio: 29999,
    img: "assets/acer-aspire-3.png"
  }
];

// Filtro / búsqueda
const inputQ = document.getElementById("q");
const selBrand = document.getElementById("brand");

function filtrarProductos(lista){
  const q = (inputQ?.value || "").toLowerCase();
  const b = (selBrand?.value || "").toLowerCase();
  return lista.filter(p=>{
    const matchQ = !q || (p.titulo + " " + p.desc).toLowerCase().includes(q);
    const matchB = !b || p.titulo.toLowerCase().includes(b);
    return matchQ && matchB;
  });
}

// Moneda
const currencySel = document.getElementById("currencySel");
let MONEDA = "DOP";
const TASA_USD = 60; // ajusta a tu tasa del día

function formatMoney(val){
  if(MONEDA === "USD") return new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format(val / TASA_USD);
  return new Intl.NumberFormat('es-DO', {style:'currency', currency:'DOP'}).format(val);
}

// Render de productos
function renderProductos() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const datos = filtrarProductos(productos);
  grid.innerHTML = datos.map((p, i) => `
    <article class="card product ${p.agotado ? 'is-out' : ''}">
      <img class="product__img" src="${p.img || 'assets/logo.png'}" alt="${p.titulo}" loading="lazy">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <h3 class="product__title">${p.titulo}</h3>
      <p class="product__desc">${p.desc}</p>
      <div class="product__price">
        ${p.precioPromo ? `<s>${formatMoney(p.precio)}</s> <strong>${formatMoney(p.precioPromo)}</strong>` : formatMoney(p.precio)}
      </div>
      <button class="btn btn--sm btn-interesa" data-index="${i}" ${p.agotado ? 'disabled' : ''}>${p.agotado ? 'Agotado' : 'Me interesa'}</button>
    </article>
  `).join("");
}
renderProductos();
[inputQ, selBrand].forEach(el => el?.addEventListener("input", renderProductos));
currencySel?.addEventListener("change", e => { MONEDA = e.target.value; renderProductos(); });

// Filtro toggle (botón en esquina del buscador)
const btnFilter = document.getElementById("btnFilter");
const filterPanel = document.getElementById("filterPanel");

btnFilter?.addEventListener("click", ()=>{
  const isHidden = filterPanel?.classList.toggle("hidden");
  const expanded = !isHidden;
  btnFilter.setAttribute("aria-expanded", String(expanded));
});
// cerrar panel si haces click fuera
document.addEventListener("click", (e)=>{
  if(!filterPanel || !btnFilter) return;
  const within = filterPanel.contains(e.target) || btnFilter.contains(e.target);
  if(!within) { filterPanel.classList.add("hidden"); btnFilter.setAttribute("aria-expanded","false"); }
});

/* ===============================
   MODAL CONTACTO (Productos)
   =============================== */
const modal = document.getElementById("contactModal");
const overlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalName = document.getElementById("modalProductName");
const linkWA = document.getElementById("linkWhatsapp");
const linkIG = document.getElementById("linkInstagram");
const linkMail = document.getElementById("linkEmail");
const linkPhone = document.getElementById("linkPhone");

// Abre modal con datos del producto
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-interesa");
  if (!btn) return;

  const p = productos[Number(btn.dataset.index)];
  if (!p) return;

  modalName.textContent = p.titulo;

  const texto = encodeURIComponent(`Hola, me interesa: ${p.titulo} (${formatMoney(p.precioPromo ?? p.precio)}).`);
  linkWA.href = `https://wa.me/${CONTACTO.whatsapp}?text=${texto}`;
  linkIG.href = CONTACTO.instagram;
  linkMail.href = `mailto:${CONTACTO.email}?subject=${encodeURIComponent("Interés en " + p.titulo)}&body=${texto}`;
  linkPhone.href = `tel:${CONTACTO.phone.replace(/\\s/g,'')}`;

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
});

// Cerrar modal
function cerrarModal(){
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}
overlay.addEventListener("click", cerrarModal);
modalClose.addEventListener("click", cerrarModal);
document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") cerrarModal(); });

/* ===============================
   REPARACIÓN: botón "Contáctanos"
   =============================== */
const btnRepararSi = document.getElementById("btnRepararSi");
const repairReveal = document.getElementById("repairReveal");
const repairWA = document.getElementById("repairWA");

if (btnRepararSi && repairReveal) {
  btnRepararSi.addEventListener("click", () => {
    const texto = encodeURIComponent("Hola, busco reparar mi equipo. ¿Me ayudas?");
    repairWA.href = `https://wa.me/${CONTACTO.whatsapp}?text=${texto}`;
    repairReveal.classList.remove("hidden");
    repairReveal.setAttribute("aria-hidden", "false");
    repairReveal.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* ===============================
   ASIGNACIÓN: VARIABLES Y TIPOS
   =============================== */
$("#btnTipos").addEventListener("click", () => {
  const numero = 144;                         // number
  const cadena = "RTX 4050";                  // string
  const booleana = true;                      // boolean
  const nulo = null;                          // null
  const simbolo = Symbol("benchmark");        // symbol
  let indefinida;                             // undefined

  const arr = [
    { nombre: "numero", valor: numero, tipo: typeof numero },
    { nombre: "cadena", valor: cadena, tipo: typeof cadena },
    { nombre: "booleana", valor: booleana, tipo: typeof booleana },
    { nombre: "nulo", valor: nulo, tipo: nulo === null ? "null" : typeof nulo },
    { nombre: "simbolo", valor: simbolo.toString(), tipo: typeof simbolo },
    { nombre: "indefinida", valor: indefinida, tipo: typeof indefinida },
  ];

  $("#tiposSalida").innerHTML = arr
    .map(item => `<div><strong>${item.nombre}</strong>: ${item.valor} <em>(${item.tipo})</em></div>`)
    .join("");

  log("Tipos de datos:", arr);
});

/* ===============================
   ASIGNACIÓN: OBJETO
   =============================== */
$("#btnObj").addEventListener("click", () => {
  const pc = { cpu: "i7-12650H", ram: "16GB" };
  log("Objeto creado:", {...pc});

  pc.gpu = "RTX 4050 45W";
  log("Objeto tras agregar gpu:", {...pc});

  delete pc.ram;
  log("Objeto tras eliminar ram:", {...pc});
});

/* ===============================
   ASIGNACIÓN: ARREGLO
   =============================== */
$("#btnArr").addEventListener("click", () => {
  const bench = ["Time Spy", "Fire Strike"];
  log("Arreglo creado:", [...bench]);

  bench.push("Port Royal");
  log("Tras push:", [...bench]);

  bench.pop();
  log("Tras pop:", [...bench]);
});

/* ===============================
   ASIGNACIÓN: FUNCIÓN 2 VALORES
   =============================== */
function sumar(a, b){ return Number(a) + Number(b); }
$("#btnCalcular").addEventListener("click", () => {
  const a = $("#inA").value;
  const b = $("#inB").value;
  const r = sumar(a, b);
  $("#calcSalida").textContent = `Resultado: ${r}`;
});

/* =========================================
   ASIGNACIÓN: IF multiplica o suma
   ========================================= */
$("#btnIf").addEventListener("click", () => {
  const a = Number($("#ifA").value);
  const b = Number($("#ifB").value);
  let res;

  if (a > b) res = a * b;
  else res = a + b;

  $("#ifSalida").textContent = `Resultado: ${res}`;
});

/* ===============================
   ASIGNACIÓN: SWITCH
   =============================== */
$("#btnSwitch").addEventListener("click", () => {
  const opt = $("#selSwitch").value;
  let msg;

  switch(opt){
    case "cpu": msg = "Elegiste CPU: prioridad a eficiencia y temperaturas."; break;
    case "gpu": msg = "Elegiste GPU: buscamos el mejor rendimiento por watt."; break;
    case "ram": msg = "Elegiste RAM: latencias y frecuencia equilibradas."; break;
    default: msg = "Opción no válida.";
  }

  log("Resultado switch:", msg);
});

/* ======================================
   ASIGNACIÓN: WHILE 1..20 (de 2 en 2)
   ====================================== */
$("#btnWhile").addEventListener("click", () => {
  let i = 1;
  const salida = [];
  while(i <= 20){
    salida.push(i);
    i += 2;
  }
  log("While 1..20 de 2 en 2:", salida);
});

/* ======================================
   ASIGNACIÓN: Arreglo 3D con for
   ====================================== */
$("#btn3D").addEventListener("click", () => {
  const arr3D = [
    [ ["A0","A1","A2"], ["A3","A4","A5"], ["A6","A7","A8"] ],
    [ ["B0","B1","B2"], ["B3","B4","B5"], ["B6","B7","B8"] ],
    [ ["C0","C1","C2"], ["C3","C4","C5"], ["C6","C7","C8"] ],
  ];
  for(let x=0; x<arr3D.length; x++){
    for(let y=0; y<arr3D[x].length; y++){
      for(let z=0; z<arr3D[x][y].length; z++){
        log(`3D[${x}][${y}][${z}] =`, arr3D[x][y][z]);
      }
    }
  }
});

// Form dummy handler
const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", async (e)=>{
  e.preventDefault();
  alert("¡Gracias! Te escribiremos pronto. (Puedes conectar Formspree más adelante.)");
  contactForm.reset();
});

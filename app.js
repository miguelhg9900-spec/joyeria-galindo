/* ============================================================
   app.js  -  El COMPORTAMIENTO de la página (lo usan las dos páginas)

   Orden de este archivo:
     1. Utilidades         (funciones pequeñas que se usan en todo)
     2. Componentes        (encabezado, pie, carrito... se dibujan aquí UNA vez
                            y aparecen igual en inicio y catálogo)
     3. Encabezado y menú
     4. Tarjetas de producto
     5. Catálogo (filtros)  -> solo en catalogo.html
     6. Inicio              -> solo en index.html (categorías y destacados)
     7. Visor de fotos
     8. Carrito
     9. Formulario de pieza personalizada
    10. Pie desplegable y asistente
    11. Arranque

   Las variables CONFIG, MENU y PRODUCTOS vienen de datos.js,
   por eso en el HTML datos.js se carga ANTES que este archivo.
   ============================================================ */
(function () {
"use strict";

/* Cada página dice quién es en su <body data-pagina="...">  */
var PAGINA = document.body.dataset.pagina || "inicio";

/* ============================================================
   1. UTILIDADES
   ============================================================ */
var $ = function (id) { return document.getElementById(id); };

var esc = function (s) {                      // evita que un texto rompa el HTML
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};

// Pesos colombianos: 1049900 -> $1.049.900 COP
var cop = function (n) {
  return "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " COP";
};
var precioTxt = function (p) { return p.precio == null ? "Consultar precio" : cop(p.precio); };

function whatsapp(mensaje) {                  // abre el chat con el mensaje ya escrito
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(mensaje), "_blank");
}
function irA(id) { var el = $(id); if (el) el.scrollIntoView({ behavior: "smooth" }); }

function toast(texto) {                       // aviso corto ("Agregado: ...")
  var el = $("toast");
  el.textContent = texto;
  el.classList.add("ver");
  clearTimeout(toast.t);
  toast.t = setTimeout(function () { el.classList.remove("ver"); }, 2200);
}

// Enlace al catálogo con filtro:  catalogo.html?cat=Relojes&tag=Di%20Mario
function urlCatalogo(cat, tag) {
  if (!cat || cat === "Todos") return "catalogo.html";
  return "catalogo.html?cat=" + encodeURIComponent(cat) + (tag ? "&tag=" + encodeURIComponent(tag) : "");
}

/* ============================================================
   2. COMPONENTES COMPARTIDOS
   Se escriben aquí una sola vez. Si cambias el menú, el pie o el
   carrito, cambia en TODAS las páginas sin tocar los .html.
   ============================================================ */
function menuHTML() {                          // los <li> del menú, armados desde MENU
  return MENU.map(function (m) {
    var subs = m.subs.map(function (s) {
      return '<li><a href="' + urlCatalogo(m.cat, s) + '" data-cat="' + esc(m.cat) + '" data-tag="' + esc(s) + '">' + esc(s) + "</a></li>";
    }).join("");
    return '<li><a class="nav-link" href="' + urlCatalogo(m.cat) + '" data-cat="' + esc(m.cat) + '">' + esc(m.cat) + "</a>" +
           '<ul class="sub">' + subs + "</ul></li>";
  }).join("");
}

function encabezadoHTML() {
  return `
<header id="top">
  <a href="index.html" class="brand">
    <img src="diamante_galindo_transparente.png" alt="Logo de Joyería Galindo">
    <span>Joyeria Galindo</span>
  </a>
  <nav id="nav" aria-label="Menú principal">
    <ul>
      ${menuHTML()}
      <li><a class="nav-link" href="index.html#personalizar">Personalizar</a></li>
    </ul>
  </nav>
  <div class="acciones">
    <button class="icon-btn" id="cart-btn" aria-label="Abrir mi pedido">
      <i class="fa-solid fa-bag-shopping"></i><span id="cart-count">0</span>
    </button>
    <button class="icon-btn" id="menu-btn" aria-label="Abrir menú"><i class="fa-solid fa-bars"></i></button>
  </div>
</header>`;
}

function piezasHTML() {                        // todo lo que va al final del <body>
  var tienda = MENU.map(function (m) {
    return '<a href="' + urlCatalogo(m.cat) + '" data-cat="' + esc(m.cat) + '">' + esc(m.cat) + "</a>";
  }).join("");
  var wa = "https://wa.me/" + CONFIG.whatsapp;

  return `
<!-- Pie de página: barra fija abajo que se abre hacia arriba -->
<footer id="pie">
  <button class="footer-toggle" id="pie-toggle" aria-label="Mostrar contacto y redes">
    Contacto y redes <i class="fas fa-chevron-up"></i>
  </button>
  <div class="footer-panel">
    <div class="footer-inner">
      <div class="footer-columns">
        <div><h4>Tienda</h4>${tienda}</div>
        <div>
          <h4>Ayuda</h4>
          <a href="index.html#personalizar">Pieza personalizada</a>
          <a href="${wa}" target="_blank" rel="noopener">Asesoría por WhatsApp</a>
        </div>
        <div>
          <h4>Contacto</h4>
          <p class="contact-item"><i class="fas fa-location-dot"></i> <span>${esc(CONFIG.direccion)}</span></p>
          <p class="contact-item"><i class="fas fa-phone"></i> <a href="tel:+${CONFIG.whatsapp}">${esc(CONFIG.telefono)}</a></p>
          <p class="contact-item"><i class="fa-brands fa-whatsapp"></i> <a href="${wa}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a></p>
          <p class="contact-item"><i class="fas fa-clock"></i> <span>${esc(CONFIG.horario)}</span></p>
          <p class="contact-item"><i class="fas fa-credit-card"></i> <span>Manejamos Addi y Sistecrédito</span></p>
        </div>
        <div>
          <h4>Síguenos</h4>
          <div class="social">
            <a href="${CONFIG.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="${CONFIG.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
            <a href="${CONFIG.tiktok}" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
          </div>
        </div>
      </div>
      <p class="footer-copy">© ${new Date().getFullYear()} Joyería Galindo · Más que joyas, son historias</p>
    </div>
  </div>
</footer>

<!-- Botones flotantes: asistente y WhatsApp directo -->
<div class="flotantes">
  <button class="fab fab-bot" id="bot-open" aria-label="Abrir asistente"><i class="fa-solid fa-comment-dots"></i></button>
  <a class="fab fab-wa" href="${wa}?text=${encodeURIComponent("Hola Joyeria Galindo, quisiera asesoría")}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
</div>

<!-- Asistente virtual (guiado por botones) -->
<aside id="bot-panel" aria-label="Asistente de Joyería Galindo">
  <div class="bot-head">
    <img src="diamante_galindo_transparente.png" alt="">
    <b>Asistente</b>
    <button id="bot-close" aria-label="Cerrar asistente"><i class="fa-solid fa-xmark"></i></button>
  </div>
  <div id="bot-log"></div>
  <div id="bot-opts"></div>
</aside>

<!-- Carrito: panel lateral -->
<div id="cart-overlay"></div>
<aside id="cart-panel" aria-label="Mi pedido">
  <div class="cart-head">
    <h3>Mi pedido</h3>
    <button id="cart-close" aria-label="Cerrar"><i class="fa-solid fa-xmark"></i></button>
  </div>
  <div id="cart-items"></div>
  <div class="cart-foot">
    <div class="cart-total"><span>Total</span><span id="cart-total">$0 COP</span></div>
    <div class="cart-nota" id="cart-nota"></div>
    <textarea id="cart-notes" placeholder="¿Quieres personalizar algo? Cuéntanos aquí (medidas, grabado, tipo de oro...)"></textarea>
    <button class="btn btn-oro" id="cart-send"><i class="fa-brands fa-whatsapp"></i> Finalizar por WhatsApp</button>
  </div>
</aside>

<!-- Visor de fotos (se abre al tocar una foto) -->
<div id="visor" aria-hidden="true">
  <button id="visor-x" aria-label="Cerrar">&times;</button>
  <button id="visor-prev" aria-label="Foto anterior">&#8249;</button>
  <img id="visor-img" alt="">
  <button id="visor-next" aria-label="Foto siguiente">&#8250;</button>
  <p id="visor-cap"></p>
</div>

<div id="toast" role="status"></div>`;
}

// Se inserta el encabezado al INICIO del <body> y lo demás al FINAL
document.body.insertAdjacentHTML("afterbegin", encabezadoHTML());
document.body.insertAdjacentHTML("beforeend", piezasHTML());

/* ============================================================
   3. ENCABEZADO Y MENÚ
   En el inicio es transparente sobre la foto y se vuelve crema al bajar.
   En las demás páginas siempre es crema.
   ============================================================ */
var hdr = document.querySelector("header");
var encabezadoFijo = PAGINA !== "inicio";
function alHacerScroll() { hdr.classList.toggle("scrolled", encabezadoFijo || window.scrollY > 40); }
window.addEventListener("scroll", alHacerScroll, { passive: true });
alHacerScroll();

var nav = $("nav"), menuBtn = $("menu-btn");
function bloquear() {                          // evita que la página se mueva detrás de un panel abierto
  document.body.classList.toggle("bloqueado",
    nav.classList.contains("abierto") || $("cart-panel").classList.contains("abierto") ||
    $("visor").classList.contains("abierto"));
}
function menu(abrir) {
  nav.classList.toggle("abierto", abrir);
  hdr.classList.toggle("menu-abierto", abrir);
  menuBtn.innerHTML = abrir ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  bloquear();
}
menuBtn.addEventListener("click", function () { menu(!nav.classList.contains("abierto")); });

/* ============================================================
   4. TARJETA DE PRODUCTO (la misma en inicio y en catálogo)
   ============================================================ */
function tarjeta(p, i) {
  var foto = p.fotos.length
    ? '<img class="foto" src="' + esc(p.fotos[0]) + '" data-n="0" alt="' + esc(p.nombre) + '" loading="lazy" onerror="this.remove()">'
    : "";
  var minis = p.fotos.length > 1
    ? '<div class="thumbs">' + p.fotos.map(function (f, n) {
        return '<button class="thumb' + (n === 0 ? " on" : "") + '" data-i="' + n + '" data-src="' + esc(f) +
               '" aria-label="Ver foto ' + (n + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy" onerror="this.remove()"></button>';
      }).join("") + "</div>"
    : "";
  var etiqueta = p.tags[0] ? '<span class="etiqueta">' + esc(p.tags[0]) + "</span>" : "";
  var linea = p.detalle.length ? p.detalle.join(" · ") : p.cat;
  return '<article class="card" data-id="' + p.id + '" style="--i:' + Math.min(i, 12) + '">' +
    '<div class="media"><img class="ph-logo" src="diamante_galindo_transparente.png" alt="">' + foto + etiqueta + minis + "</div>" +
    '<div class="info"><p class="cat">' + esc(linea) + "</p>" +
    "<h3>" + esc(p.nombre) + "</h3>" +
    '<p class="precio">' + precioTxt(p) + "</p>" +
    '<button class="btn-add" data-id="' + p.id + '">Agregar al pedido</button></div></article>';
}

function producto(id) { return PRODUCTOS.filter(function (p) { return p.id === id; })[0]; }

/* ============================================================
   5. CATÁLOGO (solo existe en catalogo.html)
   El filtro vive en la dirección: catalogo.html?cat=Relojes&tag=Di%20Mario
   ============================================================ */
var filtro = { cat: "Todos", tag: null };

function leerFiltroURL() {
  var q = new URLSearchParams(window.location.search);
  var cat = q.get("cat");
  var valida = MENU.some(function (m) { return m.cat === cat; });
  filtro = { cat: valida ? cat : "Todos", tag: valida ? q.get("tag") : null };
}

function dibujarCatalogo() {
  var grid = $("grid");
  if (!grid) return;                           // en el inicio no hay catálogo

  // Filtros principales (Todos, Cadenas, Anillos...)
  $("filtros").innerHTML = ["Todos"].concat(MENU.map(function (m) { return m.cat; })).map(function (c) {
    return '<button class="chip' + (c === filtro.cat ? " activo" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
  }).join("");

  // Filtros secundarios (las marcas o subcategorías de la categoría elegida)
  var m = MENU.filter(function (x) { return x.cat === filtro.cat; })[0];
  $("subfiltros").innerHTML = !m ? "" :
    ['<button class="subchip' + (!filtro.tag ? " activo" : "") + '" data-cat="' + esc(m.cat) + '">Todas</button>']
      .concat(m.subs.map(function (s) {
        return '<button class="subchip' + (s === filtro.tag ? " activo" : "") + '" data-cat="' + esc(m.cat) + '" data-tag="' + esc(s) + '">' + esc(s) + "</button>";
      })).join("");

  var lista = PRODUCTOS.filter(function (p) {
    return (filtro.cat === "Todos" || p.cat === filtro.cat) &&
           (!filtro.tag || p.tags.indexOf(filtro.tag) !== -1);
  });

  var nombre = filtro.cat === "Todos" ? "Todas las piezas"
             : filtro.cat + (filtro.tag ? " · " + filtro.tag : "");
  $("cat-titulo").innerHTML = filtro.cat === "Todos"
    ? "Nuestro <em>catálogo</em>"
    : esc(filtro.cat) + (filtro.tag ? " <em>" + esc(filtro.tag) + "</em>" : "");
  $("estado").textContent = nombre + " — " + lista.length + (lista.length === 1 ? " pieza" : " piezas");

  if (!lista.length) {
    grid.innerHTML =
      '<div class="vacio"><p>Aún no hay piezas publicadas en esta categoría.</p>' +
      '<p>Escríbenos y te mostramos las opciones disponibles.</p>' +
      '<button class="btn btn-oro" id="vacio-wa">Preguntar por WhatsApp</button></div>';
    $("vacio-wa").onclick = function () {
      whatsapp("Hola Joyeria Galindo, quisiera ver las opciones de: " + nombre);
    };
    return;
  }
  grid.innerHTML = lista.map(tarjeta).join("");
}

function cambiarFiltro(cat, tag) {             // cambia el filtro SIN recargar la página
  filtro = { cat: cat, tag: tag || null };
  history.pushState(null, "", urlCatalogo(filtro.cat, filtro.tag));
  dibujarCatalogo();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.addEventListener("popstate", function () { leerFiltroURL(); dibujarCatalogo(); });

/* ============================================================
   6. INICIO (solo existe en index.html)
   ============================================================ */
function dibujarCategorias() {
  var cont = $("categorias");
  if (!cont) return;
  cont.innerHTML = MENU.map(function (m) {
    var n = PRODUCTOS.filter(function (p) { return p.cat === m.cat; }).length;
    return '<a class="cat-card" href="' + urlCatalogo(m.cat) + '">' +
      '<i class="fa-solid ' + esc(m.icono) + '"></i><h3>' + esc(m.cat) + "</h3>" +
      "<span>" + (n ? n + (n === 1 ? " pieza" : " piezas") : "Próximamente") + "</span></a>";
  }).join("");
}

function dibujarDestacados() {                 // solo joyas (los relojes tienen su propia página)
  var cont = $("destacados");
  if (!cont) return;
  var lista = PRODUCTOS.filter(function (p) { return p.destacado && p.cat !== "Relojes"; }).slice(0, 4);
  if (!lista.length) {
    cont.innerHTML =
      '<div class="vacio"><p>Muy pronto verás aquí nuestras joyas destacadas.</p>' +
      '<p>Mientras tanto, cuéntanos qué buscas y te asesoramos por WhatsApp.</p>' +
      '<button class="btn btn-oro" id="destacados-wa">Escribir por WhatsApp</button></div>';
    $("destacados-wa").onclick = function () { whatsapp("Hola Joyeria Galindo, quisiera ver sus joyas."); };
    return;
  }
  cont.innerHTML = lista.map(tarjeta).join("");
}

/* ============================================================
   7. VISOR DE FOTOS (pantalla completa, con flechas)
   ============================================================ */
var visor = { id: null, n: 0 };
function mostrarVisor() {
  var p = producto(visor.id); if (!p) return;
  $("visor-img").src = p.fotos[visor.n];
  $("visor-cap").textContent = p.nombre + " — foto " + (visor.n + 1) + " de " + p.fotos.length;
  var varias = p.fotos.length > 1;
  $("visor-prev").style.display = $("visor-next").style.display = varias ? "block" : "none";
}
function abrirVisor(id, n) {
  var p = producto(id); if (!p || !p.fotos.length) return;
  visor = { id: id, n: n };
  mostrarVisor();
  $("visor").classList.add("abierto");
  bloquear();
}
function cerrarVisor() { $("visor").classList.remove("abierto"); bloquear(); }
function moverVisor(d) {
  var p = producto(visor.id); if (!p) return;
  visor.n = (visor.n + d + p.fotos.length) % p.fotos.length;
  mostrarVisor();
}
$("visor-x").addEventListener("click", cerrarVisor);
$("visor-prev").addEventListener("click", function () { moverVisor(-1); });
$("visor-next").addEventListener("click", function () { moverVisor(1); });
$("visor").addEventListener("click", function (e) { if (e.target === $("visor")) cerrarVisor(); });

/* ============================================================
   8. CARRITO
   Guarda solo { id, cant } y se recuerda en el navegador, por eso el
   pedido sigue ahí aunque el cliente cambie de página.
   ============================================================ */
var carrito = [];
try { carrito = JSON.parse(localStorage.getItem("carrito-galindo-v2")) || []; } catch (e) {}
function guardar() { try { localStorage.setItem("carrito-galindo-v2", JSON.stringify(carrito)); } catch (e) {} }

function dibujarCarrito() {
  carrito = carrito.filter(function (it) { return producto(it.id); });   // quita productos que ya no existen
  var cont = $("cart-items"), total = 0, cant = 0, cotizar = 0;

  if (!carrito.length) {
    cont.innerHTML = '<p class="cart-empty">Tu pedido está vacío.<br>Agrega piezas desde el catálogo.</p>';
  } else {
    cont.innerHTML = carrito.map(function (it, i) {
      var p = producto(it.id);
      cant += it.cant;
      if (p.precio == null) { cotizar += it.cant; } else { total += p.precio * it.cant; }
      return '<div class="cart-row"><div class="cart-info"><strong>' + esc(p.nombre) + "</strong>" +
        "<span>" + (p.precio == null ? "Por cotizar" : cop(p.precio)) + "</span></div>" +
        '<div class="cart-qty">' +
        '<button data-a="menos" data-i="' + i + '" aria-label="Quitar uno">−</button>' +
        "<span>" + it.cant + "</span>" +
        '<button data-a="mas" data-i="' + i + '" aria-label="Agregar uno">+</button>' +
        '<button class="cart-del" data-a="quitar" data-i="' + i + '" aria-label="Eliminar"><i class="fa-solid fa-xmark"></i></button>' +
        "</div></div>";
    }).join("");
  }

  $("cart-total").textContent = cop(total);
  $("cart-nota").textContent = cotizar ? "+ " + cotizar + (cotizar === 1 ? " pieza" : " piezas") + " por cotizar con un asesor" : "";
  var badge = $("cart-count");
  badge.textContent = cant;
  badge.style.display = cant ? "flex" : "none";
  guardar();
}

function agregar(id) {
  var it = carrito.filter(function (x) { return x.id === id; })[0];
  if (it) { it.cant++; } else { carrito.push({ id: id, cant: 1 }); }
  dibujarCarrito();
  var badge = $("cart-count");
  badge.classList.remove("pulso"); void badge.offsetWidth; badge.classList.add("pulso");
  toast("Agregado: " + producto(id).nombre);
}

$("cart-items").addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) return;
  var i = Number(b.dataset.i);
  if (b.dataset.a === "mas") carrito[i].cant++;
  if (b.dataset.a === "menos") { carrito[i].cant--; if (carrito[i].cant < 1) carrito.splice(i, 1); }
  if (b.dataset.a === "quitar") carrito.splice(i, 1);
  dibujarCarrito();
});

function panelCarrito(abrir) {
  $("cart-panel").classList.toggle("abierto", abrir);
  $("cart-overlay").classList.toggle("abierto", abrir);
  bloquear();
}
$("cart-btn").addEventListener("click", function () { panelCarrito(true); });
$("cart-close").addEventListener("click", function () { panelCarrito(false); });
$("cart-overlay").addEventListener("click", function () { panelCarrito(false); });

$("cart-send").addEventListener("click", function () {   // arma el mensaje y abre WhatsApp
  if (!carrito.length) { toast("Agrega al menos una pieza"); return; }
  var total = 0, cotizar = 0;
  var lineas = carrito.map(function (it, i) {
    var p = producto(it.id), precio;
    if (p.precio == null) { cotizar += it.cant; precio = "precio por cotizar"; }
    else { total += p.precio * it.cant; precio = cop(p.precio * it.cant); }
    return (i + 1) + ". " + p.nombre + " x" + it.cant + " — " + precio;
  });
  var mensaje = "Hola Joyeria Galindo, quiero hacer este pedido:\n\n" + lineas.join("\n") +
                "\n\nTotal (piezas con precio): " + cop(total);
  if (cotizar) mensaje += "\nPiezas por cotizar: " + cotizar;
  var nota = $("cart-notes").value.trim();
  if (nota) mensaje += "\n\nPersonalización / notas:\n" + nota;
  whatsapp(mensaje);
});

/* ============================================================
   9. FORMULARIO DE PIEZA PERSONALIZADA (solo en index.html)
   ============================================================ */
if ($("pers")) {
  $("pers").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var v = function (n) { return f.elements[n].value.trim(); };
    var mensaje = "Hola Joyeria Galindo, quiero una pieza personalizada:\n\n" +
      "• Tipo de pieza: " + v("tipo") + "\n" +
      "• Material: " + v("material") + "\n" +
      "• Lo que imagino: " + v("detalle");
    if (v("nombre")) mensaje += "\n\nMi nombre: " + v("nombre");
    whatsapp(mensaje);
  });
}

/* ============================================================
   10. PIE DESPLEGABLE Y ASISTENTE
   ============================================================ */
$("pie-toggle").addEventListener("click", function () { $("pie").classList.toggle("open"); });

var botLog = $("bot-log"), botOpts = $("bot-opts"), botIniciado = false;

function burbuja(texto, clase) {
  var d = document.createElement("div");
  d.className = "burbuja " + clase;
  d.textContent = texto;
  botLog.appendChild(d);
  botLog.scrollTop = botLog.scrollHeight;
}
function opciones(lista) {
  botOpts.innerHTML = "";
  lista.forEach(function (o) {
    var b = document.createElement("button");
    b.textContent = o.t;
    b.onclick = function () { burbuja(o.t, "yo"); botOpts.innerHTML = ""; o.fn(); };
    botOpts.appendChild(b);
  });
}
function responder(texto, despues) {           // el bot "escribe" y luego muestra el menú otra vez
  setTimeout(function () {
    burbuja(texto, "bot");
    opciones(opcionesBot());
    if (despues) despues();
  }, 450);
}
function abrirBot() {
  $("bot-panel").classList.add("abierto");
  if (!botIniciado) {
    botIniciado = true;
    burbuja("¡Hola! Soy el asistente de Joyeria Galindo. ¿En qué te puedo ayudar?", "bot");
    opciones(opcionesBot());
  }
}
function cerrarBot() { $("bot-panel").classList.remove("abierto"); }

function opcionesBot() {
  return [
    { t: "Ver el catálogo", fn: function () {
        responder("Te llevo al catálogo. Usa los filtros y toca “Agregar al pedido”. Cuando termines, abre tu pedido para enviarlo por WhatsApp.",
          function () { setTimeout(function () {
            cerrarBot();
            if (PAGINA === "catalogo") { window.scrollTo({ top: 0, behavior: "smooth" }); }
            else { window.location.href = "catalogo.html"; }
          }, 1400); });
    } },
    { t: "Quiero algo personalizado", fn: function () {
        responder("Perfecto. Te llevo al formulario “Diseña tu pieza”: cuéntanos qué imaginas y te acompañamos por WhatsApp.",
          function () { setTimeout(function () {
            cerrarBot();
            if ($("personalizar")) { irA("personalizar"); }
            else { window.location.href = "index.html#personalizar"; }
          }, 1400); });
    } },
    { t: "¿Cómo compro?", fn: function () {
        responder("1) Agrega las piezas que te gusten a tu pedido.\n2) Abre tu pedido y toca “Finalizar por WhatsApp”.\n3) Se abre un chat con tu pedido ya escrito y un asesor te confirma disponibilidad, pago y entrega. Manejamos Addi y Sistecrédito.\n\nPara piezas a tu medida, usa el formulario “Diseña tu pieza”.");
    } },
    { t: "Horario y ubicación", fn: function () {
        responder("Horario: " + CONFIG.horario + "\nDirección: " + CONFIG.direccion);
    } },
    { t: "Hablar con un asesor", fn: function () {
        whatsapp("Hola Joyeria Galindo, quisiera hablar con un asesor.");
        responder("Abrí WhatsApp para que hables con un asesor. Si no se abrió, escríbenos al " + CONFIG.telefono + ".");
    } }
  ];
}
$("bot-open").addEventListener("click", abrirBot);
$("bot-close").addEventListener("click", cerrarBot);

/* ============================================================
   CLICS DE TODA LA PÁGINA (un solo "oyente" para todos los botones
   que se dibujan dinámicamente: miniaturas, fotos, agregar, filtros...)
   ============================================================ */
document.addEventListener("click", function (e) {
  // Miniatura: cambia la foto grande de esa tarjeta
  var t = e.target.closest(".thumb");
  if (t) {
    var media = t.closest(".media"), img = media.querySelector(".foto");
    if (img) { img.src = t.dataset.src; img.dataset.n = t.dataset.i; }
    media.querySelectorAll(".thumb").forEach(function (x) { x.classList.toggle("on", x === t); });
    return;
  }
  // Foto grande: abre el visor
  var f = e.target.closest(".foto");
  if (f) { abrirVisor(Number(f.closest(".card").dataset.id), Number(f.dataset.n || 0)); return; }
  // "Agregar al pedido"
  var b = e.target.closest(".btn-add");
  if (b) { agregar(Number(b.dataset.id)); return; }
  // Filtros del catálogo (botones)
  var ch = e.target.closest(".chip, .subchip");
  if (ch) { cambiarFiltro(ch.dataset.cat, ch.dataset.tag); return; }
  // Enlaces del menú y del pie que llevan a una categoría
  var a = e.target.closest("a[data-cat]");
  if (a) {
    menu(false); $("pie").classList.remove("open");
    if (PAGINA === "catalogo") {               // ya estamos en el catálogo: filtra sin recargar
      e.preventDefault();
      cambiarFiltro(a.dataset.cat, a.dataset.tag);
    }                                          // en el inicio: el enlace abre catalogo.html normalmente
    return;
  }
  if (e.target.closest("nav a")) menu(false);
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") { cerrarVisor(); panelCarrito(false); menu(false); cerrarBot(); $("pie").classList.remove("open"); }
  if ($("visor").classList.contains("abierto")) {
    if (e.key === "ArrowLeft") moverVisor(-1);
    if (e.key === "ArrowRight") moverVisor(1);
  }
});

/* ============================================================
   11. ARRANQUE: dibuja lo que corresponda a cada página
   ============================================================ */
leerFiltroURL();
dibujarCatalogo();
dibujarCategorias();
dibujarDestacados();
dibujarCarrito();

document.querySelectorAll("[data-cfg]").forEach(function (el) { el.textContent = CONFIG[el.dataset.cfg]; });

var reveals = document.querySelectorAll(".reveal");   // animación de entrada al hacer scroll
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  reveals.forEach(function (el) { io.observe(el); });
} else {
  reveals.forEach(function (el) { el.classList.add("visible"); });
}

})();

/* ============================================================
   datos.js  -  LO QUE MÁS VAS A EDITAR
   Aquí viven los datos de la tienda. La página los lee y se arma sola.
   Tiene 3 partes: CONFIG, MENU y PRODUCTOS.
   ============================================================ */

/* ---------- 1. CONFIG: datos de contacto (se cambian una sola vez) ---------- */
const CONFIG = {
  whatsapp:  "573115411820",                       // 57 = Colombia, sin espacios ni signos
  telefono:  "+57 311 541 1820",                   // como se ve en el pie de página
  horario:   "Lun a Sáb: 9:00 a.m. - 7:00 p.m.",   // CAMBIA por el horario real
  direccion: "Tu dirección aquí",                  // CAMBIA por la dirección real
  facebook:  "https://www.facebook.com/profile.php?id=61594991561558",
  instagram: "https://www.instagram.com/joyeriagalindomalaga/",
  tiktok:    "https://www.tiktok.com/@joyerhexwl1?_r=1&_t=ZS-9AVIpdvqvYb"
};

/* ---------- 2. MENU: categorías y sus subcategorías ----------
   De aquí salen solos: el menú de arriba, los filtros del catálogo,
   las tarjetas de categorías del inicio y los enlaces del pie.
     cat    -> nombre de la categoría
     icono  -> ícono de Font Awesome para la tarjeta del inicio
     subs   -> subcategorías (para relojes son las marcas)
   Cuando llegue una marca nueva, agrégala a la lista "subs" de Relojes,
   y en cada reloj ponla en "tags" EXACTAMENTE igual escrita. */
const MENU = [
  { cat: "Cadenas",  icono: "fa-link",  subs: ["Oro italiano", "Oro nacional"] },
  { cat: "Anillos",  icono: "fa-ring",  subs: ["Oro blanco", "Oro rosado"] },
  { cat: "Pulseras", icono: "fa-gem",   subs: ["10 K", "14 K", "18 K"] },
  { cat: "Relojes",  icono: "fa-clock", subs: ["Giovanni Valentino", "Di Mario", "Yess"] }
];

/* ---------- 3. PRODUCTOS ----------
   Cada producto es un bloque { ... } separado por coma.
     id         -> número único (no repetir)
     nombre     -> como se ve en la tarjeta y en el pedido de WhatsApp
     cat        -> debe ser una de las categorías de MENU
     tags       -> la subcategoría o marca, escrita IGUAL que en MENU
     detalle    -> textos cortos bajo la foto, por ejemplo ["Sapphire", "Dama"]
     precio     -> solo número en pesos, sin puntos ni $. Con null dice "Consultar precio"
     fotos      -> lista de fotos; la primera es la principal
     destacado  -> (opcional) true = aparece en "Piezas destacadas" del INICIO.
                   Ojo: en el inicio solo salen joyas, los relojes no.

   Ejemplo de una cadena destacada (cópialo y cámbialo):
   { id: 100, nombre: "Cadena Eslabón Cubano", cat: "Cadenas", tags: ["Oro italiano"],
     detalle: ["Oro 18 K"], precio: 2500000, fotos: ["fotos/cadenas/cubano-1.jpg"], destacado: true },
   ---------------------------------------------------------- */
const PRODUCTOS = [
  { id: 1, nombre: "Giovanni Valentino 8485SRS-M (1)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire"], precio: 949000,
    fotos: ["fotos/giovanni-valentino/8485srs-m-1-solo.jpg", "fotos/giovanni-valentino/8485srs-m-1-caja.jpg"] },
  { id: 2, nombre: "Giovanni Valentino 8485SRS-M (2)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire"], precio: 949000,
    fotos: ["fotos/giovanni-valentino/8485srs-m-2-solo.jpg", "fotos/giovanni-valentino/8485srs-m-2-caja.jpg"] },
  { id: 3, nombre: "Giovanni Valentino 8485SRS-M (3)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire"], precio: 949000,
    fotos: ["fotos/giovanni-valentino/8485srs-m-3-solo.jpg", "fotos/giovanni-valentino/8485srs-m-3-caja.jpg"] },
  { id: 4, nombre: "Giovanni Valentino 8485SRS-M (4)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire"], precio: 949000,
    fotos: ["fotos/giovanni-valentino/8485srs-m-4-solo.jpg", "fotos/giovanni-valentino/8485srs-m-4-caja.jpg"] },
  { id: 5, nombre: "Giovanni Valentino 8485SRS-M (5)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire"], precio: 949000,
    fotos: ["fotos/giovanni-valentino/8485srs-m-5-solo.jpg", "fotos/giovanni-valentino/8485srs-m-5-caja.jpg"] },
  { id: 6, nombre: "Giovanni Valentino 8485SRS-M (6)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire"], precio: 949000,
    fotos: ["fotos/giovanni-valentino/8485srs-m-6-solo.jpg", "fotos/giovanni-valentino/8485srs-m-6-caja.jpg"] },
  { id: 7, nombre: "Giovanni Valentino 810SRS-M", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Quartz"], precio: 1049900,
    fotos: ["fotos/giovanni-valentino/810srs-m-solo.jpg", "fotos/giovanni-valentino/810srs-m-caja.jpg"] },
  { id: 8, nombre: "Giovanni Valentino 7210SRS-M", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire"], precio: 1049900,
    fotos: ["fotos/giovanni-valentino/7210srs-m-solo.jpg", "fotos/giovanni-valentino/7210srs-m-caja.jpg"] },
  { id: 9, nombre: "Giovanni Valentino 8485SRS-L (1)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire", "Dama"], precio: 1049900,
    fotos: ["fotos/giovanni-valentino/8485srs-l-1-solo.jpg", "fotos/giovanni-valentino/8485srs-l-1-caja.jpg"] },
  { id: 10, nombre: "Giovanni Valentino 8485SRS-L (2)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire", "Dama"], precio: 1049900,
    fotos: ["fotos/giovanni-valentino/8485srs-l-2-solo.jpg", "fotos/giovanni-valentino/8485srs-l-2-caja.jpg"] },
  { id: 11, nombre: "Giovanni Valentino 8485SRS-L (3)", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire", "Dama"], precio: 1049900,
    fotos: ["fotos/giovanni-valentino/8485srs-l-3-solo.jpg", "fotos/giovanni-valentino/8485srs-l-3-caja.jpg"] },
  { id: 12, nombre: "Giovanni Valentino S3701M", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Quartz", "Dama"], precio: 549900,
    fotos: ["fotos/giovanni-valentino/s3701m-solo.jpg", "fotos/giovanni-valentino/s3701m-caja.jpg"] },
  { id: 13, nombre: "Giovanni Valentino S3827M", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire", "Dama"], precio: 749900,
    fotos: ["fotos/giovanni-valentino/s3827m-solo.jpg", "fotos/giovanni-valentino/s3827m-caja.jpg"] },
  { id: 14, nombre: "Giovanni Valentino TS505", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire", "Dama"], precio: 599900,
    fotos: ["fotos/giovanni-valentino/ts505-solo.jpg", "fotos/giovanni-valentino/ts505-caja.jpg"] },
  { id: 15, nombre: "Giovanni Valentino 7757SSL", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire", "Dama"], precio: 549900,
    fotos: ["fotos/giovanni-valentino/7757ssl-solo.jpg", "fotos/giovanni-valentino/7757ssl-caja.jpg"] },
  { id: 16, nombre: "Giovanni Valentino 7045STSL", cat: "Relojes", tags: ["Giovanni Valentino"], detalle: ["Sapphire", "Dama"], precio: 749900,
    fotos: ["fotos/giovanni-valentino/7045stsl-solo.jpg", "fotos/giovanni-valentino/7045stsl-caja.jpg"] },
  { id: 17, nombre: "Di Mario 250170G", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1499900,
    fotos: ["fotos/di-mario/250170g-solo.jpg", "fotos/di-mario/250170g-caja.jpg"] },
  { id: 18, nombre: "Di Mario FC1615 (1)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 899900,
    fotos: ["fotos/di-mario/fc1615-solo.jpg", "fotos/di-mario/fc1615-caja.jpg"] },
  { id: 19, nombre: "Di Mario FC1502", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 799900,
    fotos: ["fotos/di-mario/fc1502-solo.jpg"] },
  { id: 20, nombre: "Di Mario FM5500", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 849900,
    fotos: ["fotos/di-mario/fm5500-solo.jpg", "fotos/di-mario/fm5500-caja.jpg"] },
  { id: 21, nombre: "Di Mario FG1515 (1)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 649900,
    fotos: ["fotos/di-mario/fg1515-1-solo.jpg", "fotos/di-mario/fg1515-1-caja.jpg"] },
  { id: 22, nombre: "Di Mario FA9315", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 999900,
    fotos: ["fotos/di-mario/fa9315-solo.jpg", "fotos/di-mario/fa9315-caja.jpg"] },
  { id: 23, nombre: "Di Mario FG1510", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: null,
    fotos: ["fotos/di-mario/fg1510-solo.jpg", "fotos/di-mario/fg1510-caja.jpg"] },
  { id: 24, nombre: "Di Mario ZE1023 (1)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1099900,
    fotos: ["fotos/di-mario/ze1023-1-solo.jpg", "fotos/di-mario/ze1023-1-caja.jpg"] },
  { id: 25, nombre: "Di Mario CS0180G", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1549900,
    fotos: ["fotos/di-mario/cs0180g-solo.jpg", "fotos/di-mario/cs0180g-caja.jpg"] },
  { id: 26, nombre: "Di Mario FA9509", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: null,
    fotos: ["fotos/di-mario/fa9509-solo.jpg", "fotos/di-mario/fa9509-caja.jpg"] },
  { id: 27, nombre: "Di Mario ZE1023 (2)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1099900,
    fotos: ["fotos/di-mario/ze1023-2-solo.jpg", "fotos/di-mario/ze1023-2-caja.jpg"] },
  { id: 28, nombre: "Di Mario ZG4179", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1099900,
    fotos: ["fotos/di-mario/zg4179-solo.jpg"] },
  { id: 29, nombre: "Di Mario ZF1116", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 849900,
    fotos: ["fotos/di-mario/zf1116-solo.jpg", "fotos/di-mario/zf1116-caja.jpg"] },
  { id: 30, nombre: "Di Mario FC0520", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 649900,
    fotos: ["fotos/di-mario/fc0520-solo.jpg", "fotos/di-mario/fc0520-caja.jpg"] },
  { id: 31, nombre: "Di Mario ZS0170G", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1549900,
    fotos: ["fotos/di-mario/zs0170g-solo.jpg", "fotos/di-mario/zs0170g-caja.jpg"] },
  { id: 32, nombre: "Di Mario ZE1742", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1099900,
    fotos: ["fotos/di-mario/ze1742-solo.jpg", "fotos/di-mario/ze1742-caja.jpg"] },
  { id: 33, nombre: "Di Mario FA9323", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 1099900,
    fotos: ["fotos/di-mario/fa9323-solo.jpg", "fotos/di-mario/fa9323-caja.jpg"] },
  { id: 34, nombre: "Di Mario FG1515 (2)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire"], precio: 649900,
    fotos: ["fotos/di-mario/fg1515-2-solo.jpg", "fotos/di-mario/fg1515-2-caja.jpg"] },
  { id: 35, nombre: "Di Mario ZE1168", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1049900,
    fotos: ["fotos/di-mario/ze1168-solo.jpg", "fotos/di-mario/ze1168-caja.jpg"] },
  { id: 36, nombre: "Di Mario ZR0120G", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1599900,
    fotos: ["fotos/di-mario/zr0120g-solo.jpg", "fotos/di-mario/zr0120g-caja.jpg"] },
  { id: 37, nombre: "Di Mario ZS0110G", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1549900,
    fotos: ["fotos/di-mario/zs0110g-solo.jpg", "fotos/di-mario/zs0110g-caja.jpg"] },
  { id: 38, nombre: "Di Mario FC1505", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 899900,
    fotos: ["fotos/di-mario/fc1505-solo.jpg", "fotos/di-mario/fc1505-caja.jpg"] },
  { id: 39, nombre: "Di Mario FG0602", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 749900,
    fotos: ["fotos/di-mario/fg0602-solo.jpg", "fotos/di-mario/fg0602-caja.jpg"] },
  { id: 40, nombre: "Di Mario FC1615 (2)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 849900,
    fotos: ["fotos/di-mario/fc1615-2-solo.jpg", "fotos/di-mario/fc1615-2-caja.jpg"] },
  { id: 41, nombre: "Di Mario ZL0222 (1)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 1049900,
    fotos: ["fotos/di-mario/zl0222-1-solo.jpg", "fotos/di-mario/zl0222-1-caja.jpg"] },
  { id: 42, nombre: "Di Mario ZL0222 (2)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 999900,
    fotos: ["fotos/di-mario/zl0222-2-solo.jpg", "fotos/di-mario/zl0222-2-caja.jpg"] },
  { id: 43, nombre: "Di Mario ZF1007", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1049900,
    fotos: ["fotos/di-mario/zf1007-solo.jpg", "fotos/di-mario/zf1007-caja.jpg"] },
  { id: 44, nombre: "Di Mario GM4105", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1049900,
    fotos: ["fotos/di-mario/gm4105-solo.jpg", "fotos/di-mario/gm4105-caja.jpg"] },
  { id: 45, nombre: "Di Mario ZE1171G (1)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1549900,
    fotos: ["fotos/di-mario/ze1171g-1-solo.jpg", "fotos/di-mario/ze1171g-1-caja.jpg"] },
  { id: 46, nombre: "Di Mario FC2555", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 649900,
    fotos: ["fotos/di-mario/fc2555-solo.jpg", "fotos/di-mario/fc2555-caja.jpg"] },
  { id: 47, nombre: "Di Mario FG1503", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 649900,
    fotos: ["fotos/di-mario/fg1503-solo.jpg", "fotos/di-mario/fg1503-caja.jpg"] },
  { id: 48, nombre: "Di Mario ZE0153 (1)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1049900,
    fotos: ["fotos/di-mario/ze0153-1-solo.jpg", "fotos/di-mario/ze0153-1-caja.jpg"] },
  { id: 49, nombre: "Di Mario ZE0153 (2)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1049900,
    fotos: ["fotos/di-mario/ze0153-2-solo.jpg", "fotos/di-mario/ze0153-2-caja.jpg"] },
  { id: 50, nombre: "Di Mario ZE1171G (2)", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1549900,
    fotos: ["fotos/di-mario/ze1171g-2-solo.jpg", "fotos/di-mario/ze1171g-2-caja.jpg"] },
  { id: 51, nombre: "Di Mario TS5130G-S", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1599900,
    fotos: ["fotos/di-mario/ts5130g-s-solo.jpg", "fotos/di-mario/ts5130g-s-caja.jpg"] },
  { id: 52, nombre: "Di Mario ZE1300", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 649900,
    fotos: ["fotos/di-mario/ze1300-solo.jpg", "fotos/di-mario/ze1300-caja.jpg"] },
  { id: 53, nombre: "Di Mario ZE1169", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Hombre"], precio: 1049900,
    fotos: ["fotos/di-mario/ze1169-solo.jpg", "fotos/di-mario/ze1169-caja.jpg"] },
  { id: 54, nombre: "Di Mario TS5130L-S", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 1599900,
    fotos: ["fotos/di-mario/ts5130l-s-solo.jpg", "fotos/di-mario/ts5130l-s-caja.jpg"] },
  { id: 55, nombre: "Di Mario CS5150G-S", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 1599900,
    fotos: ["fotos/di-mario/cs5150g-s-solo.jpg", "fotos/di-mario/cs5150g-s-caja.jpg"] },
  { id: 56, nombre: "Di Mario FG1507", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 649900,
    fotos: ["fotos/di-mario/fg1507-solo.jpg", "fotos/di-mario/fg1507-caja.jpg"] },
  { id: 57, nombre: "Di Mario CS5150LS", cat: "Relojes", tags: ["Di Mario"], detalle: ["Sapphire", "Dama"], precio: 1549900,
    fotos: ["fotos/di-mario/cs5150ls-solo.jpg", "fotos/di-mario/cs5150ls-caja.jpg"] },
  { id: 58, nombre: "Yess YPZ", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 210000,
    fotos: ["fotos/yess-web/ypz-solo.jpg", "fotos/yess-web/ypz-caja.jpg"] },
  { id: 59, nombre: "Yess SMT241019", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 349900,
    fotos: ["fotos/yess-web/smt241019-solo.jpg", "fotos/yess-web/smt241019-caja.jpg"] },
  { id: 60, nombre: "Yess Y24076G", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 269900,
    fotos: ["fotos/yess-web/y24076g-solo.jpg", "fotos/yess-web/y24076g-caja.jpg"] },
  { id: 61, nombre: "Yess Y23021", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 269900,
    fotos: ["fotos/yess-web/y23021-solo.jpg", "fotos/yess-web/y23021-caja.jpg"] },
  { id: 62, nombre: "Yess S194905", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 299900,
    fotos: ["fotos/yess-web/s194905-solo.jpg", "fotos/yess-web/s194905-caja.jpg"] },
  { id: 63, nombre: "Yess Y23055", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 349900,
    fotos: ["fotos/yess-web/y23055-solo.jpg", "fotos/yess-web/y23055-caja.jpg"] },
  { id: 64, nombre: "Yess S1021", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 199900,
    fotos: ["fotos/yess-web/s1021-solo.jpg", "fotos/yess-web/s1021-caja.jpg"] },
  { id: 65, nombre: "Yess 1221G", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 249900,
    fotos: ["fotos/yess-web/1221g-solo.jpg", "fotos/yess-web/1221g-caja.jpg"] },
  { id: 66, nombre: "Yess SMT230902 (1)", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 349900,
    fotos: ["fotos/yess-web/smt230902-1-solo.jpg", "fotos/yess-web/smt230902-1-caja.jpg"] },
  { id: 67, nombre: "Yess SM19909", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 179900,
    fotos: ["fotos/yess-web/sm19909-solo.jpg", "fotos/yess-web/sm19909-caja.jpg"] },
  { id: 68, nombre: "Yess S20145A", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 299900,
    fotos: ["fotos/yess-web/s20145a-solo.jpg", "fotos/yess-web/s20145a-caja.jpg"] },
  { id: 69, nombre: "Yess Y23066", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 349900,
    fotos: ["fotos/yess-web/y23066-solo.jpg", "fotos/yess-web/y23066-caja.jpg"] },
  { id: 70, nombre: "Yess 1204L", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 249900,
    fotos: ["fotos/yess-web/1204l-solo.jpg", "fotos/yess-web/1204l-caja.jpg"] },
  { id: 71, nombre: "Yess SMT230902 (2)", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 349900,
    fotos: ["fotos/yess-web/smt230902-2-solo.jpg", "fotos/yess-web/smt230902-2-caja.jpg"] },
  { id: 72, nombre: "Yess Y24072", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 349900,
    fotos: ["fotos/yess-web/y24072-solo.jpg", "fotos/yess-web/y24072-caja.jpg"] },
  { id: 73, nombre: "Yess SMT230908", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 249900,
    fotos: ["fotos/yess-web/smt230908-solo.jpg", "fotos/yess-web/smt230908-caja.jpg"] },
  { id: 74, nombre: "Yess EA3245", cat: "Relojes", tags: ["Yess"], detalle: [], precio: 299900,
    fotos: ["fotos/yess-web/ea3245-solo.jpg", "fotos/yess-web/ea3245-caja.jpg"] }
];

/* Rellena lo que falte, para que ningún producto rompa la página */
PRODUCTOS.forEach(function (p) {
  p.tags = p.tags || [];
  p.fotos = p.fotos || [];
  p.detalle = p.detalle || [];
});

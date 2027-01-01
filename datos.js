// ═════════════════════════════════════════════════════════════════════
// DATOS DEL MES · Consultor de Garantía Extendida (Ripley Atocongo)
// Aquí va todo lo que cambia cada mes: tasas, códigos de Extra Garantía y
// cupones, cupones de la tienda virtual y promociones.
// index.html carga este archivo antes que la app. Al cambiar algo aquí, sube
// también la versión de sw.js para que los celulares reciban el aviso.
// ═════════════════════════════════════════════════════════════════════

// ── FECHA DE VIGENCIA DE LAS TASAS ── actualízala cada vez que cambien las tarifas
const TASAS_HASTA = '2026-12-31'; // último día (AAAA-MM-DD). Al pasar esa fecha, Calcular avisa que hay que confirmar las nuevas

const cats = {
  tv: { n:"TV Video", grupos:[
    { tipo:"Reparación", planes:[
      {l:"1 año",t:0.17,d:0,bc:[{titulo:"EG Reparación 1 año",cod:"2018225079877"}]},
      {l:"2 años",t:0.21,d:0.05,bc:[{titulo:"EG Reparación 2 años",cod:"2018225079884"},{titulo:"Cupón 5% TV",cod:"9637590414538"}]},
      {l:"3 años",t:0.27,d:0.05,bc:[{titulo:"EG Reparación 3 años",cod:"2018225079891"},{titulo:"Cupón 5% TV",cod:"9637590414538"}]},
      {l:"4 años",t:0.33,d:0.10,bc:[{titulo:"EG Reparación 4 años",cod:"2018225079907"},{titulo:"Cupón 10% TV",cod:"8523177960356"}]},
      {l:"5 años",t:0.34,d:0.10,bc:[{titulo:"EG Reparación 5 años",cod:"2018319357331"},{titulo:"Cupón 10% TV",cod:"8523177960356"}]}
    ]},
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.35,d:0.10,bc:[{titulo:"EG Reemplazo 1 año",cod:"2018225079853"},{titulo:"Cupón 10% TV",cod:"8523177960356"}]},
      {l:"2 años",t:0.45,d:0.10,bc:[{titulo:"EG Reemplazo 2 años",cod:"2018225079860"},{titulo:"Cupón 10% TV",cod:"8523177960356"}]}
    ]},
  ]},
  audio: { n:"Audio", grupos:[
    { tipo:"Reemplazo", planes:[
      // Cupón 5% Audio: productos de más de S/ 999, en los planes de 2, 3 y 4 años (estuvo en pausa del 29 al 30/12/2026).
      // Para pausarlo: en esos 3 planes  d:0  sin minCupon, y quita de bc  {titulo:"Cupón 5% Audio",cod:"2025010387413"}
      {l:"1 año",t:0.12,d:0,bc:[{titulo:"EG Reemplazo 1 año",cod:"2018225079136"}]},
      {l:"2 años",t:0.13,d:0.05,minCupon:999,bc:[{titulo:"EG Reemplazo 2 años",cod:"2018225079143"},{titulo:"Cupón 5% Audio",cod:"2025010387413"}]},
      {l:"3 años",t:0.16,d:0.05,minCupon:999,bc:[{titulo:"EG Reemplazo 3 años",cod:"2018225079150"},{titulo:"Cupón 5% Audio",cod:"2025010387413"}]},
      {l:"4 años",t:0.19,d:0.05,minCupon:999,bc:[{titulo:"EG Reemplazo 4 años",cod:"2018225079167"},{titulo:"Cupón 5% Audio",cod:"2025010387413"}]}
    ]},
  ]},
  computo: { n:"Cómputo", grupos:[
    { tipo:"Reparación", planes:[
      {l:"1 año",t:0.17,d:0,bc:[{titulo:"EG Reparación 1 año",cod:"2004225079474"}]},
      {l:"2 años",t:0.25,d:0.05,bc:[{titulo:"EG Reparación 2 años",cod:"2004225079481"},{titulo:"Cupón 5% Cómputo",cod:"4567080579629"}]},
      {l:"3 años",t:0.28,d:0.05,bc:[{titulo:"EG Reparación 3 años",cod:"2004225079498"},{titulo:"Cupón 5% Cómputo",cod:"4567080579629"}]},
      {l:"4 años",t:0.33,d:0.10,bc:[{titulo:"EG Reparación 4 años",cod:"2004225079504"},{titulo:"Cupón 10% Cómputo",cod:"1239884110867"}]},
      {l:"5 años",t:0.34,d:0.10,bc:[{titulo:"EG 5 años",cod:"2004319478770"},{titulo:"Cupón 10% Cómputo",cod:"1239884110867"}]}
    ]},
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.45,d:0.10,bc:[{titulo:"EG Reemplazo 1 año",cod:"2004225079450"},{titulo:"Cupón 10% Cómputo",cod:"1239884110867"}]},
      {l:"2 años",t:0.66,d:0.10,bc:[{titulo:"EG Reemplazo 2 años",cod:"2004225079467"},{titulo:"Cupón 10% Cómputo",cod:"1239884110867"}]}
    ]},
  ]},
  consolas: { n:"Videojuegos / Consolas", grupos:[
    { tipo:"Reparación", planes:[
      {l:"1 año",t:0.11,d:0,bc:[{titulo:"EG Reparación 1 año",cod:"2031225080025"}]},
      {l:"2 años",t:0.12,d:0,bc:[{titulo:"EG Reparación 2 años",cod:"2031225080032"}]},
      {l:"3 años",t:0.14,d:0,bc:[{titulo:"EG Reparación 3 años",cod:"2031225080049"}]},
      {l:"4 años",t:0.17,d:0,bc:[{titulo:"EG Reparación 4 años",cod:"2031225080056"}]}
    ]},
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.21,d:0,bc:[{titulo:"EG Reemplazo 1 año",cod:"2031225079975"}]},
      {l:"2 años",t:0.23,d:0,bc:[{titulo:"EG Reemplazo 2 años",cod:"2031225079982"}]},
      {l:"3 años",t:0.31,d:0,bc:[{titulo:"EG Reemplazo 3 años",cod:"2031225079999"}]},
      {l:"4 años",t:0.34,d:0,bc:[{titulo:"EG Reemplazo 4 años",cod:"2031225080018"}]}
    ]},
  ]},
  lineablanca: { n:"Línea Blanca", grupos:[
    { tipo:"Reparación", planes:[
      {l:"1 año",t:0.10,d:0,bc:[{titulo:"EG Reparación 1 año",cod:"2003225079750"}]},
      {l:"2 años",t:0.13,d:0.05,bc:[{titulo:"EG Reparación 2 años",cod:"2003225079767"},{titulo:"Cupón 5% Línea Blanca",cod:"7414967830090"}]},
      {l:"3 años",t:0.19,d:0.05,bc:[{titulo:"EG Reparación 3 años",cod:"2003225079774"},{titulo:"Cupón 5% Línea Blanca",cod:"7414967830090"}]},
      {l:"4 años",t:0.24,d:0.10,bc:[{titulo:"EG Reparación 4 años",cod:"2003225079781"},{titulo:"Cupón 10% Línea Blanca",cod:"7891677257889"}]},
      {l:"5 años",t:0.25,d:0.10,bc:[{titulo:"EG Reparación 5 años",cod:"2003319355562"},{titulo:"Cupón 10% Línea Blanca",cod:"7891677257889"}]}
    ]},
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.26,d:0.10,bc:[{titulo:"EG Reemplazo 1 año",cod:"2003225079736"},{titulo:"Cupón 10% Línea Blanca",cod:"7891677257889"}]},
      {l:"2 años",t:0.31,d:0.10,bc:[{titulo:"EG Reemplazo 2 años",cod:"2003225079743"},{titulo:"Cupón 10% Línea Blanca",cod:"7891677257889"}]}
    ]},
  ]},
  electro: { n:"Electrodomésticos", grupos:[
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.14,d:0,bc:[{titulo:"EG Reemplazo 1 año",cod:"2019225079331"}]},
      {l:"2 años",t:0.16,d:0.05,bc:[{titulo:"EG Reemplazo 2 años",cod:"2019225079348"},{titulo:"Cupón 5% Electro",cod:"7530355317094"}]},
      {l:"3 años",t:0.20,d:0.07,bc:[{titulo:"EG Reemplazo 3 años",cod:"2019225079355"},{titulo:"Cupón 7% Electro",cod:"9511208813046"}]},
      {l:"4 años",t:0.21,d:0.07,bc:[{titulo:"EG Reemplazo 4 años",cod:"2019225079362"},{titulo:"Cupón 7% Electro",cod:"9511208813046"}]}
    ]},
  ]},
  cuidado: { n:"Cuidado Personal", grupos:[
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.13,d:0,bc:[{titulo:"EG Reemplazo 1 año",cod:"2019225079218"}]},
      {l:"2 años",t:0.14,d:0,bc:[{titulo:"EG Reemplazo 2 años",cod:"2019225079225"}]},
      {l:"3 años",t:0.15,d:0.05,minCupon:200,bc:[{titulo:"EG Reemplazo 3 años",cod:"2019225079232"},{titulo:"Cupón 5% Cuidado Personal",cod:"3575621292655"}]},
      {l:"4 años",t:0.16,d:0.07,minCupon:200,bc:[{titulo:"EG Reemplazo 4 años",cod:"2019225079249"},{titulo:"Cupón 7% Cuidado Personal",cod:"8421473450215"}]}
    ]},
  ]},
  electronicamenor: { n:"Electrónica Menor", grupos:[
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.13,d:0,bc:[{titulo:"EG Reemplazo 1 año",cod:"2065224972548"}]},
      {l:"2 años",t:0.14,d:0,bc:[{titulo:"EG Reemplazo 2 años",cod:"2065224972562"}]},
      {l:"3 años",t:0.16,d:0,bc:[{titulo:"EG Reemplazo 3 años",cod:"2065224972586"}]},
      {l:"4 años",t:0.18,d:0,bc:[{titulo:"EG Reemplazo 4 años",cod:"2065225080310"}]}
    ]},
  ]},
  telefonia: { n:"Telefonía Móvil", grupos:[
    { tipo:"Reemplazo", planes:[
      {l:"1 año",t:0.18,d:0,maxEG:1275,bc:[{titulo:"Reemplazo 1 año",cod:"2065349559624"}]},
      {l:"2 años",t:0.20,d:0,maxEG:1445,bc:[{titulo:"Reemplazo 2 años",cod:"2065349559631"}]}
    ]},
    { tipo:"Daño Accidental", planes:[
      {l:"1 año",t:0.22,d:0,maxEG:1615,bc:[{titulo:"Daño Accidental 1 año",cod:"2065225079413"}]},
      {l:"2 años",t:0.25,d:0,maxEG:2125,bc:[{titulo:"Daño Accidental 2 años",cod:"2065225079420"}]}
    ]},
  ]},
};

// ── CUPONES TIENDA VIRTUAL ──
var CUPONES_WEB = [
  {g:'Línea Blanca', cls:'vc-lb', dpto:'LINEA BLANCA', items:[
    {desc:'Reparación 3 años', cod:'LBREP3', dscto:'5%', tasa:'19%'},
    {desc:'Reparación 4 años', cod:'LBREP5', dscto:'10%', tasa:'24%'},
    {desc:'Reparación 5 años', cod:'LBREP5', dscto:'10%', tasa:'25%'}
  ]},
  {g:'TV Video', cls:'vc-tv', dpto:'TV-VIDEO', items:[
    {desc:'Reparación 3 años', cod:'TVREP3', dscto:'5%', tasa:'27%'},
    {desc:'Reparación 4 años', cod:'TVREP5', dscto:'10%', tasa:'33%'},
    {desc:'Reparación 5 años', cod:'TVREP5', dscto:'10%', tasa:'34%'}
  ]},
  {g:'Electrodomésticos', cls:'vc-pd', dpto:'ELECTRODOMESTICOS', items:[
    {desc:'Reemplazo 3 años', cod:'PEDREP3', dscto:'7%', tasa:'20%'},
    {desc:'Reemplazo 4 años', cod:'PEDREP4', dscto:'7%', tasa:'21%'}
  ]},
  {g:'Cómputo', cls:'vc-cp', dpto:'COMPUTACION', items:[
    {desc:'Reparación 3 años', cod:'COMPREP3', dscto:'5%', tasa:'28%'},
    {desc:'Reparación 4 años', cod:'COMPREP5', dscto:'10%', tasa:'33%'},
    {desc:'Reparación 5 años', cod:'COMPREP5', dscto:'10%', tasa:'34%'}
  ]}
];

// ═══ Promociones con Extra Garantía (se actualizan cada mes) ═══
var PROMOS_TITULO = 'Promocionales Extra Garantía';   // título de la tarjeta de promocionales del inicio
// Formato: { nombre:'Audífonos HAVIT', precio:9.90, antes:129.90, desde:'2026-11-01', hasta:'2026-11-30',
//            codigos:{ audio:'2044373316991' }, minAnios:0, cond:'' }
//          Si aún no hay precio, deja fuera precio/antes: se muestra "Precio en caja". precio: 0 = "Gratis".
//          planes: { 'Reparación': [1, 2], 'Reemplazo': [1] } → solo aparece con esos planes.
//          minPrecio: 999 → solo aparece si el producto cuesta S/999 o más.
//          egMayorA: 280 → solo aparece si la Extra Garantía cuesta más de S/280.
// Fotos de los promocionales: archivos en img/pr/ (JPG de unos 240 px). Para sumar una: guarda el archivo como
// img/pr/<nombre>-<8 letras de su huella>.jpg, agrégalo aquí y en la lista FOTOS de sw.js (así funciona sin señal).
var PR_FOTO = {
  tws: 'img/pr/tws-aba69274.jpg',
  sk801: 'img/pr/sk801-1ffd1dcc.jpg',
  cargador: 'img/pr/cargador-299bf79c.jpg',
  h633: 'img/pr/h633-f5fa99bd.jpg',
  watch: 'img/pr/watch-0f7ab213.jpg',
  sk907: 'img/pr/sk907-90019875.jpg',
  combo: 'img/pr/combo-2507b783.jpg',
  blackfryer: 'img/pr/blackfryer-bc89a52b.jpg',
  aspiradora: 'img/pr/aspiradora-5788c8b2.jpg',
  kplus: 'img/pr/kplus-7b8147ff.jpg',
  kstd: 'img/pr/kstd-ad669ac3.jpg',
  monitor: 'img/pr/monitor-ee7d6b0f.jpg',
  bitdef: 'img/pr/bitdef-55df59f5.jpg',
  office: 'img/pr/office-45098345.jpg',
  bancada: 'img/pr/bancada-745844ef.jpg',
  grill: 'img/pr/grill-2cc0b396.jpg',
  rack: 'img/pr/rack-de6d65aa.jpg',
  blanco: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAF0lEQVR4XmP8//8/AzbAhFWUgWGQSgAAVtQDDc7bz2EAAAAASUVORK5CYII=',   // fondo blanco mientras no haya foto
  hervidor: 'img/pr/hervidor-77c1ef46.jpg',
  licuadora: 'img/pr/licuadora-3728e0c4.jpg',
  proy: 'img/pr/proy-7862de16.jpg'
};
var PROMOS_EG = [
  // HAVIT · vigente hasta el 31/12/2026 (stock promocionales 08.11) · desde 1 año de Extra Garantía · no acumulables · hasta agotar stock
  { nombre: 'Audífonos inalámbricos HAVIT Life 04T', precio: 9.90, antes: 129.90, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.tws,
    codigos: { audio: '2018374317639', tv: '2018374317639', computo: '2018374317639', telefonia: '2018374317639', electronicamenor: '2044373317035', lineablanca: '2044373317035' } },
  { nombre: 'Parlante portátil HAVIT SK801BT', precio: 9.99, antes: 99.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.sk801,
    codigos: { electro: '2019374317575', computo: '2019374317575', audio: '2044373317004', telefonia: '2044373317004' } },   // SKU 37431757 (electro/cómputo): código armado, verificar con etiqueta
  { nombre: 'Cargador rápido HAVIT ST972 Pro', precio: 5.90, antes: 59.90, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.cargador,
    codigos: { telefonia: '2065374318821', computo: '2044373317042' } },
  { nombre: 'Audífonos HAVIT H633BT', precio: 9.90, antes: 149.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.h633,
    codigos: { telefonia: '2065374317558', computo: '2044373316991' } },
  { nombre: 'Smartwatch HAVIT M9068', precio: 39.90, antes: 299.90, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.watch,
    codigos: { tv: '2018374318841', telefonia: '2044373317059' } },
  { nombre: 'Parlante HAVIT SK907BT', precio: 69.90, antes: 359.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.sk907,
    codigos: { tv: '2018374317592', lineablanca: '2044373317011' } },
  { nombre: 'Combo HAVIT parlante + audífonos', precio: 89.90, antes: 429.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.combo,
    codigos: { tv: '2018374317615', lineablanca: '2044373317028' } },
  { nombre: 'Proyector HAVIT PJ221-US', precio: 79.90, antes: 429.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.proy,
    codigos: { computo: '2044373317066', lineablanca: '2044373317066', consolas: '2031374318864', tv: '2031374318864', telefonia: '2031374318864' } },
  // Línea Blanca · noviembre 2026 · gratis según el plan
  { nombre: 'Hervidor Practika', precio: 0, desde: '2026-11-04', hasta: '2026-12-31',   // reactivado en diciembre
    planes: { 'Reparación': [1, 2] }, cond: 'Con planes Reparación 1 y 2 años.',
    foto: PR_FOTO.hervidor,
    codigos: { lineablanca: '2003376208061' } },
  { nombre: 'Licuadora portátil Taurus', precio: 0, desde: '2026-11-04', hasta: '2026-12-31',
    planes: { 'Reparación': [3, 4, 5], 'Reemplazo': [1, 2] }, minPrecio: 999, cond: 'Productos desde S/999. Planes Reparación 3, 4 y 5 años. Planes Reemplazo 1 y 2 años.',
    foto: PR_FOTO.licuadora,
    codigos: { lineablanca: '2003376204827' } },
  { nombre: 'Aspiradora Electrolux', precio: 0, desde: '2026-11-04', hasta: '2026-12-31',
    planes: { 'Reparación': [3, 4, 5], 'Reemplazo': [1, 2] }, minPrecio: 999, cond: 'Productos desde S/999. Planes Reparación 3, 4 y 5 años. Planes Reemplazo 1 y 2 años.',
    foto: PR_FOTO.aspiradora,
    codigos: { lineablanca: '2003376204810' } },
  // v4.58 · Excel PROMOCIONALES DICIEMBRE: freidora de aire (DPC 107002, 25/11 al 31/12)
  { nombre: 'Freidora de aire Black Fryer', precio: 49.00, desde: '2026-11-25', hasta: '2026-12-31',
    planes: { 'Reparación': [3, 4, 5], 'Reemplazo': [1, 2] }, minPrecio: 999, cond: 'Productos desde S/999. Planes Reparación 3, 4 y 5 años. Planes Reemplazo 1 y 2 años.',
    foto: PR_FOTO.blackfryer,
    codigos: { lineablanca: '2003379333289' } },
  // Cómputo · vigentes hasta el 31/12 según Excel PROMOCIONALES DICIEMBRE
  { nombre: 'MS Office 365 1 año', precio: 79.99, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.office,
    codigos: { computo: '2004359497632' } },
  { nombre: 'Antivirus Kaspersky Standard', precio: 49.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.kstd,
    codigos: { computo: '2004377060450' } },
  { nombre: 'Antivirus Kaspersky Plus 3 dispositivos 1 año', precio: 89.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.kplus,
    codigos: { computo: '2004377060467' } },
  // Bitdefender gratis (DPC 87383): no aplica en Atocongo según el Excel de diciembre → no se muestra
  { nombre: 'Monitor portátil Lit', precio: 19.90, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.monitor,
    codigos: { computo: '2004368959107' } },
  // TV · todos vigentes hasta el 31/12 según Excel PROMOCIONALES DICIEMBRE
  // Rack con brazo Ecotek (2018359052128): retirado el 22/12/2026 a pedido de Kevin
  { nombre: 'Grill parrilla Thomas', precio: 29.90, desde: '2026-11-04', hasta: '2026-12-31',
    egMayorA: 280, cond: 'Extra Garantía mayor a S/280.',
    foto: PR_FOTO.grill,
    codigos: { tv: '2019224683331' } },
  { nombre: 'Bancada Tannen (mueble para TV)', precio: 29.90, desde: '2026-11-04', hasta: '2026-12-31',
    egMayorA: 280, cond: 'Extra Garantía mayor a S/280.',
    foto: PR_FOTO.bancada,
    codigos: { tv: '2018371227405' } },
  // Barra de sonido Samsung HW-B400F: precio según el plan (DPC 84500 y 84501)
  { nombre: 'Barra de sonido Samsung HW-B400F', precio: 49.90, desde: '2026-11-04', hasta: '2026-12-31',
    planes: { 'Reemplazo': [1, 2] }, cond: 'Con planes Reemplazo 1 y 2 años.',
    foto: 'img/md/hwb400f-bc913d69.webp',
    codigos: { tv: '2018369770357' } },
  { nombre: 'Barra de sonido Samsung HW-B400F', precio: 99.90, desde: '2026-11-04', hasta: '2026-12-31',
    planes: { 'Reparación': [1, 2, 3, 4, 5] }, cond: 'Con planes Reparación de 1 a 5 años.',
    foto: 'img/md/hwb400f-bc913d69.webp',
    codigos: { tv: '2018369770357' } }
];

// ═══ MESES SIN INTERESES · Telefonía ═══
// Excel "MSI DICIEMBRE 2026 TELEFONÍA MÓVIL" (22/12). Fuera de las fechas desaparece sola de la ficha de Stock.
// regla = marcas que participan por monto de compra (todos sus celulares desde ese precio), sin lista de SKU
var MSI_TEL = {
  desde: '2026-12-01', hasta: '2026-12-31',
  regla: { marca: 'APPLE', minimo: 1499, meses: [4, 10] },
  planes: [
    { meses: [4, 10], skus: [
      35925735, 35925736, 35925737, 36945154, 36047769, 36047770, 36047773, 36047774, 36047775, 36047776, 36047771, 36047772, 37054123, 37054124, 37184393, 37184392, 37315355, 37315357, 37315359, 37315361, 37314532, 37314530, 37385180, 37385181, 37385177, 37385178,   // Motorola
      37406274, 37477108, 35462782, 35462783,   // Samsung
      37312417, 37312418, 37312419, 37312430, 37312414, 37312415, 37312429, 37312410, 37312411, 37312412, 37312428, 36905572, 36905573, 36905574, 37111213, 37111214,   // Honor
      37787533, 37787534, 37118739, 37542447, 37542448, 37540291, 37540292, 37787536, 37787537,   // Oppo
      37702853, 37702854, 37702855, 37702858, 37702857, 37702859, 37197012, 37197013, 37344560, 37344561, 37344563, 37344564   // Xiaomi
    ] },
    { meses: [4, 10, 18], skus: [
      37596838, 37028913, 37029991, 37028910, 37028911, 35602951, 35602952, 35602953, 35294241, 35294242, 35294243, 36500425, 36500426, 36500427, 37028914,   // Samsung
      37739900, 37739901, 37739903, 37739904, 37739906, 37739907, 37739909, 37739910, 37739911   // Nothing
    ] },
    { meses: [18], skus: [
      37747969, 37747970, 37747971, 37747972, 37747974, 37747975, 37747976, 37747977, 36542037, 36542035, 36542036   // Apple
    ] }
  ]
};

// ═══ EXTRA GARANTÍA GRATIS · el producto ya trae 1 año de Reparación ═══
// Vigencia incierta: se muestra hasta que se quite de esta lista. Es referencial: se valida en caja.
// cat = departamento · marca · pulgadas (TV, agrupa la lista) · grupo (otros dptos., agrupa por modelo) · plan = 'Reparación' (defecto) o 'Reemplazo'
// corto = nombre corto · sku = 8 dígitos · hasta = último día (opcional) (el código de barras se arma con el prefijo del departamento, TV = 2018)
var EG_GRATIS_PLAN = 'Reparación 1 año';
// Foto de cada departamento en la repisa de Calcular (SKU de EG_GRATIS). Si ese modelo sale de la campaña, se usa la primera foto que haya
var EG_PORTADA = { tv: '37292387', telefonia: '37406274', computo: '36891816', audio: '37453004' };

// ── Prefijo del código de barras por producto (v5.50) ─────────────────
// Productos cuyo código no empieza con el prefijo de su departamento (visto en el cartel de tienda).
// Formato: SKU: 'prefijo de 4 dígitos' (el dígito final se calcula solo)
// Productos antiguos (SKU de 6 dígitos) cuyo código no sigue la fórmula: aquí va completo, visto en Ripley.com
var EAN_FIJO = {
  309117: '2003091170001'   // Campana Indurama CEI-902CRP
};
var EAN_PREF = {
  36202680: '2065',  // Samsung Galaxy Buds Core negro: 2065362026806
  35304409: '2065',  // Kuzler Geoff-101 negro: 2065353044093 (Ripley.com)
  35304412: '2065',  // Kuzler Geoff-101 beige: 2065353044123 (confirmado por Kevin)
  35293166: '2065',  // Sleve Pulse ANC azul: 2065352931660 (Ripley.com)
  // Audífonos confirmados por Kevin (27/12)
  32806211: '2065',  // AirPods Pro 2 USB-C: 2065328062114
  34119626: '2065',  // AirPods 2 con estuche: 2065341196261
  34383151: '2065',  // MotoBuds Darkest Spruce: 2065343831511
  29645317: '2065',  // Sony WI-C100 beige: 2065296453174
  34443929: '2065',  // Sony WF-C510 azul: 2065344439297
  35453206: '2065',  // AirPods 4 ANC: 2065354532063
  34443926: '2065',  // Sony WF-C510 negro: 2065344439266
  36013064: '2065',  // Sleve Pulse ANC Blue Sky: 2065360130642
  34443928: '2065',  // Sony WF-C510 amarillo: 2065344439280
  34094389: '2065',  // Sleve Evo negro: 2065340943897
  35839189: '2065',  // Sleve Pulse ANC Glow: 2065358391895
  34295457: '2065',  // Skullcandy Ecobuds: 2065342954570
  33121705: '2065',  // EarPods USB-C: 2065331217051
  34295456: '2065',  // Skullcandy Smokin Buds: 2065342954563
  34383150: '2065',  // MotoBuds Illusion Blue: 2065343831504
  34383152: '2065',  // MotoBuds Pumice Stone: 2065343831528
  29645316: '2065',  // Sony WI-C100 negro: 2065296453167
  29645319: '2065',  // Sony WI-C100 blanco: 2065296453198
  31614343: '2065',  // Sony WH-CH520 azul: 2065316143436
  35283023: '2065',  // Sony WHULT900N/HZUC: 2065352830239
  35293170: '2065',  // Sleve Rocklink Silver: 2065352931707
  35304410: '2065',  // Kuzler Stark-101: 2065353044109
  29645321: '2065',  // Sony WH1000XM5 plata: 2065296453211 (Kevin, 30/12; igual en Ripley.com)
  29645320: '2065',  // Sony WH1000XM5 negro: 2065296453204 (Kevin, 30/12; igual en Ripley.com)
  31614341: '2065',  // Sony WH-CH520 negro: 2065316143412 (Kevin, 30/12; igual en Ripley.com)
  36104641: '2065',  // JBL Flip 7 negro: 2065361046416 (etiqueta, 31/12; igual en Ripley.com). Los demás Flip 7 van con 2018
  34520687: '2065',  // Sony SRS-ULT10 gris: 2065345206874 (Ripley.com, 31/12)
  35948840: '2065',  // LG XBOOM Grab: 2065359488402 (Ripley.com, 31/12)
  35948841: '2065',  // LG XBOOM Bounce: 2065359488419 (Ripley.com, 31/12)
  35141095: '2065',  // JBL Go 4 negro: 2065351410951 (Ripley.com, 31/12)
  34658081: '2065',  // JBL Go 4 rojo: 2065346580812 (Ripley.com, 31/12)
  34658083: '2065',  // JBL Xtreme 4 negro: 2065346580836 (Ripley.com, 31/12)
  35797897: '2065',  // JBL Wave Buds 2 negro: 2065357978974 (Ripley.com, 31/12)
  32937915: '2065',  // JBL Tune 520 azul: 2065329379150 (Ripley.com, 31/12)
  32349549: '2065',  // LG XBOOM XG8T: 2065323495498 (Ripley.com, 31/12)
  33890247: '2065',  // Sony WHULT900N negro: 2065338902479 (Ripley.com, 31/12)
  33235799: '2065',  // Sony SRS-XB100 negro: 2065332357992 (Ripley.com, 31/12)
  33235801: '2065',  // Sony SRS-XB100 azul: 2065332358012 (Ripley.com, 31/12)
  34285572: '2065',  // Sony ULT10 negro: 2065342855723 (validado en caja, 31/12)
  34285573: '2065',  // Sony ULT10 blanco: 2065342855730 (validado en caja, 31/12)
  34443939: '2065',  // Sony ULT10 naranja: 2065344439396 (validado en caja, 31/12)
  35948804: '2065',  // JBL Charge 6 azul: 2065359488044 (validado en caja, 31/12)
  35851824: '2065',  // Kuzler Boomvibe-1 400w: 2065358518247 (validado en caja, 31/12)
  33235802: '2065',  // Sony XB100 naranja: 2065332358029 (validado en caja, 31/12)
  34285561: '2065',  // Sony WH-CH520 crema: 2065342855617 (validado en caja, 31/12)
  33995614: '2065',  // Sony WH-CH720N blanco: 2065339956143 (validado en caja, 31/12)
  36202681: '2065',  // Samsung Galaxy Buds Core blanco: 2065362026813 (validado en caja, 31/12)
  31578530: '2065',  // JBL Boombox 3 squad: 2065315785309 (validado en caja, 31/12)
  34760229: '2065',  // Amazon Echo Show 5 blanco: 2065347602292 (validado en caja, 31/12)
  35293167: '2065',  // Sleve Evo azul: 2065352931677 (validado en caja, 31/12)
  35293169: '2065',  // Sleve Rocklink azul: 2065352931691 (validado en caja, 31/12)
  35293173: '2065',  // Sleve TWS Buds negro: 2065352931738 (validado en caja, 31/12)
  35293175: '2065',  // Sleve TWS Pods negro: 2065352931752 (validado en caja, 31/12)
  35293176: '2065',  // Sleve TWS Pods plateado: 2065352931769 (validado en caja, 31/12)
  36302803: '2065',  // Sleve Evo Blue Sky celeste: 2065363028038 (validado en caja, 31/12)
  36296807: '2065',  // JBL Clip 5 (2DA) negro: 2065362968076 (validado en caja, 31/12)
  36296792: '2065',  // Amazon Echo Dot 5 (2DA) azul: 2065362967925 (validado en caja, 31/12)
  33836093: '2065',  // JBL Tune 770 over ear: 2065338360934 (validado en caja, 31/12)
  32937916: '2065',  // JBL Tune 520 morado: 2065329379167 (validado en caja, 31/12)
  35360902: '2065',  // Xiaomi Buds 6 negro: 2065353609025 (validado en caja, 31/12)
  36117776: '2065',  // Sony WF-C710N blanco: 2065361177769 (validado en caja, 31/12)
  35879413: '2065',  // Huawei FreeBuds SE 3 negro: 2065358794139 (validado en caja, 31/12)
  35879407: '2065',  // Huawei FreeBuds 6i morado: 2065358794078 (validado en caja, 31/12)
  35879411: '2065',  // Huawei FreeBuds Pro 4 negro: 2065358794115 (validado en caja, 31/12)
  35879409: '2065',  // Huawei FreeClip negro: 2065358794092 (validado en caja, 31/12)
  35992417: '2065',  // Huawei FreeBuds 6 negro: 2065359924177 (validado en caja, 31/12)
  35992418: '2065',  // Huawei FreeBuds 6 morado: 2065359924184 (validado en caja, 31/12)
  36233978: '2065'   // Huawei FreeArc verde: 2065362339784 (validado en caja, 31/12)
  // No leyeron con 2065 en caja (31/12), siguen con 2018: 36415080 (Sleve Evo Blue Sky) y 36233979 (Huawei FreeArc gris)
};

// ── Exhibición → Venta (v3.63) ───────────────────────────────────────
// Equipos cuya unidad de exhibición tiene otro código que el de venta.
// Al escanear (o escribir) el SKU de exhibición, "Consultar stock" muestra el de venta.
// Formato: 'SKU exhibición (8 dígitos)': 'SKU venta (8 dígitos)'
var EXHIB_VENTA = {
};
// ── QR en la ficha de Stock (v6.05) ──────────────────────────────────
// Todas las fichas muestran su código en QR, con la EG gratis en una tarjeta aparte (v6.07; probado en tienda con Samsung el 30/12/2026).
// Para volver al código de barras: var QR_MARCAS = []; · o solo algunas marcas con QR: var QR_MARCAS = ['SAMSUNG', 'LG'];
var QR_MARCAS = 'todas';
var EG_GRATIS = [
  // TV · lista nueva de Kevin (17/12): 11 SKU con 1 año de Reparación gratis, del 17/12 al 31/12/2026 (reemplaza a todas las TV anteriores)
  { cat: 'tv', sku: '37200085', marca: 'Hisense', pulgadas: 65, corto: '65U6ESG Mini-LED', modelo: 'HISENSE TV 65P 65U6ESG MINI-LED QD UHD GTV', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37079175', marca: 'Hisense', pulgadas: 75, corto: '75QD68SG QLED Premium Mate', modelo: 'HISENSE TV 75P 75QD68SG QLED PREMIUM MATE', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '35465407', marca: 'TCL', pulgadas: 85, corto: '85C6K', modelo: '85C6K', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '35465404', marca: 'TCL', pulgadas: 55, corto: '55C6K', modelo: '55C6K', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '35465405', marca: 'TCL', pulgadas: 65, corto: '65C6K', modelo: '65C6K', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37385019', marca: 'LG', pulgadas: 65, corto: '65QNED70BSA', modelo: '65QNED70BSA.AWF', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37292387', marca: 'LG', pulgadas: 55, corto: '55NU800BPSB', modelo: '55NU800BPSB.AWFQ', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37288644', marca: 'Samsung', pulgadas: 75, corto: 'UN75M70HAGXPE', modelo: 'UN75M70HAGXPE', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37288640', marca: 'Samsung', pulgadas: 55, corto: 'UN55M80HAGXPE', modelo: 'UN55M80HAGXPE', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '35243005', marca: 'Hyundai', pulgadas: 55, corto: 'HYLED5529QG', modelo: 'HYUNDAI GOOGLE UHD LED TV FRAMELESS HYLED5529QG', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'tv', sku: '35243006', marca: 'Hyundai', pulgadas: 65, corto: 'HYLED6513QG', modelo: 'HYUNDAI GOOGLE UHD LED TV FRAMELESS HYLED6513QG', desde: '2026-12-17', hasta: '2026-12-31' },
  // TV · lista DPC 108370 (02/12 al 31/12), sigue activa junto a la del 17/12 (confirmado por Kevin el 18/12)
  { cat: 'tv', sku: '37187491', marca: 'LG', pulgadas: 55, corto: 'OLED55C6 OLED evo', modelo: 'OLED55C6PSA.AWF', desde: '2026-12-02', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37285158', marca: 'LG', pulgadas: 65, corto: 'OLED65C6 OLED evo', modelo: 'OLED65C6PSA.AWF', desde: '2026-12-02', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37292390', marca: 'LG', pulgadas: 75, corto: '75QNED70BSA', modelo: '75QNED70BSA.AWF', desde: '2026-12-02', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37292395', marca: 'LG', pulgadas: 85, corto: '85NU800BPSB', modelo: '85NU800BPSB.AWFQ', desde: '2026-12-02', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37653703', marca: 'Samsung', pulgadas: 55, corto: 'MRN55R85H Micro RGB', modelo: 'MRN55R85HAGXPE', desde: '2026-12-02', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37653702', marca: 'Samsung', pulgadas: 65, corto: 'MRN65R85H Micro RGB', modelo: 'MRN65R85HAGXPE', desde: '2026-12-02', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37594195', marca: 'Samsung', pulgadas: 55, corto: 'QN55S90H OLED', modelo: 'QN55S90HAGXPE', desde: '2026-12-02', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37288634', marca: 'Samsung', pulgadas: 85, corto: 'QN85QN70H Neo QLED', modelo: 'QN85QN70HAGXPE', desde: '2026-12-02', hasta: '2026-12-31' },
  // Telefonía · Reemplazo 1 año gratis · desde el 24/11 hasta el 31/12/2026
  { cat: 'telefonia', sku: '37103778', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A57 5G · 256GB', corto: 'Galaxy A57 5G Azul oscuro', modelo: 'Galaxy A57 5G 256GB AZOSC T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37103779', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A57 5G · 256GB', corto: 'Galaxy A57 5G Violeta', modelo: 'Galaxy A57 5G 256GB VIOLE T/U', hasta: '2027-01-05' },
  // 37477108 (2065374771084): también es A57; en el reporte de stock su modelo es "Galaxy A57 5G V2" (sin capacidad), por eso va en su propio grupo
  // 37406274 (2065374062748): es Galaxy A57 5G V2 Azul oscuro (así figura en el sistema); la lista de Samsung lo ponía como A27 por error
  { cat: 'telefonia', sku: '37406274', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A57 5G V2', corto: 'Galaxy A57 5G V2 Azul oscuro', modelo: 'Galaxy A57 5G V2 AZOSC T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37477108', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A57 5G V2', corto: 'Galaxy A57 5G V2 Violeta', modelo: 'Galaxy A57 5G V2 VIOLE T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37103775', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A37 5G · 256GB', corto: 'Galaxy A37 5G Gris', modelo: 'Galaxy A37 5G 256GB GRIS T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37103776', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A37 5G · 256GB', corto: 'Galaxy A37 5G Violeta', modelo: 'Galaxy A37 5G 256GB VIOLE T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37388517', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A27 5G · 256GB', corto: 'Galaxy A27 5G Negro', modelo: 'Galaxy A27 256GB 5G NEGRO T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37388516', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A27 5G · 256GB', corto: 'Galaxy A27 5G Rosado', modelo: 'Galaxy A27 256GB 5G PISTA T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37596836', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A27 5G · 256GB', corto: 'Galaxy A27 5G Rosado', modelo: 'Galaxy A27 256GB 5G ROSAD T/U', hasta: '2027-01-05' },
  // 20/12: Kevin reactiva las Samsung (vencían el 13/12) hasta el 31/12 y suma el Galaxy S26 FE 128GB con 1 año gratis
  // 29/12: las 10 Samsung se extienden hasta el 05/01/2027 (lista enviada por Kevin). Nothing sigue hasta el 31/12
  { cat: 'telefonia', sku: '37596838', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy S26 FE · 128GB', corto: 'Galaxy S26 FE Negro', modelo: 'GALAXY S26FE 128GB NEGRO T/U', hasta: '2027-01-05' },
  { cat: 'telefonia', sku: '37739900', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (3) · 256GB 12GB', corto: 'Phone (3) Negro', modelo: 'NOTHING PHONE (3) 256GB 12GB NEGRO T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739901', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (3) · 256GB 12GB', corto: 'Phone (3) Blanco', modelo: 'NOTHING PHONE (3) 256GB 12GB BLANC T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739903', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) Pro · 256GB 12GB', corto: 'Phone (4a) Pro Negro', modelo: 'NOTHING PHONE (4a) PRO 256GB 12GB NEGRO T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739904', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) Pro · 256GB 12GB', corto: 'Phone (4a) Pro Plata', modelo: 'NOTHING PHONE (4a) PRO 256GB 12GB PLATA T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739906', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) · 256GB 8GB', corto: 'Phone (4a) Negro', modelo: 'NOTHING PHONE (4a) 256GB 8GB NEGRO T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739907', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) · 256GB 8GB', corto: 'Phone (4a) Blanco', modelo: 'NOTHING PHONE (4a) 256GB 8GB BLANC T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739909', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4b) · 128GB 8GB', corto: 'Phone (4b) Azul', modelo: 'NOTHING PHONE (4b) 128GB 8GB AZUL T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739910', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4b) · 128GB 8GB', corto: 'Phone (4b) Blanco', modelo: 'NOTHING PHONE (4b) 128GB 8GB BLANC T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739911', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4b) · 128GB 8GB', corto: 'Phone (4b) Negro', modelo: 'NOTHING PHONE (4b) 128GB 8GB NEGRO T/U', hasta: '2026-12-31' },
  // Audio · parlantes Volkano con EG gratis Reemplazo 1 año (DPC 107283, 28/11 al 31/12)
  { cat: 'audio', sku: '37453006', marca: 'Volkano', plan: 'Reemplazo', grupo: 'Volkano', corto: 'VolkanoX Master Dual 8', modelo: 'VOLKANOX MASTER SERIES DUAL 8  PARTY SPEAKER', hasta: '2026-12-31' },
  { cat: 'audio', sku: '37456956', marca: 'Volkano', plan: 'Reemplazo', grupo: 'Volkano', corto: 'VolkanoX Dual 6.5', modelo: 'VOLKANOX DUAL 6.5 BLUETOOTH PARTY SPEAKER', hasta: '2026-12-31' },
  { cat: 'audio', sku: '37453004', marca: 'Volkano', plan: 'Reemplazo', grupo: 'Volkano', corto: 'Parlante VK-FRC006-BK', modelo: 'VOLKANO SPEAKER VK-FRC006-BK', hasta: '2026-12-31' },
  // Cómputo · laptops con EG gratis Reparación 1 año (07/12 al 31/12)
  { cat: 'computo', sku: '36581917', marca: 'HP', grupo: 'HP', corto: '15-fc0276la · Ryzen 7 7730U 16GB 1TB', modelo: '15-fc0276la R7-7730U 16GB 1TB SSD', hasta: '2026-12-31' },
  { cat: 'computo', sku: '35633632', marca: 'HP', grupo: 'HP', corto: '15-fd0254la · Core i5-1334U 8/512', modelo: '15-fd0254la FHD i5-1334U 08GB 512GB SSD', hasta: '2026-12-31' },
  { cat: 'computo', sku: '36674659', marca: 'Lenovo', grupo: 'Lenovo', corto: 'LOQ 15IRX10 · Core i7 16/512', modelo: 'NB LOQ 15IRX10 I7 16G 512G 11S', hasta: '2026-12-31' },
  { cat: 'computo', sku: '37284163', marca: 'ASUS', grupo: 'ASUS', corto: 'Vivobook 15 X1504VA · Core 5 120U 8/512', modelo: 'X1504VA-E84344W C5-120U/512G PCIE G4 SSD/DDR5 8G', hasta: '2026-12-31' },
  // Kevin (23/12): el mismo equipo con otro código
  { cat: 'computo', sku: '36891816', marca: 'ASUS', grupo: 'ASUS', corto: 'Vivobook 15 X1504VA · Core 5 8/512 + mochila y mouse', modelo: 'X1504VA-BQ4454W INTEL CORE 5 8GB 512SSD+BP+MOUSE', desde: '2026-12-23', hasta: '2026-12-31' },
  { cat: 'computo', sku: '37724143', marca: 'ASUS', grupo: 'ASUS', corto: 'Vivobook 15 X1504VA · Core 5 8/512 + mochila y mouse', modelo: 'X1504VA-BQ4454W INTEL CORE 5 8GB 512SSD+BP+MOUSE', desde: '2026-12-17', hasta: '2026-12-31' },
  { cat: 'computo', sku: '37248818', marca: 'Acer', grupo: 'Acer', corto: 'Nitro Lite 16 · Ci5 8/512 · RTX 3050 Rojo', modelo: '16 (165) CI5 (13) 8/512 3050 RED NL16-71G-580G', hasta: '2026-12-31' },
  { cat: 'computo', sku: '35963931', marca: 'Acer', grupo: 'Acer', corto: 'Nitro Lite 16 · Ci5 8/512 · RTX 3050', modelo: 'GM 16 CI5 (13) 8/512 3050 16 (165) NL16-71G-52K', hasta: '2026-12-31' },
  { cat: 'computo', sku: '34746471', marca: 'Acer', grupo: 'Acer', corto: 'Nitro V 15 · Ryzen 5 8/512 · RTX 3050', modelo: 'GM R5 (7) 8/512 3050 15 (144) ANV15-41-R0RX', hasta: '2026-12-31' },
  { cat: 'computo', sku: '34746473', marca: 'Acer', grupo: 'Acer', corto: 'Nitro V 15 · Ci5 16GB 1TB · RTX 3050', modelo: 'GM Ci5 (13) 16/1TB 3050 15 (144) ANV15-51-59FX', hasta: '2026-12-31' },
  { cat: 'computo', sku: '34746474', marca: 'Acer', grupo: 'Acer', corto: 'Nitro V 15 · Ci7 16/512 · RTX 3050', modelo: 'GM Ci7 (13) 16/512 3050 W11 15 (144) ANV15-51-735', hasta: '2026-12-31' },
  // 21/12: nueva EG gratis Reparación 1 año del 21/12 al 31/12
  { cat: 'computo', sku: '34746466', marca: 'Acer', grupo: 'Acer', corto: 'Aspire Lite 15 · Ci5 8/512', modelo: 'NB Ci5 (12H) 8/512 W11 15 AL15-71P-53N7', hasta: '2026-12-31' },
  // Línea Blanca · modelos obsoletos y pre obsoletos (stock al 23-24/11: ato = Atocongo, cd = CD Villa El Salvador)
  // v4.30 · Línea Blanca: modelos obsoletos y pre-obsoletos (16 al 20/12) · cdf = se despacha desde CD (si no hay en Atocongo: «Revisar en CD»)
  { cat: 'lineablanca', sku: '27497973', marca: 'Samsung', grupo: 'Refrigeradoras', corto: 'SBS RS60T5200B1PE', modelo: 'RS60T5200B1PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '27497974', marca: 'Samsung', grupo: 'Refrigeradoras', corto: 'SBS RS60T5200S9PE', modelo: 'RS60T5200S9PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36138855', marca: 'Samsung', grupo: 'Refrigeradoras', corto: 'SBS RS64T5B00B1', modelo: 'RS64T5B00B1/PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '34419115', marca: 'Samsung', grupo: 'Refrigeradoras', corto: 'RB45DG6300B1PE', modelo: 'RB45DG6300B1PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '25966804', marca: 'LG', grupo: 'Refrigeradoras', corto: 'SBS LM85SXD', modelo: 'LM85SXD.ASBGLPR', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36570178', marca: 'Midea', grupo: 'Refrigeradoras', corto: 'MDRS710FGR28PEWD', modelo: 'REFRIGERADORA MIDEA MDRS710FGR28PEWD', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36570182', marca: 'Midea', grupo: 'Refrigeradoras', corto: 'MDRT580MTR28PEWD', modelo: 'REFRIGERADORA MIDEA MDRT580MTR28PEWD', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '34194195', marca: 'Hisense', grupo: 'Refrigeradoras', corto: '203L BCD-203W', modelo: 'REFRIGERADORA TOP MOUNT 203L HISENSE - BCD-203W', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '35023158', marca: 'Electrolux', grupo: 'Refrigeradoras', corto: 'ERT28F2P4AB', modelo: 'REFRIGERADORA ERT28F2P4AB', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '19883247', marca: 'Indurama', grupo: 'Refrigeradoras', corto: 'RI-799DH', modelo: 'RI-799DH', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '30784942', marca: 'Indurama', grupo: 'Refrigeradoras', corto: 'RI-698N', modelo: 'REFRIGERADORA RI-698N', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '35549541', marca: 'Indurama', grupo: 'Refrigeradoras', corto: 'RI-439I', modelo: 'REFRIGERADORA RI-439I', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '34255074', marca: 'Indurama', grupo: 'Refrigeradoras', corto: 'RI-389I', modelo: 'REFRIGERADORA RI-389I', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '20614897', marca: 'Electrolux', grupo: 'Congeladoras', corto: '145L EFC15A2HPWB', modelo: 'CONGELADORA ELECTROLUX EFC15A2HPWB 145LT', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33405013', marca: 'Samsung', grupo: 'Lavadoras', corto: '17kg WA17CG6441BDPE', modelo: 'WA17CG6441BDPE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33626065', marca: 'Samsung', grupo: 'Lavadoras', corto: '19kg WA19CG6441BDPE', modelo: 'WA19CG6441BDPE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33626066', marca: 'Samsung', grupo: 'Lavadoras', corto: '15kg WA15CG5441BDPE', modelo: 'WA15CG5441BDPE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33762841', marca: 'Samsung', grupo: 'Lavadoras', corto: '13kg WA13CG5441BDPE', modelo: 'WA13CG5441BDPE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '27629134', marca: 'Samsung', grupo: 'Lavadoras', corto: 'frontal 10kg WW10TA046BXPE', modelo: 'WW10TA046BXPE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '32988146', marca: 'Samsung', grupo: 'Lavadoras', corto: 'frontal 24kg WF24B9600KV', modelo: 'WF24B9600KV/PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '31216429', marca: 'LG', grupo: 'Lavadoras', corto: '21kg WT21PBV6', modelo: 'WT21PBV6.APBGLGP', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '35262608', marca: 'LG', grupo: 'Lavadoras', corto: '13kg WT13BPBK', modelo: 'WT13BPBK.DBMGLGP', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36753689', marca: 'LG', grupo: 'Lavadoras', corto: '13kg WT13DPBK', modelo: 'WT13DPBK.DSFGLGP', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '34194199', marca: 'Hisense', grupo: 'Lavadoras', corto: '20kg WT3T2023UT', modelo: 'LAVADORA CARGA SUPERIOR 20KG HISENSE - WT3T2023UT', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '35564343', marca: 'Electrolux', grupo: 'Lavadoras', corto: '13kg EWIJ13F2XSYG', modelo: 'Lavadora EWIJ13F2XSYG Electrolux Carga Superior 13', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '31276994', marca: 'Electrolux', grupo: 'Lavadoras', corto: 'inverter 18kg EWIP18F2XSWG', modelo: 'LAVADORA INVERT ELECTROLUX EWIP18F2XSWG', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '35643398', marca: 'Mabe', grupo: 'Lavadoras', corto: '22kg LMA72200WDBB2', modelo: 'Lavadora 22 kg Mabe - LMA72200WDBB2', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '25236294', marca: 'Mabe', grupo: 'Lavadoras', corto: '22kg LMA72200WDBB1', modelo: 'LAVADORA AUTOMATICA DIAMOND GRAY LMA72200WDBB1', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '22262771', marca: 'Indurama', grupo: 'Lavadoras', corto: 'LRI-19CRI Croma', modelo: 'LAVADORA LRI-19CRI CROMA INDURAMA', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36138858', marca: 'Samsung', grupo: 'Lavasecas y secadoras', corto: 'Lavaseca 26kg WD26FB8690BEPE', modelo: 'WD26FB8690BEPE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33137684', marca: 'Samsung', grupo: 'Lavasecas y secadoras', corto: 'Lavaseca 12kg WD12TP34DBX', modelo: 'WD12TP34DBX/PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '32988145', marca: 'Samsung', grupo: 'Lavasecas y secadoras', corto: 'Secadora 17kg DV17B9750CV', modelo: 'DV17B9750CV/PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '31216426', marca: 'LG', grupo: 'Lavasecas y secadoras', corto: 'Lavaseca 22kg WK22GGS6', modelo: 'WK22GGS6.AGGGLGP', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '34258722', marca: 'Electrolux', grupo: 'Cocinas', corto: '5 quemadores a gas', modelo: 'Cocina Freestanding Gas 5 Quemadores Electrolux', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '25004446', marca: 'Electrolux', grupo: 'Cocinas', corto: '76GSR', modelo: 'COCINA ELECTROLUX 76GSR', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '25004444', marca: 'Electrolux', grupo: 'Cocinas', corto: '76GS', modelo: 'COCINA ELECTROLUX 76GS', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '24874227', marca: 'Mabe', grupo: 'Cocinas', corto: 'digital 60cm CMP6085FX0', modelo: 'COCINA DIGITAL MABE CMP6085FX0 60CM', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '30801439', marca: 'Mabe', grupo: 'Cocinas', corto: '4 hornillas CMP6060FX0', modelo: 'Cocina 4 hornillas inox MABE CMP6060FX0', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '30801440', marca: 'Mabe', grupo: 'Cocinas', corto: '4 hornillas CMP6040FX0', modelo: 'Cocina 4 hornillas inox MABE CMP6040FX0', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33389651', marca: 'Mabe', grupo: 'Cocinas', corto: '6 hornillas EMH7614DATBS0', modelo: 'Cocina 6 hornillas black slate EMH7614DATBS0', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36570159', marca: 'Midea', grupo: 'Cocinas', corto: 'MGS20FS2LFABB', modelo: 'COCINA MIDEA MGS20FS2LFABB-PE', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '17600991', marca: 'Bosch', grupo: 'Cocinas', corto: 'Pro465 4H HSG45I30SC', modelo: 'COCINA BOSCH PRO465 IX 4H HSG45I30SC', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '29584438', marca: 'Indurama', grupo: 'Cocinas', corto: 'Cirella Zafiro', modelo: 'CIRELLA ZAF', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '29584440', marca: 'Indurama', grupo: 'Cocinas', corto: 'Roma Zafiro', modelo: 'ROMA ZAF', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '29584434', marca: 'Indurama', grupo: 'Cocinas', corto: 'Vercelli Zafiro', modelo: 'VERCELLI ZAF', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '29138717', marca: 'Indurama', grupo: 'Cocinas', corto: 'Parma Zafiro', modelo: 'PARMA ZAF', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '29138714', marca: 'Indurama', grupo: 'Cocinas', corto: 'Fontana', modelo: 'FONTANA', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '31407658', marca: 'Indurama', grupo: 'Cocinas', corto: 'Goya negra 4 hornillas', modelo: 'cocina GOYA negra 4 hornillas', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33052741', marca: 'Indurama', grupo: 'Cocinas', corto: 'Cassatt Croma', modelo: 'COCINA CASSATT CROMA', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33077189', marca: 'Sole', grupo: 'Cocinas', corto: 'Aruba 6H 76cm', modelo: 'COCINA DE PIE ARUBA 6H 76CM GLP', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '15115857', marca: 'Sole', grupo: 'Cocinas', corto: 'Punta Sal 60cm', modelo: 'COC SOLE PUNTA SAL 60CM GLP COSOL027', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '28647012', marca: 'Electrolux', grupo: 'Empotrables y encimeras', corto: 'Encimera a gas ETGZ24F0EPUB', modelo: 'ENCIMERA A GAS ELECTROLUX ETGZ24F0EPUB', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '22262767', marca: 'Indurama', grupo: 'Empotrables y encimeras', corto: 'Encimera a gas EGI-905VDNEG', modelo: 'ENCIMERA GAS EGI-905VDNEG', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '24575418', marca: 'Klimatic', grupo: 'Empotrables y encimeras', corto: 'Cocina empotrable Trevi 60 Pro', modelo: 'COCINA EMPOTRABLE TREVI 60 PRO', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '17090564', marca: 'Sole', grupo: 'Empotrables y encimeras', corto: 'Cocina empotrable SOLCO036 4Q', modelo: 'COC GAS EMP SOLE SOLCO036 INOX 4Q FFUNDIDO', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '17090565', marca: 'Sole', grupo: 'Empotrables y encimeras', corto: 'Cocina empotrable SOLCO037 4Q', modelo: 'COC GAS EMP SOLE SOLCO037 INOX 4Q FFUNDIDO', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '35921730', marca: 'Sole', grupo: 'Empotrables y encimeras', corto: 'Combo empotrable cocina + horno', modelo: 'CBO EMP SOLE SOLCO040+SOLHO007', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36570318', marca: 'Bosch', grupo: 'Hornos empotrables', corto: 'HBF011BA0', modelo: 'HORNO BOSCH EMPOTRABLE HBF011BA0 - NG', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33377729', marca: 'Electrolux', grupo: 'Hornos empotrables', corto: 'Eléctrico convección', modelo: 'HORNO EMPOTRABLE ELECTRICO ELECTROLUX CONVECCION', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36570326', marca: 'Bosch', grupo: 'Campanas', corto: 'decorativa DWB98JQ50', modelo: 'CAMPANA DECORATIVA DECO BOX SLIM DWB98JQ50', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '23022130', marca: 'Bosch', grupo: 'Campanas', corto: 'Concorde 60 DHS64I42AG', modelo: 'CAMPANA EXTRACTORA CONCORDE 60 IX - DHS64I42AG', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '23052156', marca: 'Electrolux', grupo: 'Campanas', corto: 'decorativa EJWB362TDIS', modelo: 'CAMPANA ELECTROLUX DECORATIVA EJWB362TDIS', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '14235438', marca: 'Sole', grupo: 'Campanas', corto: 'Helena 60cm', modelo: 'CAMP SOLE HELENA 60CM INOX 1 MOTOR 3 VELOC', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36570327', marca: 'Bosch', grupo: 'Lavavajillas', corto: 'SMV2ITX09E', modelo: 'LAVAVAJILLAS BOSCH SMV2ITX09E', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '36570306', marca: 'Bosch', grupo: 'Lavavajillas', corto: 'SPS2HKI58E', modelo: 'LAVAVAJILLAS BOSCH SPS2HKI58E', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '25187251', marca: 'Electrolux', grupo: 'Lavavajillas', corto: '8 sets EHCE08M2STG', modelo: 'LAVAVAJILLAS ELECTROLUX 8 SETS EHCE08M2STG', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '17437119', marca: 'Sole', grupo: 'Termas y rapiduchas', corto: 'Terma eléctrica 80L SOLTEM080V', modelo: 'TERMA SOLE 80LT SOLTEM080V NEW MILENIUN', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '28569346', marca: 'Sole', grupo: 'Termas y rapiduchas', corto: 'Terma a gas 14L GLP', modelo: 'TERMA SOLE GAS TF 14L GLP TERMO DIG C/AC', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '24739459', marca: 'Sole', grupo: 'Termas y rapiduchas', corto: 'Rapiducha Prime 5500W', modelo: 'RAPIDUCHA SOLE PRIME 5500W CACCESORIOS', cdf: 1, hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '34672177', marca: 'Electrolux', grupo: 'Pequeños electrodomésticos', corto: 'Freidora EAF31 4L Rojo', modelo: 'Freidora Efficient 4L Rojo Electrolux EAF31', hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '35702607', marca: 'Imaco', grupo: 'Pequeños electrodomésticos', corto: 'Olla arrocera 1.5L RC15 blanco', modelo: 'OLLA ARROC. 1.5L IMACO MOD RC15 BLANCO', hasta: '2026-12-20' },
  { cat: 'lineablanca', sku: '33784314', marca: '', grupo: 'Pequeños electrodomésticos', corto: 'Batidora 300W', modelo: 'BATIDORA 300 W', hasta: '2026-12-20' },
];

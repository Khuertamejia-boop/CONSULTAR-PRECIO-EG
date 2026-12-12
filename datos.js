// ═════════════════════════════════════════════════════════════════════
// DATOS DEL MES · Consultor de Garantía Extendida (Ripley Atocongo)
// Aquí va todo lo que cambia cada mes: tasas, códigos de Extra Garantía y
// cupones, cupones de la tienda virtual, marcas de promotores y promociones.
// index.html carga este archivo antes que la app. Al cambiar algo aquí, sube
// también la versión de sw.js para que los celulares reciban el aviso.
// ═════════════════════════════════════════════════════════════════════

// ── FECHA DE VIGENCIA DE LAS TASAS ── actualízala cada vez que cambien las tarifas
const VIGENCIA_TASAS = '09/26'; // mes/año (MM/AA)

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

// Marcas de promotores con su área sugerida (el promotor puede ajustarla)
var MARCAS = [
  { n: 'Sony', g: ['audiotv'] }, { n: 'JBL', g: ['audiotv', 'menor'] },
  { n: 'Samsung TV', g: ['audiotv'] }, { n: 'Samsung Telefonía', g: ['telefonia'] }, { n: 'Samsung Línea Blanca', g: ['lb'] },
  { n: 'LG TV', g: ['audiotv'] }, { n: 'LG Audio', g: ['audiotv'] }, { n: 'LG Línea Blanca', g: ['lb'] },
  { n: 'TCL', g: ['audiotv'] }, { n: 'Hisense', g: ['audiotv'] }, { n: 'Hyundai', g: ['audiotv'] }, { n: 'Sharp', g: ['audiotv'] },
  { n: 'HP', g: ['computo'] }, { n: 'Acer', g: ['computo'] }, { n: 'Asus', g: ['computo'] }, { n: 'Lenovo', g: ['computo'] },
  { n: 'Apple', g: ['telefonia', 'computo'] }, { n: 'Oppo', g: ['telefonia'] }, { n: 'Honor', g: ['telefonia'] }, { n: 'Xiaomi', g: ['telefonia'] },
  { n: 'Motorola', g: ['telefonia'] }, { n: 'Infinix', g: ['telefonia'] }, { n: 'Nothing', g: ['telefonia'] },
  { n: 'Gama', g: ['cuidado'] }, { n: 'BaByliss', g: ['cuidado'] }, { n: 'Philips', g: ['cuidado'] },
  { n: 'Siegen', g: ['lb'] }, { n: 'Thomas', g: ['lb'] }, { n: 'Imaco', g: ['lb'] }, { n: 'Oster', g: ['lb'] }, { n: 'Ninja', g: ['lb'] }, { n: 'Taurus', g: ['lb'] },
  { n: 'Electrolux', g: ['lb'] }, { n: 'Mabe', g: ['lb'] }, { n: 'Sole', g: ['lb'] }, { n: 'Indurama', g: ['lb'] }
];

// ═══ Promociones con Extra Garantía (se actualizan cada mes) ═══
var PROMOS_TITULO = 'Promocionales Extra Garantía';   // texto del chip debajo de Mis productos
// Formato: { nombre:'Audífonos HAVIT', precio:9.90, antes:129.90, desde:'2026-11-01', hasta:'2026-11-30',
//            codigos:{ audio:'2044373316991' }, minAnios:0, cond:'' }
//          Si aún no hay precio, deja fuera precio/antes: se muestra "Precio en caja". precio: 0 = "Gratis".
//          planes: { 'Reparación': [1, 2], 'Reemplazo': [1] } → solo aparece con esos planes.
//          minPrecio: 999 → solo aparece si el producto cuesta S/999 o más.
//          egMayorA: 280 → solo aparece si la Extra Garantía cuesta más de S/280.
// Fotos de los promocionales: archivos en img/pr/ (JPG de unos 240 px). Para sumar una: guarda el archivo como
// img/pr/<nombre>-<8 letras de su huella>.jpg, agrégalo aquí y en la lista FOTOS de sw.js (así funciona sin señal).
var PR_FOTO = {
  tws: 'img/pr/tws-ccd23f9f.jpg',
  sk801: 'img/pr/sk801-1ffd1dcc.jpg',
  cargador: 'img/pr/cargador-299bf79c.jpg',
  h633: 'img/pr/h633-f5fa99bd.jpg',
  watch: 'img/pr/watch-0f7ab213.jpg',
  sk907: 'img/pr/sk907-90019875.jpg',
  combo: 'img/pr/combo-2507b783.jpg',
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
  { nombre: 'Hervidor Practika', precio: 0, desde: '2026-11-04', hasta: '2026-11-30',
    planes: { 'Reparación': [1, 2] }, cond: 'Con planes Reparación 1 y 2 años.',
    foto: PR_FOTO.hervidor,
    codigos: { lineablanca: '2003376208061' } },
  { nombre: 'Licuadora portátil Taurus', precio: 0, desde: '2026-11-04', hasta: '2026-11-30',
    planes: { 'Reparación': [3, 4, 5], 'Reemplazo': [1, 2] }, minPrecio: 999, cond: 'Productos desde S/999. Planes Reparación 3, 4 y 5 años. Planes Reemplazo 1 y 2 años.',
    foto: PR_FOTO.licuadora,
    codigos: { lineablanca: '2003376204827' } },
  { nombre: 'Aspiradora Electrolux', precio: 0, desde: '2026-11-04', hasta: '2026-11-30',
    planes: { 'Reparación': [3, 4, 5], 'Reemplazo': [1, 2] }, minPrecio: 999, cond: 'Productos desde S/999. Planes Reparación 3, 4 y 5 años. Planes Reemplazo 1 y 2 años.',
    foto: PR_FOTO.aspiradora,
    codigos: { lineablanca: '2003376204810' } },
  // Cómputo · noviembre 2026
  { nombre: 'MS Office 365 1 año', precio: 79.99, desde: '2026-11-04', hasta: '2026-11-30',
    foto: PR_FOTO.office,
    codigos: { computo: '2004359497632' } },
  { nombre: 'Antivirus Kaspersky Standard', precio: 49.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.kstd,
    codigos: { computo: '2004377060450' } },
  { nombre: 'Antivirus Kaspersky Plus 3 dispositivos 1 año', precio: 89.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.kplus,
    codigos: { computo: '2004377060467' } },
  { nombre: 'Bitdefender Plus 1 PC', precio: 0.00, desde: '2026-11-04', hasta: '2026-12-31',
    foto: PR_FOTO.bitdef,
    codigos: { computo: '2004271618320' } },
  { nombre: 'Monitor portátil Lit', precio: 19.90, desde: '2026-11-04', hasta: '2026-11-30',
    foto: PR_FOTO.monitor,
    codigos: { computo: '2004368959107' } },
  // TV · rack y bancada repuestos el 07/12 (vigentes hasta el 31/12); el grill quedó vencido el 30/11
  { nombre: 'Rack brazo soporte', precio: 19.90, desde: '2026-11-04', hasta: '2026-12-31',
    egMayorA: 280, cond: 'Extra Garantía mayor a S/280.',
    foto: PR_FOTO.rack,
    codigos: { tv: '2018359052128' } },
  { nombre: 'Grill parrilla Thomas', precio: 29.90, desde: '2026-11-04', hasta: '2026-11-30',
    egMayorA: 280, cond: 'Extra Garantía mayor a S/280.',
    foto: PR_FOTO.grill,
    codigos: { tv: '2019224683331' } },
  { nombre: 'Bancada Tannen (mueble para TV)', precio: 59.00, desde: '2026-11-04', hasta: '2026-12-31',
    egMayorA: 280, cond: 'Extra Garantía mayor a S/280.',
    foto: PR_FOTO.bancada,
    codigos: { tv: '2018371227405' } }
];

// ═══ EXTRA GARANTÍA GRATIS · el producto ya trae 1 año de Reparación ═══
// Vigencia incierta: se muestra hasta que se quite de esta lista. Es referencial: se valida en caja.
// cat = departamento · marca · pulgadas (TV, agrupa la lista) · grupo (otros dptos., agrupa por modelo) · plan = 'Reparación' (defecto) o 'Reemplazo'
// corto = nombre corto · sku = 8 dígitos · hasta = último día (opcional) (el código de barras se arma con el prefijo del departamento, TV = 2018)
var EG_GRATIS_PLAN = 'Reparación 1 año';

// ── Exhibición → Venta (v3.63) ───────────────────────────────────────
// Equipos cuya unidad de exhibición tiene otro código que el de venta.
// Al escanear (o escribir) el SKU de exhibición, "Consultar stock" muestra el de venta.
// Formato: 'SKU exhibición (8 dígitos)': 'SKU venta (8 dígitos)'
var EXHIB_VENTA = {
};
var EG_GRATIS = [
  { cat: 'tv', sku: '35465407', marca: 'TCL', pulgadas: 85, corto: '85C6K', modelo: '85C6K' },
  { cat: 'tv', sku: '35465404', marca: 'TCL', pulgadas: 55, corto: '55C6K', modelo: '55C6K' },
  { cat: 'tv', sku: '35465405', marca: 'TCL', pulgadas: 65, corto: '65C6K', modelo: '65C6K' },
  { cat: 'tv', sku: '37079175', marca: 'Hisense', pulgadas: 75, corto: '75QD68SG QLED Premium Mate', modelo: 'HISENSE TV 75P 75QD68SG QLED PREMIUM MATE' },
  { cat: 'tv', sku: '37200085', marca: 'Hisense', pulgadas: 65, corto: '65U6ESG Mini-LED', modelo: 'HISENSE TV 65P 65U6ESG MINI-LED QD UHD GTV' },
  { cat: 'tv', sku: '37292387', marca: 'LG', pulgadas: 55, corto: '55NU800BPSB', modelo: '55NU800BPSB.AWFQ' },
  { cat: 'tv', sku: '37385019', marca: 'LG', pulgadas: 65, corto: '65QNED70BSA', modelo: '65QNED70BSA.AWF' },
  { cat: 'tv', sku: '37288639', marca: 'Samsung', pulgadas: 65, corto: 'UN65M80HAGXPE', modelo: 'UN65M80HAGXPE' },
  { cat: 'tv', sku: '37288638', marca: 'Samsung', pulgadas: 75, corto: 'UN75M80HAGXPE', modelo: 'UN75M80HAGXPE' },
  { cat: 'tv', sku: '35243005', marca: 'Hyundai', pulgadas: 55, corto: 'HYLED5529QG', modelo: 'HYUNDAI GOOGLE UHD LED TV FRAMELESS HYLED5529QG' },
  { cat: 'tv', sku: '35243006', marca: 'Hyundai', pulgadas: 65, corto: 'HYLED6513QG', modelo: 'HYUNDAI GOOGLE UHD LED TV FRAMELESS HYLED6513QG' },
  { cat: 'tv', sku: '36215058', marca: 'Sharp', pulgadas: 65, corto: '4T-C65GL4060L', modelo: 'TV SHARP 4T-C65GL4060L GTV 3.0 2K UHD' },
  // LG/Samsung: los 8 de 37187491…37288634 renovados hasta el 31/12/2026; el resto venció el 30/11 (se retiran solos al pasar la fecha)
  { cat: 'tv', sku: '37187491', marca: 'LG', pulgadas: 55, corto: 'OLED55C6PSA', modelo: 'OLED55C6PSA.AWF', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37292390', marca: 'LG', pulgadas: 75, corto: '75QNED70BSA', modelo: '75QNED70BSA.AWF', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37285158', marca: 'LG', pulgadas: 65, corto: 'OLED65C6PSA', modelo: 'OLED65C6PSA.AWF', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37292395', marca: 'LG', pulgadas: 85, corto: '85NU800BPSB', modelo: '85NU800BPSB.AWFQ', hasta: '2026-12-31' },
  { cat: 'tv', sku: '35976225', marca: 'LG', pulgadas: 55, corto: 'OLED55C5PSA', modelo: 'OLED55C5PSA.AWF', hasta: '2026-11-30' },
  { cat: 'tv', sku: '35837877', marca: 'LG', pulgadas: 65, corto: 'OLED65C5PSA', modelo: 'OLED65C5PSA.AWF', hasta: '2026-11-30' },
  { cat: 'tv', sku: '36080764', marca: 'LG', pulgadas: 55, corto: 'OLED55G5PSA', modelo: 'OLED55G5PSA.AWF', hasta: '2026-11-30' },
  { cat: 'tv', sku: '37653702', marca: 'Samsung', pulgadas: 65, corto: 'MRN65R85HAGXPE', modelo: 'MRN65R85HAGXPE', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37594195', marca: 'Samsung', pulgadas: 55, corto: 'QN55S90HAGXPE', modelo: 'QN55S90HAGXPE', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37653703', marca: 'Samsung', pulgadas: 55, corto: 'MRN55R85HAGXPE', modelo: 'MRN55R85HAGXPE', hasta: '2026-12-31' },
  { cat: 'tv', sku: '37288634', marca: 'Samsung', pulgadas: 85, corto: 'QN85QN70HAGXPE', modelo: 'QN85QN70HAGXPE', hasta: '2026-12-31' },
  // Telefonía · Reemplazo 1 año gratis · desde el 24/11 hasta el 31/12/2026
  { cat: 'telefonia', sku: '37103778', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A57 5G · 256GB', corto: 'Galaxy A57 5G Azul oscuro', modelo: 'Galaxy A57 5G 256GB AZOSC T/U', hasta: '2026-12-13' },
  { cat: 'telefonia', sku: '37103779', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A57 5G · 256GB', corto: 'Galaxy A57 5G Violeta', modelo: 'Galaxy A57 5G 256GB VIOLE T/U', hasta: '2026-12-13' },
  // 37477108 (2065374771084): también es A57; en el reporte de stock su modelo es "Galaxy A57 5G V2" (sin capacidad), por eso va en su propio grupo
  { cat: 'telefonia', sku: '37477108', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A57 5G V2', corto: 'Galaxy A57 5G V2 Violeta', modelo: 'Galaxy A57 5G V2 VIOLE T/U', hasta: '2026-12-13' },
  { cat: 'telefonia', sku: '37103775', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A37 5G · 256GB', corto: 'Galaxy A37 5G Gris', modelo: 'Galaxy A37 5G 256GB GRIS T/U', hasta: '2026-12-13' },
  { cat: 'telefonia', sku: '37103776', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A37 5G · 256GB', corto: 'Galaxy A37 5G Violeta', modelo: 'Galaxy A37 5G 256GB VIOLE T/U', hasta: '2026-12-13' },
  { cat: 'telefonia', sku: '37388517', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A27 5G · 256GB', corto: 'Galaxy A27 5G Negro', modelo: 'Galaxy A27 256GB 5G NEGRO T/U', hasta: '2026-12-13' },
  { cat: 'telefonia', sku: '37388516', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A27 5G · 256GB', corto: 'Galaxy A27 5G Pistacho', modelo: 'Galaxy A27 256GB 5G PISTA T/U', hasta: '2026-12-13' },
  { cat: 'telefonia', sku: '37596836', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A27 5G · 256GB', corto: 'Galaxy A27 5G Rosado', modelo: 'Galaxy A27 256GB 5G ROSAD T/U', hasta: '2026-12-13' },
  // 37406274: se muestra como en la lista de Samsung ("Galaxy A27 5G"), aunque en el reporte de stock de Ripley es "Galaxy A57 5G V2 AZOSC T/U".
  // nota = aviso que se ve en la fila y en el detalle
  { cat: 'telefonia', sku: '37406274', marca: 'Samsung', plan: 'Reemplazo', grupo: 'Galaxy A27 5G · 256GB', corto: 'Galaxy A27 5G', modelo: 'Galaxy A27 5G', nota: 'En el sistema: Galaxy A57 5G V2 Azul oscuro', hasta: '2026-12-13' },
  { cat: 'telefonia', sku: '37739900', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (3) · 256GB 12GB', corto: 'Phone (3) Negro', modelo: 'NOTHING PHONE (3) 256GB 12GB NEGRO T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739901', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (3) · 256GB 12GB', corto: 'Phone (3) Blanco', modelo: 'NOTHING PHONE (3) 256GB 12GB BLANC T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739903', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) Pro · 256GB 12GB', corto: 'Phone (4a) Pro Negro', modelo: 'NOTHING PHONE (4a) PRO 256GB 12GB NEGRO T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739904', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) Pro · 256GB 12GB', corto: 'Phone (4a) Pro Plata', modelo: 'NOTHING PHONE (4a) PRO 256GB 12GB PLATA T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739906', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) · 256GB 8GB', corto: 'Phone (4a) Negro', modelo: 'NOTHING PHONE (4a) 256GB 8GB NEGRO T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739907', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4a) · 256GB 8GB', corto: 'Phone (4a) Blanco', modelo: 'NOTHING PHONE (4a) 256GB 8GB BLANC T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739909', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4b) · 128GB 8GB', corto: 'Phone (4b) Azul', modelo: 'NOTHING PHONE (4b) 128GB 8GB AZUL T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739910', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4b) · 128GB 8GB', corto: 'Phone (4b) Blanco', modelo: 'NOTHING PHONE (4b) 128GB 8GB BLANC T/U', hasta: '2026-12-31' },
  { cat: 'telefonia', sku: '37739911', marca: 'Nothing', plan: 'Reemplazo', grupo: 'Phone (4b) · 128GB 8GB', corto: 'Phone (4b) Negro', modelo: 'NOTHING PHONE (4b) 128GB 8GB NEGRO T/U', hasta: '2026-12-31' },
  // Cómputo · laptops con EG gratis Reparación 1 año (07/12 al 31/12)
  { cat: 'computo', sku: '36581917', marca: 'HP', grupo: 'HP', corto: '15-fc0276la · Ryzen 7 7730U 16GB 1TB', modelo: '15-fc0276la R7-7730U 16GB 1TB SSD', hasta: '2026-12-31' },
  { cat: 'computo', sku: '35633632', marca: 'HP', grupo: 'HP', corto: '15-fd0254la · Core i5-1334U 8/512', modelo: '15-fd0254la FHD i5-1334U 08GB 512GB SSD', hasta: '2026-12-31' },
  { cat: 'computo', sku: '36674659', marca: 'Lenovo', grupo: 'Lenovo', corto: 'LOQ 15IRX10 · Core i7 16/512', modelo: 'NB LOQ 15IRX10 I7 16G 512G 11S', hasta: '2026-12-31' },
  { cat: 'computo', sku: '37284163', marca: 'ASUS', grupo: 'ASUS', corto: 'Vivobook 15 X1504VA · Core 5 120U 8/512', modelo: 'X1504VA-E84344W C5-120U/512G PCIE G4 SSD/DDR5 8G', hasta: '2026-12-31' },
  { cat: 'computo', sku: '37248818', marca: 'Acer', grupo: 'Acer', corto: 'Nitro Lite 16 · Ci5 8/512 · RTX 3050 Rojo', modelo: '16 (165) CI5 (13) 8/512 3050 RED NL16-71G-580G', hasta: '2026-12-31' },
  { cat: 'computo', sku: '35963931', marca: 'Acer', grupo: 'Acer', corto: 'Nitro Lite 16 · Ci5 8/512 · RTX 3050', modelo: 'GM 16 CI5 (13) 8/512 3050 16 (165) NL16-71G-52K', hasta: '2026-12-31' },
  { cat: 'computo', sku: '34746471', marca: 'Acer', grupo: 'Acer', corto: 'Nitro V 15 · Ryzen 5 8/512 · RTX 3050', modelo: 'GM R5 (7) 8/512 3050 15 (144) ANV15-41-R0RX', hasta: '2026-12-31' },
  { cat: 'computo', sku: '34746473', marca: 'Acer', grupo: 'Acer', corto: 'Nitro V 15 · Ci5 16GB 1TB · RTX 3050', modelo: 'GM Ci5 (13) 16/1TB 3050 15 (144) ANV15-51-59FX', hasta: '2026-12-31' },
  { cat: 'computo', sku: '34746474', marca: 'Acer', grupo: 'Acer', corto: 'Nitro V 15 · Ci7 16/512 · RTX 3050', modelo: 'GM Ci7 (13) 16/512 3050 W11 15 (144) ANV15-51-735', hasta: '2026-12-31' },
  { cat: 'computo', sku: '34746466', marca: 'Acer', grupo: 'Acer', corto: 'Aspire Lite 15 · Ci5 8/512', modelo: 'NB Ci5 (12H) 8/512 W11 15 AL15-71P-53N7', hasta: '2026-12-31' },
  // Línea Blanca · modelos obsoletos y pre obsoletos (stock al 23-24/11: ato = Atocongo, cd = CD Villa El Salvador)
  { cat: 'lineablanca', sku: '27497973', marca: 'Samsung', grupo: 'Refrigeradoras', corto: 'Refrigeradora RS60T5200B1PE', modelo: 'RS60T5200B1PE', ato: 1, cd: 0, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '33405009', marca: 'Samsung', grupo: 'Refrigeradoras', corto: 'Refrigeradora RT38DG6730B1PE', modelo: 'RT38DG6730B1PE', ato: 1, cd: 0, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '36918884', marca: 'Hisense', grupo: 'Refrigeradoras', corto: 'Refrigeradora SBS 529L RS3P558ESA', modelo: 'REF SIDE BY SIDE 529L HISENSE - RS3P558ESA', ato: 1, cd: 0, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '35262608', marca: 'LG', grupo: 'Lavadoras', corto: 'Lavadora WT13BPBK', modelo: 'WT13BPBK.DBMGLGP', ato: 1, cd: 0, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '35424499', marca: 'Hisense', grupo: 'Lavadoras', corto: 'Lavadora 22kg WT5I2223DB', modelo: 'LAVADORA CARGA SUPERIOR 22KG WT5I2223DB HISENSE', ato: 1, cd: 36, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34897606', marca: 'Indurama', grupo: 'Lavadoras', corto: 'Lavadora LRI-13DGR', modelo: 'LAVADORA AUTOMATICA LRI-13DGR', ato: 1, cd: 48, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '35564343', marca: 'Electrolux', grupo: 'Lavadoras', corto: 'Lavadora 13kg EWIJ13F2XSYG', modelo: 'Lavadora EWIJ13F2XSYG Electrolux Carga Superior 13', ato: 1, cd: 0, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34258722', marca: 'Electrolux', grupo: 'Cocinas', corto: 'Cocina 5 quemadores a gas', modelo: 'Cocina Freestanding Gas 5 Quemadores Electrolux', ato: 1, cd: 0, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34672177', marca: 'Electrolux', grupo: 'Otros', corto: 'Freidora EAF31 4L Rojo', modelo: 'Freidora Efficient 4L Rojo Electrolux EAF31', ato: 3, cd: 0, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '36570172', marca: 'Midea', grupo: 'Refrigeradoras', corto: 'Refrigeradora MDRS710FGR46PE', modelo: 'REFRIGERADORA MIDEA MDRS710FGR46PE', ato: 0, cd: 99, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34194193', marca: 'Hisense', grupo: 'Refrigeradoras', corto: 'Refrigeradora 379L RT3N375NMC', modelo: 'REFRIGERADORA TOP MOUNT 379L HISENSE - RT3N375NMC', ato: 0, cd: 76, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '35788421', marca: 'Hisense', grupo: 'Refrigeradoras', corto: 'Refrigeradora 324L RT3N320NMC', modelo: 'REFRIGERADORA TOP MOUNT 324L RT3N320NMC HISENSE', ato: 0, cd: 78, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '36570181', marca: 'Midea', grupo: 'Refrigeradoras', corto: 'Refrigeradora MDRT489MTR28PEWD', modelo: 'REFRIGERADORA MIDEA MDRT489MTR28PEWD', ato: 0, cd: 43, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34194190', marca: 'Hisense', grupo: 'Refrigeradoras', corto: 'Refrigeradora SBS 631L RS5P668NMCA', modelo: 'REFRIGERADORA SBS 631L HISENSE RS5P668NMCA', ato: 0, cd: 25, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '37070997', marca: 'Hisense', grupo: 'Refrigeradoras', corto: 'Refrigeradora RT319WL6B', modelo: 'RT319WL6B', ato: 0, cd: 24, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34255074', marca: 'Indurama', grupo: 'Refrigeradoras', corto: 'Refrigeradora RI-389I', modelo: 'REFRIGERADORA RI-389I', ato: 0, cd: 22, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34498238', marca: 'Indurama', grupo: 'Refrigeradoras', corto: 'Refrigeradora RI-359I', modelo: 'REFRIGERADORA RI-359I', ato: 0, cd: 7, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '35071988', marca: 'LG', grupo: 'Refrigeradoras', corto: 'Refrigeradora GM57SPM', modelo: 'GM57SPM.AEPGLPR', ato: 0, cd: 2, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '35621539', marca: 'Hisense', grupo: 'Lavadoras', corto: 'Lavadora 18kg WT3W1823UT', modelo: 'LAVADORA CARGA SUPERIOR 18KG WT3W1823UT HISENSE', ato: 0, cd: 191, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '35424498', marca: 'Hisense', grupo: 'Lavadoras', corto: 'Lavadora 16kg WT3K1623UT', modelo: 'LAVADORA CARGA SUPERIOR 16KG WT3K1623UT HISENSE', ato: 0, cd: 71, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '34090247', marca: 'Mabe', grupo: 'Lavadoras', corto: 'Centro de lavado MCLP2440PSDG0', modelo: 'CENTRO DE LAVADO MABE - MCLP2440PSDG0', ato: 0, cd: 17, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '37186036', marca: 'Indurama', grupo: 'Cocinas', corto: 'Cocina Goya', modelo: 'COCINA GOYA', ato: 0, cd: 45, hasta: '2026-11-29' },
  { cat: 'lineablanca', sku: '37186035', marca: 'Indurama', grupo: 'Cocinas', corto: 'Cocina Fontana', modelo: 'COCINA FONTANA', ato: 0, cd: 22, hasta: '2026-11-29' },
];

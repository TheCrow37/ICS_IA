import { CATEGORIAS } from './productos.js';

const mismoId = (a, b) => String(a) === String(b);
const esNumeroFinito = (valor) => typeof valor === 'number' && Number.isFinite(valor);
const redondearPrecio = (valor) => Math.round((valor + Number.EPSILON) * 100) / 100;

/** Valida los campos del producto y que el id no esté usado. Devuelve [] si es válido.
 * @param {Object[]} productos Lista actual, usada para detectar ids repetidos.
 * @param {Object} producto Producto que se desea validar.
 * @returns {string[]} Mensajes de error; [] si no hay errores.
 */
export const validarProducto = (productos, producto) => {
  const reglas = [
    [!producto || !Number.isInteger(Number(producto.id)) || Number(producto.id) <= 0, 'El id debe ser un entero mayor que 0.'],
    [!producto || typeof producto.nombre !== 'string' || producto.nombre.trim() === '', 'El nombre es obligatorio.'],
    [!producto || !CATEGORIAS.includes(producto.categoria), 'La categoría no es válida.'],
    [!producto || !esNumeroFinito(producto.precio) || producto.precio < 0, 'El precio debe ser un número finito mayor o igual que 0.'],
    [!producto || !Number.isInteger(producto.stock) || producto.stock < 0, 'El stock debe ser un entero mayor o igual que 0.'],
    [!producto || typeof producto.enOferta !== 'boolean', 'enOferta debe ser true o false.'],
    [Boolean(producto) && productos.some((p) => mismoId(p.id, producto.id)), 'Ya existe un producto con ese id.'],
  ];
  return reglas.filter(([hayError]) => hayError).map(([, mensaje]) => mensaje);
};

/** Añade el producto únicamente si pasa la validación; si no, devuelve la lista original como copia.
 * @param {Object[]} productos Lista de productos.
 * @param {Object} nuevoProducto Producto a añadir.
 * @returns {Object[]} Lista nueva.
 */
export const agregarProducto = (productos, nuevoProducto) => validarProducto(productos, nuevoProducto).length ? [...productos] : [...productos, { ...nuevoProducto }];

/** Sustituye los datos del producto indicado; ignora ids no encontrados o datos inválidos.
 * @param {Object[]} productos Lista de productos.
 * @param {number|string} id Id del producto.
 * @param {Object} cambios Campos que se actualizarán.
 * @returns {Object[]} Lista nueva.
 */
export const actualizarProducto = (productos, id, cambios) => {
  const actual = productos.find((p) => mismoId(p.id, id));
  if (!actual) return [...productos];
  const actualizado = { ...actual, ...cambios, id: actual.id };
  const sinActual = productos.filter((p) => !mismoId(p.id, id));
  if (validarProducto(sinActual, actualizado).length) return [...productos];
  return productos.map((p) => mismoId(p.id, id) ? actualizado : p);
};

/** Elimina un producto por id.
 * @param {Object[]} productos Lista de productos.
 * @param {number|string} id Id del producto.
 * @returns {Object[]} Lista nueva.
 */
export const eliminarProducto = (productos, id) => productos.filter((p) => !mismoId(p.id, id));

/** Suma unidades al stock si la cantidad es un entero positivo.
 * @param {Object[]} productos Lista de productos.
 * @param {number|string} id Id del producto.
 * @param {number} cantidad Unidades que llegan.
 * @returns {Object[]} Lista nueva.
 */
export const reponerStock = (productos, id, cantidad) => Number.isInteger(cantidad) && cantidad > 0 ? productos.map((p) => mismoId(p.id, id) ? { ...p, stock: p.stock + cantidad } : p) : [...productos];

/** Resta unidades; si la cantidad supera el stock o no es válida, no modifica la lista.
 * @param {Object[]} productos Lista de productos.
 * @param {number|string} id Id del producto.
 * @param {number} cantidad Unidades vendidas.
 * @returns {Object[]} Lista nueva.
 */
export const venderProducto = (productos, id, cantidad) => {
  const p = productos.find((item) => mismoId(item.id, id));
  if (!Number.isInteger(cantidad) || cantidad <= 0 || !p || cantidad > p.stock) return [...productos];
  return productos.map((item) => mismoId(item.id, id) ? { ...item, stock: item.stock - cantidad } : item);
};

/** Activa o desactiva la oferta de un producto.
 * @param {Object[]} productos Lista de productos.
 * @param {number|string} id Id del producto.
 * @param {boolean} enOferta Estado deseado.
 * @returns {Object[]} Lista nueva.
 */
export const cambiarOferta = (productos, id, enOferta) => typeof enOferta === 'boolean' ? productos.map((p) => mismoId(p.id, id) ? { ...p, enOferta } : p) : [...productos];

/** Busca por id numérico o textual; devuelve null si no existe.
 * @param {Object[]} productos Lista de productos.
 * @param {number|string} id Id que se busca.
 * @returns {Object|null} Producto o null.
 */
export const obtenerProductoPorId = (productos, id) => productos.find((p) => mismoId(p.id, id)) ?? null;

/** Busca coincidencias parciales por nombre, sin distinguir mayúsculas; texto vacío devuelve [].
 * @param {Object[]} productos Lista de productos.
 * @param {string} texto Texto buscado.
 * @returns {Object[]} Coincidencias.
 */
export const buscarProductosPorNombre = (productos, texto = '') => {
  const consulta = String(texto).trim().toLocaleLowerCase();
  return consulta ? productos.filter((p) => p.nombre.toLocaleLowerCase().includes(consulta)) : [];
};

/** Filtra por categoría; «Todas» devuelve una copia con todos los productos.
 * @param {Object[]} productos Lista de productos.
 * @param {string} categoria Categoría o «Todas».
 * @returns {Object[]} Productos coincidentes.
 */
export const filtrarPorCategoria = (productos, categoria = 'Todas') => categoria === 'Todas' ? [...productos] : productos.filter((p) => p.categoria === categoria);

/** Devuelve solo productos en oferta.
 * @param {Object[]} productos Lista de productos.
 * @returns {Object[]} Productos en oferta.
 */
export const productosEnOferta = (productos) => productos.filter((p) => p.enOferta);

/** Devuelve productos con stock igual a cero.
 * @param {Object[]} productos Lista de productos.
 * @returns {Object[]} Productos agotados.
 */
export const productosAgotados = (productos) => productos.filter((p) => p.stock === 0);

/** Ordena por nombre, precio o stock; precio y nombre ascendente por defecto, sin mutar la entrada.
 * @param {Object[]} productos Lista de productos.
 * @param {string} campo Campo: nombre, precio o stock.
 * @param {string} direccion «asc» o «desc».
 * @returns {Object[]} Lista ordenada; campo inválido devuelve una copia sin ordenar.
 */
export const ordenarProductos = (productos, campo = 'nombre', direccion = 'asc') => {
  if (!['nombre', 'precio', 'stock'].includes(campo)) return [...productos];
  const factor = direccion === 'desc' ? -1 : 1;
  return [...productos].sort((a, b) => {
    const comparacion = typeof a[campo] === 'string' ? a[campo].localeCompare(b[campo], 'es') : a[campo] - b[campo];
    return comparacion * factor;
  });
};

/** Aplica un descuento porcentual a una categoría y redondea los precios a dos decimales.
 * @param {Object[]} productos Lista de productos.
 * @param {string} categoria Categoría afectada.
 * @param {number} porcentaje Descuento entre 0 y 100.
 * @returns {Object[]} Lista nueva.
 */
export const aplicarDescuentoCategoria = (productos, categoria, porcentaje) => {
  if (!Number.isFinite(porcentaje) || porcentaje < 0 || porcentaje > 100) return [...productos];
  return productos.map((p) => p.categoria === categoria ? { ...p, precio: redondearPrecio(p.precio * (1 - porcentaje / 100)) } : p);
};

/** Cuenta productos de cada categoría, incluyendo categorías con cero productos.
 * @param {Object[]} productos Lista de productos.
 * @returns {Object} Recuento por categoría.
 */
export const contarPorCategoria = (productos) => CATEGORIAS.reduce((cuentas, categoria) => ({ ...cuentas, [categoria]: productos.filter((p) => p.categoria === categoria).length }), {});

/** Calcula el valor total del almacén (precio por stock).
 * @param {Object[]} productos Lista de productos.
 * @returns {number} Valor total.
 */
export const calcularValorAlmacen = (productos) => productos.reduce((total, p) => total + p.precio * p.stock, 0);

/** Suma unidades disponibles.
 * @param {Object[]} productos Lista de productos.
 * @returns {number} Total de unidades.
 */
export const contarUnidadesTotales = (productos) => productos.reduce((total, p) => total + p.stock, 0);

/** Calcula el precio medio; una lista vacía produce 0.
 * @param {Object[]} productos Lista de productos.
 * @returns {number} Precio medio.
 */
export const calcularPrecioMedio = (productos) => productos.length ? productos.reduce((total, p) => total + p.precio, 0) / productos.length : 0;

/** Encuentra el producto de mayor precio; devuelve null si la lista está vacía.
 * @param {Object[]} productos Lista de productos.
 * @returns {Object|null} Producto más caro o null.
 */
export const obtenerProductoMasCaro = (productos) => productos.reduce((maximo, p) => !maximo || p.precio > maximo.precio ? p : maximo, null);

/** Devuelve indicadores generales; el precio medio se redondea a dos decimales.
 * @param {Object[]} productos Lista de productos.
 * @returns {Object} Resumen con cantidad, unidades, valor, precio medio, recuento por categoría y producto más caro.
 */
export const obtenerResumenTienda = (productos) => ({
  cantidadProductos: productos.length,
  unidadesTotales: contarUnidadesTotales(productos),
  valorAlmacen: redondearPrecio(calcularValorAlmacen(productos)),
  precioMedio: redondearPrecio(calcularPrecioMedio(productos)),
  productosPorCategoria: contarPorCategoria(productos),
  productoMasCaro: obtenerProductoMasCaro(productos),
});

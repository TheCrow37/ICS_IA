import { productos } from './productos.js';
import {
  agregarProducto, actualizarProducto, eliminarProducto, reponerStock, venderProducto,
  cambiarOferta, obtenerProductoPorId, buscarProductosPorNombre, filtrarPorCategoria,
  productosEnOferta, productosAgotados, ordenarProductos, aplicarDescuentoCategoria,
  contarPorCategoria, calcularValorAlmacen, contarUnidadesTotales, calcularPrecioMedio,
  obtenerProductoMasCaro, obtenerResumenTienda, validarProducto,
} from './servicio-productos.js';

const nombres = (lista) => lista.map((p) => p.nombre);
const nuevo = { id: 9, nombre: 'Hub USB', categoria: 'Accesorios', precio: 20, stock: 5, enOferta: false };

console.log('--- validarProducto ---');
// Espero: [] para un producto correcto; varios mensajes para datos incorrectos.
console.log(validarProducto(productos, nuevo));
console.log(validarProducto(productos, { ...nuevo, id: 1, nombre: '', precio: -1, categoria: 'Otra' }));

console.log('--- agregarProducto ---');
// Espero: la lista con Hub USB al final; un id duplicado mantiene los 8 productos.
console.log(nombres(agregarProducto(productos, nuevo)));
console.log(agregarProducto(productos, { ...nuevo, id: 1 }).length);

console.log('--- actualizarProducto ---');
// Espero: teclado con stock 20; un id inexistente deja la lista igual.
console.log(actualizarProducto(productos, '1', { stock: 20 })[0]);
console.log(actualizarProducto(productos, 999, { stock: 20 }).length);

console.log('--- eliminarProducto ---');
// Espero: 7 productos al quitar id 1; un id inexistente conserva los 8.
console.log(eliminarProducto(productos, '1').length);
console.log(eliminarProducto(productos, 999).length);

console.log('--- reponerStock ---');
// Espero: stock 15 para id 1; cantidad inválida conserva el stock 12.
console.log(reponerStock(productos, 1, 3)[0].stock);
console.log(reponerStock(productos, 1, 0)[0].stock);

console.log('--- venderProducto ---');
// Espero: stock 10 para id 1; vender más de lo disponible conserva stock 12.
console.log(venderProducto(productos, '1', 2)[0].stock);
console.log(venderProducto(productos, 1, 13)[0].stock);

console.log('--- cambiarOferta ---');
// Espero: teclado en oferta; un id inexistente deja todos los estados iguales.
console.log(cambiarOferta(productos, 1, true)[0].enOferta);
console.log(cambiarOferta(productos, 999, true).length);

console.log('--- obtenerProductoPorId ---');
// Espero: Monitor 27"; id inexistente devuelve null.
console.log(obtenerProductoPorId(productos, '3'));
console.log(obtenerProductoPorId(productos, 99));

console.log('--- buscarProductosPorNombre ---');
// Espero: Monitor 27" y Monitor 24"; texto vacío devuelve [].
console.log(nombres(buscarProductosPorNombre(productos, 'MONITOR')));
console.log(buscarProductosPorNombre(productos, ''));

console.log('--- filtrarPorCategoria ---');
// Espero: 3 periféricos; categoría «Todas» devuelve 8.
console.log(nombres(filtrarPorCategoria(productos, 'Periféricos')));
console.log(filtrarPorCategoria(productos, 'Todas').length);

console.log('--- productosEnOferta ---');
// Espero: Ratón inalámbrico, Auriculares Bluetooth y Monitor 24"; [] con lista vacía.
console.log(nombres(productosEnOferta(productos)));
console.log(productosEnOferta([]));

console.log('--- productosAgotados ---');
// Espero: Ratón inalámbrico y Webcam HD; [] con lista vacía.
console.log(nombres(productosAgotados(productos)));
console.log(productosAgotados([]));

console.log('--- ordenarProductos ---');
// Espero: Alfombrilla XL, Altavoces 2.1, Auriculares Bluetooth; lista vacía -> [].
console.log(nombres(ordenarProductos(productos).slice(0, 3)));
console.log(ordenarProductos([], 'precio'));

console.log('--- aplicarDescuentoCategoria ---');
// Espero: Audio a 71.99 y 58.5; porcentaje inválido deja los precios iguales.
console.log(aplicarDescuentoCategoria(productos, 'Audio', 10).filter((p) => p.categoria === 'Audio').map((p) => p.precio));
console.log(aplicarDescuentoCategoria(productos, 'Audio', 110)[3].precio);

console.log('--- contarPorCategoria ---');
// Espero: Periféricos 3, Monitores 2, Audio 2, Accesorios 1; lista vacía todos a 0.
console.log(contarPorCategoria(productos));
console.log(contarPorCategoria([]));

console.log('--- calcularValorAlmacen ---');
// Espero: 4435.73; lista vacía -> 0.
console.log(calcularValorAlmacen(productos));
console.log(calcularValorAlmacen([]));

console.log('--- contarUnidadesTotales ---');
// Espero: 60; lista vacía -> 0.
console.log(contarUnidadesTotales(productos));
console.log(contarUnidadesTotales([]));

console.log('--- calcularPrecioMedio ---');
// Espero aproximadamente 91.42; lista vacía -> 0.
console.log(calcularPrecioMedio(productos));
console.log(calcularPrecioMedio([]));

console.log('--- obtenerProductoMasCaro ---');
// Espero: Monitor 27"; lista vacía -> null.
console.log(obtenerProductoMasCaro(productos));
console.log(obtenerProductoMasCaro([]));

console.log('--- obtenerResumenTienda ---');
// Espero: 8 productos, 60 unidades, almacén 4435.73 y Monitor 27" más caro.
console.log(obtenerResumenTienda(productos));
// Caso límite. Espero todos los totales a 0, categorías a 0 y productoMasCaro null.
console.log(obtenerResumenTienda([]));

console.log('--- ¿Datos originales intactos? ---');
// Espero: los ocho objetos originales exactamente como en productos.js.
console.table(productos);

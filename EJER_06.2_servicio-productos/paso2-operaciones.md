# Paso 2 · Detectar las operaciones

## Cambiar

- El usuario quiere **dar de alta** un producto nuevo si sus datos son válidos y su id no está repetido.
- El usuario quiere **corregir** los datos de un producto existente.
- El usuario quiere **retirar** un producto que ya no vende.
- El usuario quiere **reponer** unidades de un producto.
- El usuario quiere **descontar** unidades cuando vende, sin permitir que el stock quede negativo; si la cantidad supera el stock, la lista queda igual.
- El usuario quiere **poner** un producto en oferta.
- El usuario quiere **quitar** un producto de oferta.
- El usuario quiere **aplicar** un descuento a los productos de una categoría.

## Buscar y filtrar

- El usuario quiere **consultar** la ficha de un producto por id.
- El usuario quiere **buscar** productos por nombre, sin distinguir mayúsculas y minúsculas; una búsqueda vacía devuelve una lista vacía.
- El usuario quiere **filtrar** productos por categoría; «Todas» muestra todas las categorías.
- El usuario quiere **ver** solo los productos en oferta.
- El usuario quiere **ver** los productos agotados.

## Ordenar

- El usuario quiere **ordenar** la lista por nombre, precio o unidades, en sentido ascendente o descendente.

## Resumir

- El usuario quiere **contar** cuántos productos tiene de cada categoría.
- El usuario quiere **calcular** el valor del almacén sumando precio por unidades.
- El usuario quiere **sumar** las unidades disponibles de todos los productos.
- El usuario quiere **conocer** el precio medio de los productos.
- El usuario quiere **identificar** el producto más caro.
- El usuario quiere **obtener** un resumen general con recuentos, unidades y valor.

## Validar

- El usuario quiere **validar** los campos de un producto y conocer todos los errores antes de darlo de alta.

La cobertura incluye las necesidades expresas: altas, edición y retirada; movimientos de stock y ofertas; consultas, filtros y orden; descuentos; métricas; y validación de datos e ids duplicados.

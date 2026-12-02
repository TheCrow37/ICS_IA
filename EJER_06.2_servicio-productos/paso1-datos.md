# Paso 1 · Conocer los datos

| Campo | Tipo | Ejemplo | Reglas |
| --- | --- | --- | --- |
| id | entero (number) | 2 | Obligatorio, entero mayor que 0 y único. |
| nombre | string | Monitor 27" | Obligatorio; no puede quedar vacío ni contener solo espacios. |
| categoria | string | Monitores | Obligatoria; debe ser una de: Accesorios, Audio, Monitores o Periféricos. |
| precio | number | 79.99 | Obligatorio; número finito mayor o igual que 0. Puede tener decimales. |
| stock | number | 7 | Obligatorio; entero mayor o igual que 0. No puede tener decimales ni ser negativo. |
| enOferta | boolean | true | Obligatorio; solo puede ser `true` o `false`. |

## Operaciones sobre los campos

1. Tiene sentido ordenar por `nombre`, `precio` o `stock` (unidades disponibles).
2. Tiene sentido filtrar por `categoria`, `enOferta` y disponibilidad (`stock` igual a 0). También se puede buscar por `nombre`.
3. Se pueden calcular el valor del almacén (`precio × stock`), las unidades totales, el precio medio, recuentos por categoría y el producto más caro.

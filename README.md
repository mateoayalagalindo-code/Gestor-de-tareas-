# Gestor de tareas

Aplicación de consola en JavaScript (Node.js 20 o superior) que administra tareas en memoria: crear, listar, buscar, actualizar, eliminar, filtrar y generar estadísticas.

## Estructura

- `src/tareas.js`: funciones de negocio.
- `src/main.js`: demostración en consola.
- `tests/tareas.test.js`: pruebas con el módulo nativo `node:test`.

## Comandos

```
npm start
npm test
```

## Decisiones de diseño

- Ninguna función modifica el arreglo recibido: devuelven arreglos nuevos con spread, `map()` y `filter()`.
- Los estados permitidos son `pendiente`, `en_progreso` y `completada`, y se validan en una función auxiliar.
- El título se valida con `trim()` para rechazar cadenas vacías o solo espacios.
- El id nuevo se calcula con `reduce()` como el mayor id existente más uno, lo que lo mantiene único aunque se eliminen tareas.
- `sort()` se aplica sobre una copia (`[...tareas]`) para no mutar el original.

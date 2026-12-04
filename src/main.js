import {
  agregarTarea,
  listarTareas,
  buscarTareaPorId,
  actualizarEstadoTarea,
  eliminarTarea,
  filtrarPorEstado,
  obtenerResumen,
  hayTareasPendientes,
  estanTodasCompletadas,
  ordenarTareasPorTitulo,
  obtenerTitulos,
} from "./tareas.js";

let tareas = [];

tareas = agregarTarea(tareas, "Estudiar JavaScript");
tareas = agregarTarea(tareas, "Hacer el taller de SQL");
tareas = agregarTarea(tareas, "Preparar la exposición");

console.log("1. Tareas registradas:");
console.table(listarTareas(tareas));

tareas = actualizarEstadoTarea(tareas, 1, "completada");
tareas = actualizarEstadoTarea(tareas, 2, "en_progreso");
console.log("2. Tarea 1 buscada tras actualizar:", buscarTareaPorId(tareas, 1));

console.log("3. Tareas pendientes:");
console.table(filtrarPorEstado(tareas, "pendiente"));

console.log("4. Resumen:", obtenerResumen(tareas));
console.log("5. ¿Hay pendientes?:", hayTareasPendientes(tareas));
console.log("6. ¿Todas completadas?:", estanTodasCompletadas(tareas));

console.log("7. Ordenadas por título:");
console.table(ordenarTareasPorTitulo(tareas));
console.log("8. Títulos:", obtenerTitulos(tareas));

tareas = eliminarTarea(tareas, 3);
console.log("9. Después de eliminar la tarea 3:");
console.table(tareas);

try {
  agregarTarea(tareas, "   ");
} catch (error) {
  console.log("10. Error esperado:", error.message);
}

try {
  actualizarEstadoTarea(tareas, 1, "cancelada");
} catch (error) {
  console.log("11. Error esperado:", error.message);
}

const ESTADOS = ["pendiente", "en_progreso", "completada"];

function validarTitulo(titulo) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new Error("El título es obligatorio y no puede estar vacío");
  }
}

function validarEstado(estado) {
  if (!ESTADOS.includes(estado)) {
    throw new Error(`Estado inválido: ${estado}`);
  }
}

export function agregarTarea(tareas, titulo) {
  validarTitulo(titulo);
  const nuevoId = tareas.reduce((max, t) => (t.id > max ? t.id : max), 0) + 1;
  return [...tareas, { id: nuevoId, titulo: titulo.trim(), estado: "pendiente" }];
}

export function listarTareas(tareas) {
  return [...tareas];
}

export function buscarTareaPorId(tareas, id) {
  return tareas.find((t) => t.id === id) ?? null;
}

export function actualizarEstadoTarea(tareas, id, estado) {
  validarEstado(estado);
  if (!tareas.some((t) => t.id === id)) {
    throw new Error(`No existe una tarea con id ${id}`);
  }
  return tareas.map((t) => (t.id === id ? { ...t, estado } : t));
}

export function eliminarTarea(tareas, id) {
  return tareas.filter((t) => t.id !== id);
}

export function filtrarPorEstado(tareas, estado) {
  validarEstado(estado);
  return tareas.filter((t) => t.estado === estado);
}

export function obtenerResumen(tareas) {
  return tareas.reduce(
    (resumen, t) => ({ ...resumen, [t.estado]: resumen[t.estado] + 1 }),
    { pendiente: 0, en_progreso: 0, completada: 0 }
  );
}

export function hayTareasPendientes(tareas) {
  return tareas.some((t) => t.estado === "pendiente");
}

export function estanTodasCompletadas(tareas) {
  return tareas.length > 0 && tareas.every((t) => t.estado === "completada");
}

export function ordenarTareasPorTitulo(tareas) {
  return [...tareas].sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
}

export function obtenerTitulos(tareas) {
  return tareas.map((t) => t.titulo);
}

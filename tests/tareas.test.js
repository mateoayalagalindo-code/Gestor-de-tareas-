import test from "node:test";
import assert from "node:assert/strict";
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
} from "../src/tareas.js";

const base = () => [
  { id: 1, titulo: "Zeta", estado: "pendiente" },
  { id: 2, titulo: "Alfa", estado: "en_progreso" },
  { id: 3, titulo: "Beta", estado: "completada" },
];

test("CP-01 agrega una tarea válida con id único y estado pendiente", () => {
  const original = base();
  const resultado = agregarTarea(original, "Nueva");
  assert.equal(resultado.length, 4);
  assert.deepEqual(resultado[3], { id: 4, titulo: "Nueva", estado: "pendiente" });
  assert.equal(original.length, 3);
});

test("CP-02 rechaza un título formado solo por espacios", () => {
  assert.throws(() => agregarTarea(base(), "    "), /título/);
});

test("CP-03 listar un arreglo vacío devuelve []", () => {
  assert.deepEqual(listarTareas([]), []);
});

test("listar devuelve una copia y no el mismo arreglo", () => {
  const original = base();
  const copia = listarTareas(original);
  assert.deepEqual(copia, original);
  assert.notEqual(copia, original);
});

test("CP-04 un id inexistente devuelve null", () => {
  assert.equal(buscarTareaPorId(base(), 999), null);
});

test("buscar devuelve la tarea con el id indicado", () => {
  assert.deepEqual(buscarTareaPorId(base(), 2), {
    id: 2,
    titulo: "Alfa",
    estado: "en_progreso",
  });
});

test("CP-05 actualiza solo la tarea indicada sin mutar el original", () => {
  const original = base();
  const resultado = actualizarEstadoTarea(original, 1, "completada");
  assert.equal(resultado[0].estado, "completada");
  assert.equal(resultado[1].estado, "en_progreso");
  assert.equal(original[0].estado, "pendiente");
});

test("CP-06 rechaza el estado cancelada", () => {
  assert.throws(() => actualizarEstadoTarea(base(), 1, "cancelada"), /inválido/);
});

test("actualizar rechaza un id inexistente", () => {
  assert.throws(() => actualizarEstadoTarea(base(), 99, "completada"), /No existe/);
});

test("CP-07 elimina una tarea por id", () => {
  const original = base();
  const resultado = eliminarTarea(original, 2);
  assert.equal(resultado.length, 2);
  assert.equal(buscarTareaPorId(resultado, 2), null);
  assert.equal(original.length, 3);
});

test("eliminar un id inexistente devuelve una copia sin cambios", () => {
  const original = base();
  const resultado = eliminarTarea(original, 99);
  assert.deepEqual(resultado, original);
  assert.notEqual(resultado, original);
});

test("CP-08 filtra solo las tareas pendientes", () => {
  const resultado = filtrarPorEstado(base(), "pendiente");
  assert.equal(resultado.length, 1);
  assert.ok(resultado.every((t) => t.estado === "pendiente"));
});

test("filtrar rechaza estados no permitidos", () => {
  assert.throws(() => filtrarPorEstado(base(), "otro"), /inválido/);
});

test("CP-09 el resumen cuenta una tarea por estado", () => {
  assert.deepEqual(obtenerResumen(base()), {
    pendiente: 1,
    en_progreso: 1,
    completada: 1,
  });
});

test("el resumen de un arreglo vacío incluye las tres claves en cero", () => {
  assert.deepEqual(obtenerResumen([]), {
    pendiente: 0,
    en_progreso: 0,
    completada: 0,
  });
});

test("CP-10 hay pendientes cuando alguna tarea está pendiente", () => {
  assert.equal(hayTareasPendientes(base()), true);
  assert.equal(hayTareasPendientes([]), false);
});

test("CP-11 todas completadas con arreglo vacío devuelve false", () => {
  assert.equal(estanTodasCompletadas([]), false);
});

test("todas completadas devuelve true solo si todas lo están", () => {
  const completas = [
    { id: 1, titulo: "A", estado: "completada" },
    { id: 2, titulo: "B", estado: "completada" },
  ];
  assert.equal(estanTodasCompletadas(completas), true);
  assert.equal(estanTodasCompletadas(base()), false);
});

test("CP-12 ordena por título sin modificar el original", () => {
  const original = base();
  const resultado = ordenarTareasPorTitulo(original);
  assert.deepEqual(obtenerTitulos(resultado), ["Alfa", "Beta", "Zeta"]);
  assert.deepEqual(obtenerTitulos(original), ["Zeta", "Alfa", "Beta"]);
});

test("CP-13 obtiene los títulos en el orden recibido", () => {
  assert.deepEqual(obtenerTitulos(base()), ["Zeta", "Alfa", "Beta"]);
});

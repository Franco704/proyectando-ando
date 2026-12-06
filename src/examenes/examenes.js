// Todos los exámenes resueltos en una sola lista, con nombre legible y bloque temático de cada ítem.
import { FINALES } from './finales.js';
import { PARCIALES_TOMADOS } from './parciales.js';

const NOMBRE = { 1: 'primer parcial', 2: 'segundo parcial', integral: 'integral' };
const nombreParcial = (p) => {
  const rec = p.id.startsWith('r');
  const cual = NOMBRE[p.parcial];
  return rec ? `Recuperatorio del ${cual} del ${p.fecha}` : `${cual[0].toUpperCase()}${cual.slice(1)} del ${p.fecha}`;
};
const tipoParcial = (p) => (p.parcial === 'integral' ? 'integral' : `parcial${p.parcial}`);

export const EXAMENES = [
  ...FINALES.map((f) => ({ ...f, tipo: 'final', nombre: /^\d/.test(f.fecha) ? `Final del ${f.fecha}` : f.fecha, nota: f.nota || f.detalle })),
  ...PARCIALES_TOMADOS.map((p) => ({ ...p, tipo: tipoParcial(p), nombre: nombreParcial(p), nota: p.detalle })),
];

export const examenPorId = (id) => EXAMENES.find((e) => e.id === id);

// Los ítems de todos los exámenes que se estudian en un módulo
export const itemsDeModulo = (id) => EXAMENES.flatMap((e) => e.items.filter((i) => i.tema === id).map((i) => ({ ...i, examen: e })));

// Bloques del simulacro de final: los tres grandes temas que se reparten las preguntas de teoría y práctica
export const BLOQUES = [
  { id: 'algebra', titulo: 'Matrices, determinantes y sistemas', modulos: [1, 4] },
  { id: 'vectores', titulo: 'Vectores, espacios vectoriales, recta y plano', modulos: [5, 7] },
  { id: 'conicas', titulo: 'Cónicas y cuádricas', modulos: [8, 11] },
];
export const bloqueDe = (tema) => {
  const n = +tema.slice(1);
  return BLOQUES.find((b) => n >= b.modulos[0] && n <= b.modulos[1]).id;
};

// Cuántas veces apareció cada módulo en los exámenes, de más a menos
export function rankingTemas(tipo = null) {
  const cuenta = {};
  for (const e of EXAMENES) {
    if (tipo && e.tipo !== tipo) continue;
    for (const i of e.items) cuenta[i.tema] = (cuenta[i.tema] || 0) + 1;
  }
  return Object.entries(cuenta).map(([id, veces]) => ({ id, veces })).sort((a, b) => b.veces - a.veces);
}

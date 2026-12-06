// Vectores de Rⁿ como arreglos. Producto escalar, vectorial y mixto, proyecciones y ángulos.
import { limpiar, esCero } from './numeros.js';
import { rango } from './matrices.js';

export const sumar = (u, v) => u.map((x, i) => x + v[i]);
export const restar = (u, v) => u.map((x, i) => x - v[i]);
export const por = (k, u) => u.map((x) => k * x);
export const punto = (u, v) => limpiar(u.reduce((s, x, i) => s + x * v[i], 0));
export const norma = (u) => Math.hypot(...u);
export const unitario = (u) => por(1 / norma(u), u);

export const cruz = ([a1, a2, a3], [b1, b2, b3]) => [a2 * b3 - a3 * b2, a3 * b1 - a1 * b3, a1 * b2 - a2 * b1].map(limpiar);
export const mixto = (a, b, c) => punto(a, cruz(b, c));

// Ángulo en grados (la cátedra lo pide así).
export const angulo = (u, v) => (Math.acos(Math.max(-1, Math.min(1, punto(u, v) / (norma(u) * norma(v))))) * 180) / Math.PI;

// Proyección escalar de u sobre v: (u·v)/|v|. Vectorial: (u·v)/|v|² · v
export const proyEscalar = (u, v) => punto(u, v) / norma(v);
export const proyVectorial = (u, v) => por(punto(u, v) / punto(v, v), v).map(limpiar);

// Cosenos directores
export const directores = (u) => u.map((x) => x / norma(u));

export const paralelos = (u, v) => (u.length === 3 ? cruz(u, v).every(esCero) : esCero(u[0] * v[1] - u[1] * v[0]));
export const perpendiculares = (u, v) => esCero(punto(u, v));

// Un conjunto es LI si el rango de la matriz que forman es igual a la cantidad de vectores.
export const sonLI = (vs) => rango(vs) === vs.length;
export const dimensionGenerado = (vs) => rango(vs);

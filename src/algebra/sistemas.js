// Sistemas A·X = B: clasificación por Rouché-Frobenius y resolución por Gauss-Jordan.
import { rango, rref, det, menor, transpuesta, producto, inversa } from './matrices.js';
import { esCero, limpiar } from './numeros.js';

export const ampliada = (A, b) => A.map((f, i) => [...f, b[i]]);

// { rA, rAmp, n, tipo: 'SCD' | 'SCI' | 'SI', libres }
export function clasificar(A, b) {
  const n = A[0].length;
  const rA = rango(A), rAmp = rango(ampliada(A, b));
  const tipo = rA !== rAmp ? 'SI' : rA === n ? 'SCD' : 'SCI';
  return { rA, rAmp, n, tipo, libres: tipo === 'SCI' ? n - rA : 0 };
}

export const NOMBRE = {
  SCD: 'compatible determinado (solución única)',
  SCI: 'compatible indeterminado (infinitas soluciones)',
  SI: 'incompatible (sin solución)',
};

// Solución general: X = particular + Σ t_k · direcciones_k. null si es incompatible.
export function resolver(A, b) {
  const n = A[0].length;
  const c = clasificar(A, b);
  if (c.tipo === 'SI') return null;
  const { R, pivotes } = rref(ampliada(A, b), { columnas: n });
  const libres = [...Array(n).keys()].filter((j) => !pivotes.includes(j));
  const particular = Array(n).fill(0);
  pivotes.forEach((col, f) => (particular[col] = limpiar(R[f][n])));
  const direcciones = libres.map((l) => {
    const v = Array(n).fill(0);
    v[l] = 1;
    pivotes.forEach((col, f) => (v[col] = limpiar(-R[f][l])));
    return v;
  });
  return { ...c, particular, direcciones, libres };
}

// Regla de Cramer: x_j = |A_j| / |A|. Solo para sistemas cuadrados con |A| ≠ 0.
export function cramer(A, b) {
  const d = det(A);
  if (esCero(d)) return null;
  return A[0].map((_, j) => limpiar(det(A.map((f, i) => f.map((x, k) => (k === j ? b[i] : x)))) / d));
}

// Mínimos cuadrados: x̂ = (AᵀA)⁻¹Aᵀb (pseudo-inversa por izquierda).
export function minimosCuadrados(A, b) {
  const At = transpuesta(A);
  const inv = inversa(producto(At, A));
  if (!inv) return null;
  return producto(producto(inv, At), b.map((x) => [x])).map((f) => f[0]);
}

export { menor };

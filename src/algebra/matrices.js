// Matrices como arreglos de filas: [[1, 2], [3, 4]]. Funciones puras; nunca modifican lo que reciben.
import { EPS, esCero, limpiar } from './numeros.js';

export const copiar = (A) => A.map((f) => [...f]);
export const orden = (A) => [A.length, A[0]?.length ?? 0];
export const identidad = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
export const nula = (m, n = m) => Array.from({ length: m }, () => Array(n).fill(0));
export const transpuesta = (A) => A[0].map((_, j) => A.map((f) => f[j]));
export const suma = (A, B) => A.map((f, i) => f.map((x, j) => x + B[i][j]));
export const resta = (A, B) => A.map((f, i) => f.map((x, j) => x - B[i][j]));
export const escalar = (k, A) => A.map((f) => f.map((x) => k * x));
export const iguales = (A, B, tol = 1e-7) => A.length === B.length && A.every((f, i) => f.length === B[i].length && f.every((x, j) => Math.abs(x - B[i][j]) < tol));

// Producto: c_ij = Σ_k a_ik · b_kj. Exige columnas de A = filas de B.
export function producto(A, B) {
  if (A[0].length !== B.length) throw new Error(`No se puede multiplicar ${A.length}×${A[0].length} por ${B.length}×${B[0].length}`);
  return A.map((f) => B[0].map((_, j) => limpiar(f.reduce((s, a, k) => s + a * B[k][j], 0))));
}

export function potencia(A, n) {
  let R = identidad(A.length);
  for (let i = 0; i < n; i++) R = producto(R, A);
  return R;
}

// P(A) para un polinomio dado por sus coeficientes de mayor a menor grado: x²-2x+4 -> [1,-2,4]
export function polinomio(coef, A) {
  const n = A.length;
  return coef.reduce((R, c) => suma(producto(R, A), escalar(c, identidad(n))), nula(n));
}

export const menor = (A, i, j) => A.filter((_, f) => f !== i).map((f) => f.filter((_, c) => c !== j));
export const cofactor = (A, i, j) => ((i + j) % 2 ? -1 : 1) * det(menor(A, i, j));
export const matrizCofactores = (A) => A.map((f, i) => f.map((_, j) => limpiar(cofactor(A, i, j))));
export const adjunta = (A) => transpuesta(matrizCofactores(A));

// Determinante por eliminación de Gauss (cada permutación cambia el signo).
export function det(A) {
  const n = A.length;
  if (n !== A[0].length) throw new Error('El determinante solo existe para matrices cuadradas');
  if (n === 1) return A[0][0];
  const M = copiar(A);
  let d = 1;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let f = c + 1; f < n; f++) if (Math.abs(M[f][c]) > Math.abs(M[p][c])) p = f;
    if (esCero(M[p][c])) return 0;
    if (p !== c) { [M[p], M[c]] = [M[c], M[p]]; d = -d; }
    d *= M[c][c];
    for (let f = c + 1; f < n; f++) {
      const k = M[f][c] / M[c][c];
      for (let j = c; j < n; j++) M[f][j] -= k * M[c][j];
    }
  }
  return limpiar(d);
}

// Operaciones elementales sobre filas (índices desde 0). Devuelven una matriz nueva.
export const op = {
  permutar: (A, i, j) => { const M = copiar(A); [M[i], M[j]] = [M[j], M[i]]; return M; },
  multiplicar: (A, i, k) => {
    if (esCero(k)) throw new Error('Multiplicar una fila por 0 no es una operación elemental');
    return A.map((f, r) => (r === i ? f.map((x) => limpiar(k * x)) : [...f]));
  },
  sumar: (A, i, j, k) => A.map((f, r) => (r === i ? f.map((x, c) => limpiar(x + k * A[j][c])) : [...f])), // F_i ← F_i + k·F_j
};

// Forma escalonada reducida (Gauss-Jordan). Con pasos = true devuelve también la lista de operaciones.
export function rref(A, { columnas = A[0].length } = {}) {
  let M = copiar(A);
  const pasos = [], pivotes = [];
  let fila = 0;
  for (let c = 0; c < columnas && fila < M.length; c++) {
    // Como en el pizarrón: el primer pivote no nulo de la columna (así los pasos se parecen a los de clase)
    let p = fila;
    while (p < M.length && esCero(M[p][c])) p++;
    if (p === M.length) continue;
    if (p !== fila) { M = op.permutar(M, p, fila); pasos.push({ tipo: 'permutar', i: fila, j: p, M }); }
    const piv = M[fila][c];
    if (!esCero(piv - 1)) { M = op.multiplicar(M, fila, 1 / piv); pasos.push({ tipo: 'multiplicar', i: fila, k: 1 / piv, M }); }
    for (let f = 0; f < M.length; f++) {
      if (f === fila || esCero(M[f][c])) continue;
      const k = -M[f][c];
      M = op.sumar(M, f, fila, k);
      pasos.push({ tipo: 'sumar', i: f, j: fila, k, M });
    }
    pivotes.push(c);
    fila++;
  }
  return { R: M, pasos, pivotes };
}

export const rango = (A) => rref(A).pivotes.length;

export function inversa(A) {
  const n = A.length;
  if (esCero(det(A))) return null;
  const { R } = rref(A.map((f, i) => [...f, ...identidad(n)[i]]), { columnas: n });
  return R.map((f) => f.slice(n).map(limpiar));
}

export const esSimetrica = (A) => iguales(A, transpuesta(A));
export const esAntisimetrica = (A) => iguales(A, escalar(-1, transpuesta(A)));
export const traza = (A) => A.reduce((s, f, i) => s + f[i], 0);

// Matriz definida por su elemento genérico: generar(2, 3, (i, j) => 3*i - j) con i, j desde 1.
export const generar = (m, n, f) => Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => f(i + 1, j + 1)));

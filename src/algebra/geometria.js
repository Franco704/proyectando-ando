// Recta y plano en R³ (y recta en R²): plano Ax + By + Cz + D = 0 guardado como { N, D }, recta P = P₀ + λA.
import { cruz, punto, norma, restar, angulo, sumar, por } from './vectores.js';
import { esCero, limpiar } from './numeros.js';
import { resolver } from './sistemas.js';

// Plano por un punto y una normal: Ax + By + Cz + D = 0 -> { N: [A,B,C], D } (convención general, con +D)
export const planoPuntoNormal = (P0, N) => ({ N, D: limpiar(-punto(N, P0)) });
export const planoTresPuntos = (P0, P1, P2) => planoPuntoNormal(P0, cruz(restar(P1, P0), restar(P2, P0)));
export const enPlano = ({ N, D }, P) => esCero(punto(N, P) + D);

// Distancia de un punto a un plano Ax+By+Cz+D=0
export const distPuntoPlano = (P, { N, D }) => Math.abs(punto(N, P) + D) / norma(N);

// Distancia de un punto a la recta P0 + λA: |A × (P − P0)| / |A|
export const distPuntoRecta = (P, P0, A) => norma(cruz(A, restar(P, P0))) / norma(A);

// Mínima distancia entre rectas alabeadas: |(P2 − P1)·(A1 × A2)| / |A1 × A2|
export function distRectas(P1, A1, P2, A2) {
  const n = cruz(A1, A2);
  if (esCero(norma(n))) return distPuntoRecta(P2, P1, A1); // paralelas
  return Math.abs(punto(restar(P2, P1), n)) / norma(n);
}

// Ángulos (en grados, el agudo): entre planos usa las normales; recta-plano es el complemento del de A con N.
export const anguloPlanos = (N1, N2) => { const a = angulo(N1, N2); return a > 90 ? 180 - a : a; };
export const anguloRectas = anguloPlanos;
export const anguloRectaPlano = (A, N) => 90 - anguloPlanos(A, N);

// Recta intersección de dos planos: dirección N1 × N2 y un punto que cumple ambas ecuaciones.
export function interseccionPlanos(p1, p2) {
  const A = cruz(p1.N, p2.N);
  if (A.every(esCero)) return null; // paralelos o coincidentes
  const sol = resolver([p1.N, p2.N], [-p1.D, -p2.D]);
  return { P0: sol.particular, A };
}

// Intersección recta-plano: N·(P0 + λA) + D = 0
export function interseccionRectaPlano(P0, A, { N, D }) {
  const den = punto(N, A);
  if (esCero(den)) return null;
  const l = -(punto(N, P0) + D) / den;
  return sumar(P0, por(l, A)).map(limpiar);
}

// Recta en R²: Ax + By + C = 0
export const distPuntoRecta2 = ([x, y], [A, B, C]) => Math.abs(A * x + B * y + C) / Math.hypot(A, B);

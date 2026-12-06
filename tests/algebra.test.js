// Los resultados numéricos de los exámenes resueltos, recalculados con el motor de src/algebra.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../src/algebra/matrices.js';
import * as S from '../src/algebra/sistemas.js';
import * as V from '../src/algebra/vectores.js';
import * as G from '../src/algebra/geometria.js';
import { analizar } from '../src/algebra/conicas.js';

const cerca = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg}: ${a} ≠ ${b}`);
const iguales = (A, B, msg) => assert.ok(M.iguales(A, B), `${msg}: ${JSON.stringify(A)}`);

test('primer parcial', () => {
  const A = [[1, 3, 0], [0, 1, 3], [3, 0, 2]];
  const B = M.resta(M.escalar(3, M.identidad(3)), A);
  iguales(M.producto(B, B), [[4, -12, 9], [9, 4, -9], [-9, 9, 1]], '1P 2024 P1');
  const r = S.resolver([[1, 2, -1], [2, 5, -2], [5, 11, -5]], [-1, 1, -2]);
  assert.equal(r.tipo, 'SCI'); assert.deepEqual(r.particular, [-7, 3, 0]); assert.deepEqual(r.direcciones, [[1, 0, 1]]);
  const X = M.producto(M.inversa([[-3, -3], [2, 1]]), M.resta(M.identidad(2), M.producto([[6], [2]], [[2, -2]])));
  iguales(X, [[-23 / 3, 9], [34 / 3, -13]], '1P 2024 P3');
  cerca(M.det([[10, 1, 3, 1, 0], [9, 0, -3, -1, 0], [12, -2, 6, -3, 1], [3, 0, 0, 0, 0], [4, 3, 1, -2, 0]]), 21, '1P 2019 III');
  cerca(M.det([[1, -5, 3], [2, -4, -5], [-3, 15, -9]]), 0, '1P 2019 IV k=-9');
  cerca(M.det([[0, 5, 7, -4], [1, 2, 3, 0], [0, 1, 2, 1], [0, 0, 9, -1]]), 84, '1P 2018 T2 P3');
  cerca(M.det([[1, -2, 0, 3], [6, 3, 5, 0], [-1, 2, 2, 3], [4, -5, 6, 7]]), -492, '1P 2018 T3 P3');
  assert.equal(S.clasificar([[1, 1, 0, 1], [0, 0, 1, -1], [1, 1, -1, 2]], [3, 2, 0]).tipo, 'SI', 'Rec 1P 2022');
  cerca(M.det(M.polinomio([1, -2, 4], [[2, 0, 1], [0, 2, 0], [1, 0, 2]])), 84, 'Rec 1P 2022 noche P2');
});

test('segundo parcial e integrales', () => {
  cerca(G.distPuntoRecta([1, 0, 1], [3, -2, 2], [1, -1, 2]), Math.sqrt(3), '2P 2023 T1 4');
  cerca(G.anguloPlanos([3, -2, 1], [2, -3, 1]), (Math.acos(13 / 14) * 180) / Math.PI, '2P 2023 T2 1');
  const u = (x) => [-1, 0, x], v = (x) => [2, 1, 3 * x], w = (x) => [2, -x, 1];
  for (const x of [0, -0.4]) cerca(V.punto(V.sumar(u(x), v(x)), V.cruz(u(x), w(x))), 1, `2P 2022 T2 P2 x=${x}`);
  assert.deepEqual(V.cruz([-3, 0, 1], [-1, 1, -1]), [-1, -4, -3], 'Integral 2023 1');
  assert.deepEqual(V.cruz([-1, 2, 1], [2, 3, 1]), [-1, 3, -7], 'Integral 2023 2');
  assert.equal(M.rango([[1, 1, 1, 0], [0, 1, 0, 0], [0, 1, 0, 0]]), 2, 'M2x2 con a=0 es LD');
  assert.deepEqual(S.resolver([[1, -2, 2], [1, 0, 1], [1, 0, 2]], [2, 3, 2]).particular, [4, 0, -1], 'Rec integral T1 4');
  assert.equal(M.rango([[5, 1, 4], [2, 0, 2], [4, -2, 6]]), 2, 'Rec integral T2 5');
  iguales(M.producto(M.inversa(M.resta(M.identidad(2), [[2, 1], [0, 3]])), [[-3, 0], [1, 2]]), [[3.5, 1], [-0.5, -1]], 'Rec integral T1 1');
  assert.deepEqual(V.cruz([1, 2, -3], [0, -3, 1]), [-7, -1, -3], 'Rec 2P 2022 P3');
});

test('cónicas de los exámenes', () => {
  const e = analizar({ A: 4, C: 9, D: -48, E: 72, F: 144 });
  assert.equal(e.tipo, 'elipse'); assert.deepEqual(e.centro, [6, -4]); cerca(e.a, 6, 'a'); cerca(e.b, 4, 'b');
  const h = analizar({ A: 9, C: -16, D: -18, E: -64, F: -199 });
  assert.equal(h.tipo, 'hiperbola'); assert.deepEqual(h.centro, [1, -2]); cerca(h.c, 5, 'c');
  const hv = analizar({ A: 9, C: -4, D: -18, E: -16, F: 29 });
  assert.equal(hv.eje, 'y'); cerca(hv.a, 3, 'a vertical');
  const p = analizar({ A: 1, C: 0, D: -6, E: -3, F: 12 });
  assert.deepEqual(p.vertice, [3, 1]); assert.deepEqual(p.foco, [3, 1.75]);
});

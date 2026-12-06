// Cónicas de ejes paralelos a los coordenados: Ax² + Cy² + Dx + Ey + F = 0 (sin término xy).
// Se completan cuadrados y se devuelven todos los elementos, con la notación de la cátedra:
// parábola (y − k)² = 2p(x − h), con p la distancia del foco a la directriz.
import { esCero, limpiar } from './numeros.js';

const r = (x) => limpiar(x);

export function analizar({ A = 0, C = 0, D = 0, E = 0, F = 0 }) {
  if (esCero(A) && esCero(C)) return { tipo: 'recta', nombre: 'Recta (no es una cónica: no hay términos cuadráticos)' };

  // Parábola: falta uno de los cuadrados
  if (esCero(A) || esCero(C)) {
    const horizontal = esCero(A); // aparece y²: eje paralelo al eje x
    const Q = horizontal ? C : A, L = horizontal ? D : E, M = horizontal ? E : D;
    const k = -M / (2 * Q);
    if (esCero(L)) {
      // Q(t − k)² = Qk² − F: dos rectas paralelas, una doble o nada
      const s = (Q * k * k - F) / Q;
      return { tipo: 'degenerada', nombre: s > 0 ? 'Par de rectas paralelas' : esCero(s) ? 'Recta doble' : 'Conjunto vacío', eje: horizontal ? 'x' : 'y' };
    }
    const dosP = -L / Q;
    const h = (Q * k * k - F) / L;
    const p = dosP / 2;
    const V = horizontal ? [h, k] : [k, h];
    const foco = horizontal ? [h + p / 2, k] : [k, h + p / 2];
    return {
      tipo: 'parabola', nombre: 'Parábola', eje: horizontal ? 'x' : 'y',
      vertice: V.map(r), foco: foco.map(r), p: r(Math.abs(p)), dosP: r(dosP), ladoRecto: r(Math.abs(dosP)),
      directriz: r(h - p / 2), // x = … si eje x; y = … si eje y
      abre: horizontal ? (dosP > 0 ? 'derecha' : 'izquierda') : (dosP > 0 ? 'arriba' : 'abajo'),
      e: 1,
    };
  }

  const h = -D / (2 * A), k = -E / (2 * C);
  const K = A * h * h + C * k * k - F; // A(x−h)² + C(y−k)² = K
  const centro = [r(h), r(k)];

  if (A * C > 0) {
    if (esCero(K)) return { tipo: 'degenerada', nombre: 'Un punto', centro };
    if (K / A < 0) return { tipo: 'degenerada', nombre: 'Conjunto vacío (elipse imaginaria)', centro };
    const sx = K / A, sy = K / C;
    if (esCero(A - C)) return { tipo: 'circunferencia', nombre: 'Circunferencia', centro, radio: r(Math.sqrt(sx)), r2: r(sx), e: 0 };
    const eje = sx > sy ? 'x' : 'y';
    const a = Math.sqrt(Math.max(sx, sy)), b = Math.sqrt(Math.min(sx, sy)), c = Math.sqrt(a * a - b * b);
    const sobre = (d) => (eje === 'x' ? [[h - d, k], [h + d, k]] : [[h, k - d], [h, k + d]]).map((P) => P.map(r));
    const menores = (d) => (eje === 'x' ? [[h, k - d], [h, k + d]] : [[h - d, k], [h + d, k]]).map((P) => P.map(r));
    return {
      tipo: 'elipse', nombre: 'Elipse', eje, centro, a: r(a), b: r(b), c: r(c), a2: r(a * a), b2: r(b * b),
      vertices: sobre(a), covertices: menores(b), focos: sobre(c), e: r(c / a), ladoRecto: r((2 * b * b) / a),
    };
  }

  // A·C < 0: hipérbola o par de rectas que se cortan
  if (esCero(K)) return { tipo: 'degenerada', nombre: 'Par de rectas que se cortan en el centro', centro };
  const sx = K / A, sy = K / C;
  const eje = sx > 0 ? 'x' : 'y';
  const a = Math.sqrt(eje === 'x' ? sx : sy), b = Math.sqrt(eje === 'x' ? -sy : -sx), c = Math.sqrt(a * a + b * b);
  const sobre = (d) => (eje === 'x' ? [[h - d, k], [h + d, k]] : [[h, k - d], [h, k + d]]).map((P) => P.map(r));
  return {
    tipo: 'hiperbola', nombre: 'Hipérbola', eje, centro, a: r(a), b: r(b), c: r(c), a2: r(a * a), b2: r(b * b),
    vertices: sobre(a), focos: sobre(c), e: r(c / a), ladoRecto: r((2 * b * b) / a),
    pendienteAsintotas: r(eje === 'x' ? b / a : a / b),
  };
}

// Ecuación canónica en LaTeX a partir del análisis
export function canonica(c) {
  const t = (v, s) => (esCero(v) ? s : `(${s}${v > 0 ? '-' : '+'}${fmt(Math.abs(v))})`);
  if (c.tipo === 'circunferencia') return `${t(c.centro[0], 'x')}^2+${t(c.centro[1], 'y')}^2=${fmt(c.r2)}`;
  if (c.tipo === 'elipse' || c.tipo === 'hiperbola') {
    const [X, Y] = [t(c.centro[0], 'x'), t(c.centro[1], 'y')];
    const [dx, dy] = c.eje === 'x' ? [c.a2, c.b2] : [c.b2, c.a2];
    const sg = c.tipo === 'elipse' ? '+' : '-';
    return c.tipo === 'hiperbola' && c.eje === 'y'
      ? `\\frac{${Y}^2}{${fmt(c.a2)}}-\\frac{${X}^2}{${fmt(c.b2)}}=1`
      : `\\frac{${X}^2}{${fmt(dx)}}${sg}\\frac{${Y}^2}{${fmt(dy)}}=1`;
  }
  if (c.tipo === 'parabola') {
    const [h, k] = c.vertice;
    return c.eje === 'x' ? `${t(k, 'y')}^2=${fmt(c.dosP)}${t(h, 'x')}` : `${t(h, 'x')}^2=${fmt(c.dosP)}${t(k, 'y')}`;
  }
  return '';
}

const fmt = (v) => String(+v.toFixed(4)).replace('.', '{,}');

// ¿Qué cónica es? Solo por los signos de A y C (lo que se pide "identificar" antes de completar cuadrados).
export const generoPorSignos = (A, C) => (esCero(A) || esCero(C) ? 'parabola' : A * C < 0 ? 'hiperbola' : esCero(A - C) ? 'circunferencia' : 'elipse');

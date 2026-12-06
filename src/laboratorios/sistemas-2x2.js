import { clasificar } from '../algebra/sistemas.js';
const r = String.raw;
// Cada ecuación es una recta; resolver el sistema es buscar dónde se cortan.
export default {
  resumen: r`Un sistema de dos ecuaciones con dos incógnitas son **dos rectas**. Si se cortan, hay solución única; si son paralelas, ninguna; si coinciden, infinitas.`,
  observa: [
    r`$|A|\neq0$ equivale a que las rectas tengan distinta pendiente.`,
    r`Con $|A|=0$, el término independiente decide entre paralelas (incompatible) y coincidentes (indeterminado): eso mide $r(A^*)$.`,
  ],
  montar(m) {
    const k = { a: 1, b: 1, c: 3, d: 2, e: -1, f: 0 };
    const formula = m.formula();
    const des = (n, t) => m.deslizador({ etiqueta: t, min: -4, max: 4, paso: 0.5, valor: k[n], formato: (v) => v, alCambiar: (v) => { k[n] = v; l.redibujar(); } });
    m.panel.append(formula, des('a', 'a'), des('b', 'b'), des('c', 'c'), des('d', 'd'), des('e', 'e'), des('f', 'f'));
    const l = m.lienzo({ x: [-5, 5], y: [-5, 5], etiqueta: 'Las dos rectas del sistema' });
    const recta = (A, B, C, color) => {
      if (Math.abs(B) > 1e-9) l.funcion((x) => (C - A * x) / B, { color, ancho: 2.5 });
      else if (Math.abs(A) > 1e-9) l.trazo([[C / A, -50], [C / A, 50]], { color, ancho: 2.5 });
    };
    l.alDibujar(() => {
      const { a, b, c, d, e, f } = k;
      l.ejes();
      recta(a, b, c, l.c.azul);
      recta(d, e, f, l.c.verde);
      const s = (v, x, primero) => (v === 0 ? '' : `${v < 0 ? '-' : primero ? '' : '+'}${Math.abs(v) === 1 ? '' : m.coma(Math.abs(v))}${x}`);
      const eq = (A, B, C) => `${s(A, 'x', true) || ''}${s(B, 'y', !A) || ''}${!A && !B ? '0' : ''}&=${m.coma(C)}`.replace(/−/g, '-');
      formula.fijar(r`\begin{cases}${eq(a, b, c)}\\${eq(d, e, f)}\end{cases}`.replace(/&/g, ''));
      const cl = clasificar([[a, b], [d, e]], [c, f]);
      const det = a * e - b * d;
      let sol = null;
      if (cl.tipo === 'SCD') { sol = [(c * e - b * f) / det, (a * f - c * d) / det]; l.punto(sol, { color: l.c.magenta, radio: 6 }); }
      m.leer(m.dato('|A|', det), m.dato('r(A), r(A*)', `${cl.rA}, ${cl.rAmp}`),
        m.dato('Sistema', { SCD: 'compatible determinado', SCI: 'compatible indeterminado', SI: 'incompatible' }[cl.tipo]),
        sol && m.dato('Solución', `(${+sol[0].toFixed(2)}; ${+sol[1].toFixed(2)})`));
    });
  },
};

const r = String.raw;
const ch = Math.cosh, sh = Math.sinh, c = Math.cos, s = Math.sin;
// Cada cuádrica parametrizada; a, b, c estiran los ejes. Las trazas con z = k se leen en el panel.
const TIPOS = {
  elipsoide: { nombre: 'Elipsoide', tex: r`\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1`, S: (A, B, C) => (u, v) => [A * c(u) * c(v), B * s(u) * c(v), C * s(v)], u: [0, 2 * Math.PI], v: [-Math.PI / 2, Math.PI / 2], traza: 'elipses (para |k| < c), un punto o nada' },
  hiperboloide1: { nombre: 'Hiperboloide de una hoja', tex: r`\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1`, S: (A, B, C) => (u, v) => [A * c(u) * ch(v), B * s(u) * ch(v), C * sh(v)], u: [0, 2 * Math.PI], v: [-1.2, 1.2], traza: 'siempre elipses: es conexo' },
  hiperboloide2: { nombre: 'Hiperboloide de dos hojas', tex: r`-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1`, S: (A, B, C) => (u, v) => [A * c(u) * sh(Math.abs(v)), B * s(u) * sh(Math.abs(v)), Math.sign(v) * C * ch(v)], u: [0, 2 * Math.PI], v: [-1.4, 1.4], traza: 'elipses para |k| > c; nada para |k| < c' },
  cono: { nombre: 'Cono elíptico', tex: r`\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=0`, S: (A, B, C) => (u, v) => [A * v * c(u), B * v * s(u), C * v], u: [0, 2 * Math.PI], v: [-1.5, 1.5], traza: 'elipses; en z = 0, un punto' },
  paraboloide: { nombre: 'Paraboloide elíptico', tex: r`\frac{x^2}{a^2}+\frac{y^2}{b^2}=\frac zc`, S: (A, B, C) => (u, v) => [A * v * c(u), B * v * s(u), C * v * v], u: [0, 2 * Math.PI], v: [0, 1.5], traza: 'elipses para k/c > 0' },
  silla: { nombre: 'Paraboloide hiperbólico (silla)', tex: r`\frac{x^2}{a^2}-\frac{y^2}{b^2}=\frac zc`, S: (A, B, C) => (u, v) => [A * u, B * v, C * (u * u - v * v)], u: [-1.5, 1.5], v: [-1.5, 1.5], traza: 'hipérbolas (dos rectas en z = 0)' },
  cilindro: { nombre: 'Cilindro elíptico', tex: r`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1`, S: (A, B) => (u, v) => [A * c(u), B * s(u), v], u: [0, 2 * Math.PI], v: [-2.5, 2.5], traza: 'la misma elipse para todo k: falta la z' },
};

export default {
  resumen: r`Las cuádricas son las superficies de segundo grado. Elegí una, estirá los semiejes y girala. La forma de reconocerlas es mirar los **signos** y qué variable aparece **sin cuadrado**.`,
  observa: [
    r`Tres cuadrados con signo $+$: elipsoide. Un signo $-$: hiperboloide de **una** hoja. Dos signos $-$: de **dos** hojas.`,
    r`Una variable sin cuadrado (lineal): paraboloide. Si los cuadrados tienen igual signo es elíptico; si no, hiperbólico (silla).`,
    r`Una variable que **no aparece**: cilindro con generatrices paralelas a ese eje.`,
  ],
  async montar(m) {
    let tipo = 'elipsoide', A = 2, B = 1.5, C = 1;
    const e = await m.escena({ rango: 3, etiqueta: 'Superficie cuádrica' });
    const formula = m.formula();
    const des = (et, v, f) => m.deslizador({ etiqueta: et, min: 0.5, max: 3, paso: 0.1, valor: v, formato: (x) => (+x).toFixed(1), alCambiar: (x) => { f(x); dibujar(); } });
    m.panel.append(formula, m.selector({ etiqueta: 'Cuádrica', valor: tipo, opciones: Object.entries(TIPOS).map(([k, t]) => [k, t.nombre]), alCambiar: (k) => { tipo = k; dibujar(); } }),
      des('a', A, (x) => (A = x)), des('b', B, (x) => (B = x)), des('c', C, (x) => (C = x)));
    const dibujar = () => {
      e.limpiar();
      const t = TIPOS[tipo];
      e.parametrizada(t.S(A, B, C), t.u, t.v, { n: 56, opacidad: 0.9, recortarZ: [-3, 3] });
      formula.fijar(t.tex);
      m.leer(m.dato('Trazas z = k', t.traza));
    };
    dibujar();
  },
};

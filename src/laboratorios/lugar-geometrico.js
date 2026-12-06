const r = String.raw;
const f = (x) => +x.toFixed(2);
// Un punto recorre la cónica; las distancias a focos (o a foco y directriz) muestran la propiedad que la define.
export default {
  resumen: r`Cada cónica es un **lugar geométrico**: los puntos que cumplen una condición de distancias. Mové el punto $P$ con el deslizador $t$ y mirá qué se mantiene constante.`,
  observa: [
    r`Elipse: $d(P,F_1)+d(P,F_2)=2a$ en todo punto.`,
    r`Hipérbola: $|d(P,F_1)-d(P,F_2)|=2a$.`,
    r`Parábola: $d(P,F)=d(P,\text{directriz})$. Con la notación de la cátedra, $y^2=2px$ tiene foco $\left(\frac p2,0\right)$ y directriz $x=-\frac p2$.`,
  ],
  montar(m) {
    let tipo = 'elipse', a = 4, b = 2.5, p = 2, t = 0.8;
    const formula = m.formula();
    const sa = m.deslizador({ etiqueta: 'a', min: 0.5, max: 5, paso: 0.1, valor: a, formato: (v) => (+v).toFixed(1), alCambiar: (v) => { a = v; l.redibujar(); } });
    const sb = m.deslizador({ etiqueta: 'b', min: 0.5, max: 5, paso: 0.1, valor: b, formato: (v) => (+v).toFixed(1), alCambiar: (v) => { b = v; l.redibujar(); } });
    const sp = m.deslizador({ etiqueta: 'p', min: 0.5, max: 5, paso: 0.1, valor: p, formato: (v) => (+v).toFixed(1), alCambiar: (v) => { p = v; l.redibujar(); } });
    const visibles = () => { sa.hidden = sb.hidden = tipo === 'parabola'; sp.hidden = tipo !== 'parabola'; };
    m.panel.append(formula, m.selector({ etiqueta: 'Cónica', valor: tipo, opciones: [['elipse', 'Elipse'], ['hiperbola', 'Hipérbola'], ['parabola', 'Parábola']], alCambiar: (v) => { tipo = v; visibles(); l.redibujar(); } }),
      sa, sb, sp, m.deslizador({ etiqueta: 't', min: -3, max: 3, paso: 0.02, valor: t, alCambiar: (v) => { t = v; l.redibujar(); } }));
    visibles();
    const l = m.lienzo({ x: [-7, 7], y: [-5, 5], etiqueta: 'Cónica como lugar geométrico' });
    l.alDibujar((l) => {
      l.ejes();
      const d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
      if (tipo === 'parabola') {
        const F = [p / 2, 0], P = [(t * 2) ** 2 / (2 * p), t * 2];
        l.parametrica((s) => [s * s / (2 * p), s], -8, 8, { color: l.c.azul, ancho: 2.5 });
        l.trazo([[-p / 2, -50], [-p / 2, 50]], { color: l.c.tintaSuave, guiones: [6, 5] });
        l.trazo([P, F], { color: l.c.magenta }); l.trazo([P, [-p / 2, P[1]]], { color: l.c.verde });
        l.punto(F, { color: l.c.magenta, texto: 'F' }); l.punto(P, { color: l.c.tinta, radio: 6, texto: 'P' });
        formula.fijar(r`y^2=${m.coma(f(2 * p))}\,x`);
        m.leer(m.dato('d(P, F)', f(d(P, F))), m.dato('d(P, directriz)', f(P[0] + p / 2)), m.dato('Lado recto 2p', f(2 * p)));
        return;
      }
      const el = tipo === 'elipse', A = Math.max(a, el ? b : 0), c = el ? Math.sqrt(Math.abs(a * a - b * b)) : Math.hypot(a, b);
      const ejeX = !el || a >= b;
      const F1 = ejeX ? [-c, 0] : [0, -c], F2 = ejeX ? [c, 0] : [0, c];
      const P = el ? [a * Math.cos(t * Math.PI / 3), b * Math.sin(t * Math.PI / 3)] : [a * Math.cosh(t / 1.5), b * Math.sinh(t / 1.5)];
      if (el) l.parametrica((s) => [a * Math.cos(s), b * Math.sin(s)], 0, 2 * Math.PI, { color: l.c.azul, ancho: 2.5 });
      else {
        l.parametrica((s) => [a * Math.cosh(s), b * Math.sinh(s)], -3, 3, { color: l.c.azul, ancho: 2.5 });
        l.parametrica((s) => [-a * Math.cosh(s), b * Math.sinh(s)], -3, 3, { color: l.c.azul, ancho: 2.5 });
        l.funcion((x) => (b / a) * x, { color: l.c.tintaSuave, guiones: [5, 5], ancho: 1 });
        l.funcion((x) => (-b / a) * x, { color: l.c.tintaSuave, guiones: [5, 5], ancho: 1 });
      }
      l.trazo([F1, P], { color: l.c.magenta }); l.trazo([F2, P], { color: l.c.verde });
      l.punto(F1, { color: l.c.magenta, texto: 'F₁' }); l.punto(F2, { color: l.c.verde, texto: 'F₂' }); l.punto(P, { color: l.c.tinta, radio: 6, texto: 'P' });
      formula.fijar(r`\frac{x^2}{${m.coma(f(a * a))}}${el ? '+' : '-'}\frac{y^2}{${m.coma(f(b * b))}}=1`);
      const d1 = d(P, F1), d2 = d(P, F2);
      m.leer(m.dato('d(P, F₁)', f(d1)), m.dato('d(P, F₂)', f(d2)), m.dato(el ? 'Suma' : '|Diferencia|', f(el ? d1 + d2 : Math.abs(d1 - d2))),
        m.dato(el ? '2 × semieje mayor' : '2a', f(2 * (el ? A : a))), m.dato('Excentricidad c/a', f(c / (el ? A : a))));
    });
  },
};

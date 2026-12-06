const r = String.raw;
// α·v₁ + β·v₂ con deslizadores; si v₁ y v₂ son paralelos, el generado se reduce a una recta.
export default {
  resumen: r`Una **combinación lineal** de $\vec v_1$ y $\vec v_2$ es $\alpha\vec v_1+\beta\vec v_2$. Moviendo $\alpha$ y $\beta$, ¿a qué puntos se puede llegar? Ese conjunto es el **subespacio generado**. Arrastrá $\vec v_1$ y $\vec v_2$.`,
  observa: [
    r`Si $\vec v_1$ y $\vec v_2$ no son paralelos (LI), se llega a **todo** $\mathbb R^2$: son una base y $\alpha,\beta$ son las coordenadas.`,
    r`Si son paralelos (LD), solo se recorre una **recta por el origen**: el generado tiene dimensión 1.`,
    r`Las líneas de la cuadrícula inclinada son los puntos con $\alpha$ entero o $\beta$ entero.`,
  ],
  montar(m) {
    let v1 = [2, 0.5], v2 = [0.5, 1.5], a = 1, b = 1;
    m.panel.append(
      m.deslizador({ etiqueta: 'α', min: -3, max: 3, paso: 0.1, valor: a, formato: (v) => (+v).toFixed(1), alCambiar: (v) => { a = v; l.redibujar(); } }),
      m.deslizador({ etiqueta: 'β', min: -3, max: 3, paso: 0.1, valor: b, formato: (v) => (+v).toFixed(1), alCambiar: (v) => { b = v; l.redibujar(); } }));
    const l = m.lienzo({ x: [-6, 6], y: [-5, 5], etiqueta: 'Combinación lineal de v1 y v2' });
    l.alDibujar((l) => {
      l.ejes({ marcas: false });
      const d = v1[0] * v2[1] - v1[1] * v2[0];
      const C = (x, y) => [x * v1[0] + y * v2[0], x * v1[1] + y * v2[1]];
      if (Math.abs(d) > 1e-9) for (let k = -8; k <= 8; k++) {
        l.trazo([C(k, -8), C(k, 8)], { color: l.c.verde, ancho: 1, opacidad: 0.3 });
        l.trazo([C(-8, k), C(8, k)], { color: l.c.azul, ancho: 1, opacidad: 0.3 });
      } else {
        const dir = Math.hypot(...v1) > 1e-9 ? v1 : v2;
        l.trazo([[-40 * dir[0], -40 * dir[1]], [40 * dir[0], 40 * dir[1]]], { color: l.c.magenta, ancho: 4, opacidad: 0.5 });
      }
      const w = C(a, b);
      l.flecha([0, 0], [a * v1[0], a * v1[1]], { color: l.c.azul, ancho: 1.5 });
      l.flecha([a * v1[0], a * v1[1]], [b * v2[0], b * v2[1]], { color: l.c.verde, ancho: 1.5 });
      l.flecha([0, 0], v1, { color: l.c.azul, ancho: 3 }); l.flecha([0, 0], v2, { color: l.c.verde, ancho: 3 });
      l.flecha([0, 0], w, { color: l.c.magenta, ancho: 3 });
      l.texto('v₁', v1, { dx: 6, color: l.c.azul }); l.texto('v₂', v2, { dx: 6, color: l.c.verde });
      const f = (x) => +x.toFixed(2);
      m.leer(m.dato('α v₁ + β v₂', `(${f(w[0])}; ${f(w[1])})`), m.dato('det(v₁, v₂)', f(d)),
        m.dato('Generado', Math.abs(d) > 1e-9 ? 'todo R² (base)' : 'una recta por el origen (LD)'));
    });
    l.arrastrar(() => [v1, v2], (k, P) => { if (k) v2 = P; else v1 = P; l.redibujar(); }, { ajustar: 0.5, nombres: ['v1', 'v2'] });
  },
};

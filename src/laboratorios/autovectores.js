const r = String.raw;
const f = (x) => +x.toFixed(3);
// Un vector unitario gira; A·v se dibuja a su lado. Cuando quedan sobre la misma recta, v es autovector.
export default {
  resumen: r`Movés el vector $\vec v$ alrededor de la circunferencia y la flecha magenta muestra $A\vec v$. Casi siempre apuntan a lados distintos; cuando quedan **sobre la misma recta**, $\vec v$ es un autovector y la razón de largos es el autovalor.`,
  observa: [
    r`Si $A\vec v$ apunta al revés que $\vec v$, el autovalor es negativo.`,
    r`Una rotación no tiene autovectores reales: $A\vec v$ nunca queda alineado.`,
    r`$\begin{pmatrix}2&1\\0&2\end{pmatrix}$ solo tiene una dirección propia: no es diagonalizable.`,
  ],
  montar(m) {
    let A = [[4, 1], [2, 3]], th = 0.3;
    m.panel.append(
      m.entradaMatriz({ etiqueta: 'A', valor: A, alCambiar: (X) => { A = X; l.redibujar(); } }),
      m.deslizador({ etiqueta: 'Ángulo de v', min: 0, max: 360, paso: 1, valor: 17, formato: (v) => `${v}°`, alCambiar: (v) => { th = (v * Math.PI) / 180; l.redibujar(); } }));
    const l = m.lienzo({ x: [-6, 6], y: [-5, 5], etiqueta: 'Vector v y su imagen Av' });
    l.alDibujar((l) => {
      l.ejes();
      const Av = (v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
      l.parametrica((t) => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, { color: l.c.tintaSuave, ancho: 1 });
      l.parametrica((t) => Av([Math.cos(t), Math.sin(t)]), 0, 2 * Math.PI, { color: l.c.magenta, ancho: 1, guiones: [4, 4] });
      const tr = A[0][0] + A[1][1], det = A[0][0] * A[1][1] - A[0][1] * A[1][0], disc = tr * tr - 4 * det;
      const lambdas = disc < -1e-9 ? [] : [...new Set([(tr + Math.sqrt(Math.max(0, disc))) / 2, (tr - Math.sqrt(Math.max(0, disc))) / 2].map((x) => f(x)))];
      const vecs = lambdas.map((lm) => { const a = A[0][0] - lm, b = A[0][1], c = A[1][0], d = A[1][1] - lm; const v = Math.hypot(a, b) > 1e-9 ? [-b, a] : Math.hypot(c, d) > 1e-9 ? [-d, c] : [1, 0]; const n = Math.hypot(...v); return v.map((x) => x / n); });
      vecs.forEach((v) => l.trazo([[-20 * v[0], -20 * v[1]], [20 * v[0], 20 * v[1]]], { color: l.c.verde, ancho: 1, opacidad: 0.6 }));
      const v = [Math.cos(th), Math.sin(th)], w = Av(v), alineado = Math.abs(v[0] * w[1] - v[1] * w[0]) < 0.05;
      l.flecha([0, 0], w, { color: l.c.magenta, ancho: 3 });
      l.flecha([0, 0], v, { color: alineado ? l.c.verde : l.c.azul, ancho: 4 });
      l.texto('v', v, { dx: 6, color: l.c.azul }); l.texto('Av', w, { dx: 6, color: l.c.magenta });
      m.leer(m.dato('Polinomio', `λ² − ${f(tr)}λ + ${f(det)}`), m.dato('Autovalores', lambdas.length ? lambdas.join(' y ') : 'no hay reales'),
        m.dato('Ahora', alineado ? `v es autovector: Av = ${f((v[0] * w[0] + v[1] * w[1]))} v` : 'v no es autovector'));
    });
  },
};

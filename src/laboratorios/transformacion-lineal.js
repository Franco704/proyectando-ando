// Arrastrar las imágenes de î y ĵ deforma la cuadrícula: las columnas de la matriz son esas imágenes y el determinante es el área orientada.
export default {
  resumen: String.raw`Una transformación lineal del plano queda definida por dónde manda a $\hat\imath$ y a $\hat\jmath$: esas imágenes son las **columnas** de su matriz. Arrastrá las puntas de las flechas.`,
  observa: [
    String.raw`El cuadrado unidad se convierte en un paralelogramo de área $|\det A|$.`,
    String.raw`Si $\det A<0$ el paralelogramo se "da vuelta": la transformación invierte la orientación.`,
    String.raw`Con $\det A=0$ todo el plano se aplasta sobre una recta (o un punto): la matriz no tiene inversa.`,
  ],
  montar(m) {
    let i = [1, 0], j = [0, 1];
    const formula = m.formula();
    m.panel.append(formula);
    const l = m.lienzo({ x: [-4, 4], y: [-3, 3], etiqueta: 'Cuadrícula transformada por la matriz' });
    l.alDibujar((l) => {
      const T = ([x, y]) => [x * i[0] + y * j[0], x * i[1] + y * j[1]];
      l.ejes({ marcas: false });
      for (let k = -6; k <= 6; k++) {
        l.trazo([T([k, -6]), T([k, 6])], { color: l.c.azul, ancho: 1, opacidad: 0.5 });
        l.trazo([T([-6, k]), T([6, k])], { color: l.c.azul, ancho: 1, opacidad: 0.5 });
      }
      l.trazo([[0, 0], i, [i[0] + j[0], i[1] + j[1]], j], { color: null, relleno: l.c.verde, opacidad: 0.25, cerrar: true });
      l.flecha([0, 0], i, { color: l.c.magenta, ancho: 3 });
      l.flecha([0, 0], j, { color: l.c.verde, ancho: 3 });
      l.texto('T(î)', i, { dx: 8, color: l.c.magenta });
      l.texto('T(ĵ)', j, { dx: 8, color: l.c.verde });
      const d = i[0] * j[1] - i[1] * j[0];
      const f = (v) => m.coma(+v.toFixed(2));
      formula.fijar(String.raw`A=\begin{pmatrix}${f(i[0])}&${f(j[0])}\\${f(i[1])}&${f(j[1])}\end{pmatrix}`.replace(/−/g, '-'));
      m.leer(m.dato('det A', +d.toFixed(2)), m.dato('Orientación', Math.abs(d) < 0.01 ? 'aplasta el plano' : d > 0 ? 'se conserva' : 'se invierte'));
    });
    l.arrastrar(() => [i, j], (k, p) => { if (k) j = p; else i = p; l.redibujar(); }, { ajustar: 0.25, nombres: ['T(î)', 'T(ĵ)'] });
  },
};

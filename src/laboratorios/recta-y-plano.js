import { interseccionRectaPlano, distPuntoPlano, anguloRectaPlano } from '../algebra/geometria.js';
import { punto, norma, por, sumar, cruz } from '../algebra/vectores.js';
import { texVector } from '../algebra/numeros.js';
const r = String.raw;
const f = (x) => +x.toFixed(3);
// Plano Ax+By+Cz+D=0 y recta P0 + λA: intersección, ángulo, paralelismo y distancias.
export default {
  resumen: r`El plano es $Ax+By+Cz+D=0$, con normal $\vec N=(A,B,C)$. La recta es $P=P_0+\lambda\vec A$. Cambiá los números y mirá cómo se relacionan.`,
  observa: [
    r`Si $\vec N\cdot\vec A=0$ la recta es **paralela** al plano (o está contenida en él, si además $P_0$ cumple la ecuación).`,
    r`Si $\vec N\times\vec A=\vec0$ la recta es **perpendicular** al plano.`,
    r`El ángulo recta-plano es el complemento del ángulo entre $\vec A$ y $\vec N$.`,
  ],
  async montar(m) {
    let pl = [1, 1, 2, -2], re = [[0, 0, 3], [1, -1, -2]];
    const e = await m.escena({ rango: 4, etiqueta: 'Recta y plano' });
    m.panel.append(
      m.entradaMatriz({ etiqueta: 'Plano: A, B, C, D', valor: [pl], alCambiar: ([X]) => { pl = X; dibujar(); } }),
      m.entradaMatriz({ etiqueta: 'Recta: P₀ y dirección', valor: re, alCambiar: (X) => { re = X; dibujar(); } }));
    const dibujar = () => {
      e.limpiar();
      const N = pl.slice(0, 3), D = pl[3], [P0, A] = re;
      if (norma(N) < 1e-9 || norma(A) < 1e-9) { m.leer(m.dato('Datos', 'la normal y la dirección no pueden ser nulas')); return; }
      const pie = por(-D / punto(N, N), N);
      e.plano(pie, N, { tam: 7, token: 'verde', opacidad: 0.3 });
      e.flecha(pie, por(1.5 / norma(N), N), { token: 'verde' });
      const k = 8 / norma(A);
      e.curva((t) => sumar(P0, por(t, A)), -k, k, { token: 'azul', grosor: 0.008, n: 2 });
      e.punto(P0, { token: 'azul', radio: 0.025 });
      const I = interseccionRectaPlano(P0, A, { N, D });
      if (I) e.punto(I, { token: 'magenta', radio: 0.035 });
      const paralela = Math.abs(punto(N, A)) < 1e-9, perp = cruz(N, A).every((x) => Math.abs(x) < 1e-9);
      m.leer(m.dato('Posición', paralela ? (distPuntoPlano(P0, { N, D }) < 1e-9 ? 'contenida en el plano' : 'paralela al plano') : perp ? 'perpendicular al plano' : 'lo corta'),
        I && m.dato('Intersección', m.tex(texVector(I))), m.dato('Ángulo', `${f(anguloRectaPlano(A, N))}°`),
        m.dato('d(P₀, plano)', f(distPuntoPlano(P0, { N, D }))), m.dato('d(origen, plano)', f(Math.abs(D) / norma(N))));
    };
    dibujar();
  },
};

import { minimosCuadrados } from '../algebra/sistemas.js';
const r = String.raw;
// Puntos arrastrables; la recta y = mx + b que mejor ajusta resuelve AᵗA x = Aᵗb.
export default {
  resumen: r`Si hay más ecuaciones que incógnitas, el sistema $AX=B$ casi nunca es compatible. Mínimos cuadrados busca el $\hat X$ que hace **más chica la suma de los errores al cuadrado**: $\hat X=(A^tA)^{-1}A^tB$. Arrastrá los puntos.`,
  observa: [
    r`Cada punto $(x_i,y_i)$ aporta una ecuación $mx_i+b=y_i$: la fila $(x_i\ \ 1)$ de $A$.`,
    r`Los segmentos punteados son los residuos. Si los puntos están alineados, el sistema es compatible y el error es 0.`,
    r`Un punto muy alejado tira de la recta con fuerza: el error se eleva al cuadrado.`,
  ],
  montar(m) {
    const P = [[-3, -2], [-1, -1.5], [0, 0.5], [2, 1], [3, 2.5]];
    const formula = m.formula();
    m.panel.append(formula);
    const l = m.lienzo({ x: [-5, 5], y: [-4, 4], etiqueta: 'Puntos y recta de mínimos cuadrados' });
    l.alDibujar((l) => {
      l.ejes();
      const sol = minimosCuadrados(P.map(([x]) => [x, 1]), P.map(([, y]) => y));
      if (!sol) { m.leer(m.dato('Ajuste', 'todos los puntos tienen la misma x: AᵗA no es inversible')); P.forEach((p) => l.punto(p, { color: l.c.azul, radio: 7 })); return; }
      const [mm, b] = sol;
      l.funcion((x) => mm * x + b, { color: l.c.verde, ancho: 2.5 });
      let error = 0;
      P.forEach(([x, y]) => { const yh = mm * x + b; error += (y - yh) ** 2; l.trazo([[x, y], [x, yh]], { color: l.c.magenta, guiones: [4, 4], ancho: 1.5 }); });
      P.forEach((p) => l.punto(p, { color: l.c.azul, radio: 7 }));
      const f = (v) => m.coma(+v.toFixed(3));
      formula.fijar(r`y=${f(mm)}\,x${b < 0 ? '' : '+'}${f(b)}`.replace(/−/g, '-'));
      m.leer(m.dato('Suma de errores²', +error.toFixed(3)));
    });
    l.arrastrar(() => P, (i, p) => { P[i] = p; l.redibujar(); }, { ajustar: 0.25, nombres: P.map((_, i) => `punto ${i + 1}`) });
  },
};

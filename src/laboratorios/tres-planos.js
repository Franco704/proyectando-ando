import { resolver, clasificar } from '../algebra/sistemas.js';
import { punto, norma, por, sumar } from '../algebra/vectores.js';
import { texVector } from '../algebra/numeros.js';
const r = String.raw;

const CASOS = {
  punto: [[1, -2, 2, 2], [1, 0, 1, 3], [1, 0, 2, 2]],
  recta: [[1, 2, -1, -1], [2, 5, -2, 1], [5, 11, -5, -2]],
  prisma: [[1, 1, 1, 1], [1, -1, 0, 0], [2, 0, 1, 3]],
  paralelos: [[1, 1, 1, 1], [1, 1, 1, 3], [1, -1, 0, 0]],
};

// Cada ecuación de un sistema 3×3 es un plano: la solución es lo que los tres tienen en común.
export default {
  resumen: r`Con tres incógnitas, cada ecuación es un **plano** de $\mathbb R^3$. Resolver el sistema es encontrar lo que comparten: un punto, una recta, un plano o nada. Girá la escena con el dedo.`,
  observa: [
    r`Compatible determinado: los tres planos se cortan en un solo punto.`,
    r`Compatible indeterminado con $r=2$: los tres pasan por una misma recta (como las hojas de un libro).`,
    r`Incompatible no es solo "planos paralelos": tres planos pueden cortarse de a dos en tres rectas paralelas, formando un prisma, y no tener ningún punto común.`,
  ],
  async montar(m) {
    let M = CASOS.punto;
    const e = await m.escena({ rango: 4, etiqueta: 'Los tres planos del sistema' });
    const entrada = m.entradaMatriz({ etiqueta: 'Ampliada (A | B)', valor: M, alCambiar: (X) => { M = X; dibujar(); } });
    m.panel.append(m.selector({ etiqueta: 'Ejemplos', valor: 'punto',
      opciones: [['punto', 'Un punto'], ['recta', 'Una recta'], ['prisma', 'Prisma'], ['paralelos', 'Paralelos']],
      alCambiar: (k) => { M = CASOS[k]; entrada.fijar(M); dibujar(); } }), entrada);
    const dibujar = () => {
      e.limpiar();
      const A = M.map((f) => f.slice(0, 3)), b = M.map((f) => f[3]);
      const sol = resolver(A, b), cl = clasificar(A, b);
      const centro = sol ? sol.particular : [0, 0, 0];
      ['azul', 'verde', 'magenta'].forEach((token, i) => {
        const N = A[i];
        if (norma(N) < 1e-9) return;
        // el punto del plano más cercano al centro de la escena
        const p = sumar(centro, por((b[i] - punto(N, centro)) / punto(N, N), N));
        e.plano(p, N, { tam: 4.5, token, opacidad: 0.3 });
      });
      if (sol && sol.direcciones.length === 0) e.punto(sol.particular, { token: 'tinta', radio: 0.03 });
      if (sol && sol.direcciones.length === 1) { const d = sol.direcciones[0], k = 6 / norma(d); e.curva((t) => sumar(sol.particular, por(t, d)), -k, k, { token: 'tinta', grosor: 0.008, n: 2 }); }
      m.leer(m.dato('r(A), r(A*)', `${cl.rA}, ${cl.rAmp}`),
        m.dato('Sistema', { SCD: 'compatible determinado', SCI: 'compatible indeterminado', SI: 'incompatible' }[cl.tipo]),
        sol && m.dato('Solución', m.tex(texVector(sol.particular) + sol.direcciones.map((d, i) => `+${'tsu'[i]}${texVector(d)}`).join(''))));
    };
    dibujar();
  },
};

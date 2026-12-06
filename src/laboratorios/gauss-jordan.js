import { rref } from '../algebra/matrices.js';
import { texFr } from '../algebra/numeros.js';
import { clasificar, NOMBRE } from '../algebra/sistemas.js';
const r = String.raw;

const describir = (p) => p.tipo === 'permutar' ? r`F_{${p.i + 1}}\leftrightarrow F_{${p.j + 1}}`
  : p.tipo === 'multiplicar' ? r`F_{${p.i + 1}}\leftarrow ${texFr(p.k)}\,F_{${p.i + 1}}`
  : r`F_{${p.i + 1}}\leftarrow F_{${p.i + 1}}${p.k < 0 ? '-' : '+'}${Math.abs(p.k) === 1 ? '' : texFr(Math.abs(p.k))}F_{${p.j + 1}}`;

// Gauss-Jordan sobre la ampliada (A|B), un paso por vez, con la operación elemental escrita como en el pizarrón.
export default {
  resumen: r`Escribí la matriz ampliada de un sistema de 3 ecuaciones y avanzá de a una operación elemental hasta la forma escalonada reducida.`,
  observa: [
    r`Cada paso es una de las tres operaciones elementales: no cambian las soluciones del sistema.`,
    r`Al final, las filas no nulas de $A$ cuentan $r(A)$. Una fila $(0\ 0\ 0\,|\,c)$ con $c\neq0$ delata un sistema incompatible.`,
  ],
  montar(m) {
    let M = [[1, 2, -1, -1], [2, 5, -2, 1], [5, 11, -5, -2]], k = 0, pasos = [];
    const vista = m.h('div', { class: 'lab__formula', 'aria-live': 'polite' });
    m.vista.append(vista);
    const aug = (X) => r`\left(\begin{array}{ccc|c}${X.map((f) => f.map((x) => texFr(x)).join('&')).join(r`\\`)}\end{array}\right)`;
    const calcular = () => { pasos = rref(M, { columnas: 3 }).pasos; k = 0; dibujar(); };
    const dibujar = () => {
      const actual = k ? pasos[k - 1].M : M;
      vista.replaceChildren(m.tex(k ? r`\xrightarrow{${describir(pasos[k - 1])}}\ ${aug(actual)}` : aug(actual), { bloque: true }));
      const c = clasificar(M.map((f) => f.slice(0, 3)), M.map((f) => f[3]));
      m.leer(m.dato('Paso', `${k} de ${pasos.length}`), k === pasos.length && m.dato('r(A), r(A*)', `${c.rA}, ${c.rAmp}`), k === pasos.length && m.dato('Sistema', NOMBRE[c.tipo]));
    };
    m.panel.append(
      m.entradaMatriz({ etiqueta: 'Ampliada (A | B)', valor: M, alCambiar: (X) => { M = X; calcular(); } }),
      m.boton('Paso anterior', () => { k = Math.max(0, k - 1); dibujar(); }),
      m.boton('Siguiente paso', () => { k = Math.min(pasos.length, k + 1); dibujar(); }, { variante: 'primario' }),
      m.boton('Hasta el final', () => { k = pasos.length; dibujar(); }));
    calcular();
  },
};

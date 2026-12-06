import { producto } from '../algebra/matrices.js';
import { texFr } from '../algebra/numeros.js';
const r = String.raw;

// Elegir un elemento de C = AB muestra de qué fila de A y qué columna de B sale, con la suma escrita.
export default {
  resumen: r`$c_{ij}$ es la fila $i$ de $A$ "por" la columna $j$ de $B$: se multiplican elemento a elemento y se suma. Tocá un elemento de $C$.`,
  observa: [
    r`Solo se puede multiplicar si las columnas de $A$ son tantas como las filas de $B$; el resultado tiene las filas de $A$ y las columnas de $B$.`,
    r`Probá cambiar el orden: $BA$ puede no existir, o tener otro tamaño, o simplemente dar otra cosa.`,
  ],
  montar(m) {
    let A = [[1, 2, 0], [-1, 3, 2]], B = [[2, 1], [0, -1], [4, 3]], sel = [0, 0];
    const vista = m.h('div', { class: 'lab__formula' });
    const grilla = m.h('div', { class: 'producto__c', role: 'group', 'aria-label': 'Elementos de C' });
    m.vista.append(vista, grilla);
    const color = (M, filas, cols) => M.map((f, i) => f.map((x, j) => (filas.includes(i) && cols.includes(j) ? r`\color{#b8326f}{${texFr(x)}}` : texFr(x))).join('&')).join(r`\\`);
    const dibujar = () => {
      const C = producto(A, B), [i, j] = sel;
      const todas = (n) => [...Array(n).keys()];
      vista.replaceChildren(m.tex(r`\begin{pmatrix}${color(A, [i], todas(3))}\end{pmatrix}\begin{pmatrix}${color(B, todas(3), [j])}\end{pmatrix}=\begin{pmatrix}${color(C, [i], [j])}\end{pmatrix}`, { bloque: true }));
      grilla.replaceChildren(...C.flatMap((f, a) => f.map((x, b) => m.h('button', {
        type: 'button', class: ['boton', 'boton--secundario', a === i && b === j && 'es-activo'], 'aria-pressed': String(a === i && b === j),
        onclick: () => { sel = [a, b]; dibujar(); },
      }, `c${a + 1}${b + 1}`))));
      const suma = A[i].map((x, k) => `(${texFr(x)})(${texFr(B[k][j])})`).join('+');
      m.leer(m.h('div', {}, m.tex(r`c_{${i + 1}${j + 1}}=${suma}=${texFr(C[i][j])}`, { bloque: true })));
    };
    m.panel.append(
      m.entradaMatriz({ etiqueta: 'A (2×3)', valor: A, alCambiar: (M) => { A = M; dibujar(); } }),
      m.entradaMatriz({ etiqueta: 'B (3×2)', valor: B, alCambiar: (M) => { B = M; dibujar(); } }),
    );
    dibujar();
  },
};

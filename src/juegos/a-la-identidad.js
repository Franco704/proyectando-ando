import { op, det, rref, identidad, iguales } from '../algebra/matrices.js';
import { texFr } from '../algebra/numeros.js';
import { azar } from './indice.js';
const r = String.raw;

// Matriz entera 3×3 con determinante ±1, ±2 o ±3: se puede llevar a I sin fracciones feas.
function generar() {
  for (;;) {
    const A = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => azar(-3, 3)));
    const d = Math.abs(det(A));
    if (d >= 1 && d <= 3 && Math.abs(d - Math.round(d)) < 1e-9) return A;
  }
}
const leerK = (s) => { const [a, b] = s.replace(',', '.').replace('−', '-').split('/'); const v = b === undefined ? +a : +a / +b; return s.trim() && Number.isFinite(v) ? v : null; };

export default {
  montar(j) {
    let A = generar(), pasos = 0;
    const referencia = rref(A).pasos.length;
    const vista = j.h('div', { class: 'juego__matriz', 'aria-live': 'polite' });
    const aviso = j.h('p', { class: 'juego__aviso', 'aria-live': 'assertive' });
    const fila = (et) => j.h('select', { 'aria-label': et }, [1, 2, 3].map((n) => j.h('option', { value: n - 1 }, `F${n}`)));
    const fi = fila('Fila que cambia'), fj = fila('Otra fila');
    fj.value = '1';
    const k = j.h('input', { class: 'campo__entrada juego__k', value: '1', inputmode: 'decimal', 'aria-label': 'Escalar k (acepta fracciones como 1/2)' });
    const dibujar = () => {
      vista.replaceChildren(j.tex(r`\begin{pmatrix}${A.map((f) => f.map((x) => texFr(x)).join('&')).join(r`\\`)}\end{pmatrix}`, { bloque: true }));
      if (iguales(A, identidad(3))) j.terminar(Math.max(10, 100 - 10 * Math.max(0, pasos - referencia)), `Llegaste a la identidad en ${pasos} pasos. Gauss-Jordan de manual usa ${referencia}.`);
    };
    const hacer = (f) => {
      aviso.textContent = '';
      try { A = f(); pasos++; dibujar(); } catch (e) { aviso.textContent = e.message; }
    };
    const kv = () => { const v = leerK(k.value); if (v === null) throw new Error('Escribí un número para k, por ejemplo 2, −1 o 1/3.'); return v; };
    j.area.append(vista,
      j.h('div', { class: 'juego__controles' }, fi, fj, j.h('label', { class: 'juego__etiqueta' }, 'k ', k)),
      j.h('div', { class: 'juego__acciones' },
        j.boton('Fi ↔ Fj', () => hacer(() => { if (fi.value === fj.value) throw new Error('Elegí dos filas distintas.'); return op.permutar(A, +fi.value, +fj.value); })),
        j.boton('Fi ← k·Fi', () => hacer(() => op.multiplicar(A, +fi.value, kv()))),
        j.boton('Fi ← Fi + k·Fj', () => hacer(() => { if (fi.value === fj.value) throw new Error('Para sumar, la otra fila tiene que ser distinta.'); return op.sumar(A, +fi.value, +fj.value, kv()); }))),
      aviso);
    dibujar();
  },
};

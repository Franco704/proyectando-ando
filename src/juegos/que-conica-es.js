import { analizar } from '../algebra/conicas.js';
import { azar, elegir } from './indice.js';

const OPCIONES = [['circunferencia', 'Circunferencia'], ['elipse', 'Elipse'], ['parabola', 'Parábola'], ['hiperbola', 'Hipérbola'], ['degenerada', 'Degenerada']];
// Se arma desde la forma A(x−h)² + C(y−k)² = K expandida; a veces K se elige para que sea degenerada.
function ecuacion() {
  const h = azar(-4, 4), k = azar(-4, 4), tipo = elegir(['c', 'e', 'p', 'h', 'h', 'e', 'd']);
  let A, C, D, E, F;
  if (tipo === 'p') {
    const Q = elegir([1, 2, -1]), L = elegir([-8, -6, -4, 4, 6, 8]);
    if (Math.random() < 0.5) { A = 0; C = Q; D = L; E = -2 * Q * k; F = Q * k * k - L * h; }
    else { A = Q; C = 0; D = -2 * Q * h; E = L; F = Q * h * h - L * k; }
  } else {
    A = elegir([1, 2, 4, 9]); C = tipo === 'c' ? A : elegir([1, 3, 4, 9].filter((x) => x !== A));
    if (tipo === 'h') C = -C;
    if (tipo === 'd' && Math.random() < 0.5) C = -C;
    const K = tipo === 'd' ? elegir([0, 0, -36]) * (C < 0 ? 0 : 1) : (tipo === 'h' && Math.random() < 0.5 ? -1 : 1) * A * Math.abs(C) * elegir([1, 4]);
    D = -2 * A * h; E = -2 * C * k; F = A * h * h + C * k * k - K;
  }
  const t = (v, s, primero) => (v === 0 ? '' : `${v < 0 ? '-' : primero ? '' : '+'}${Math.abs(v) === 1 && s ? '' : Math.abs(v)}${s}`);
  return { k: { A, C, D, E, F }, tex: `${t(A, 'x^2', true)}${t(C, 'y^2', !A)}${t(D, 'x')}${t(E, 'y')}${t(F, '')}=0` };
}

export default {
  montar(j) {
    let puntos = 0, total = 0, q = ecuacion(), fin = Date.now() + 60000;
    const reloj = j.h('p', { class: 'juego__reloj', 'aria-live': 'off' });
    const vista = j.h('div', { class: 'juego__ecuacion', 'aria-live': 'polite' });
    const aviso = j.h('p', { class: 'juego__aviso', 'aria-live': 'polite' });
    const mostrar = () => vista.replaceChildren(j.tex(q.tex, { bloque: true }));
    const responder = (tipo) => {
      const c = analizar(q.k), ok = c.tipo === tipo;
      total++; if (ok) puntos++;
      aviso.textContent = ok ? `Bien: ${c.nombre.toLowerCase()}.` : `Era ${c.nombre.toLowerCase()}.`;
      q = ecuacion(); mostrar();
    };
    j.area.append(reloj, vista, j.h('div', { class: 'juego__acciones' }, OPCIONES.map(([v, t]) => j.boton(t, () => responder(v)))), aviso);
    mostrar();
    const tic = setInterval(() => {
      const s = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      reloj.textContent = `Quedan ${s} s · ${puntos} de ${total}`;
      if (!s) { clearInterval(tic); j.terminar(puntos * 10, `Reconociste ${puntos} de ${total} cónicas en un minuto.`); }
    }, 250);
    return () => clearInterval(tic);
  },
};

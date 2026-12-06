import { elegir } from './indice.js';

const NOMBRES = { elipsoide: 'Elipsoide', h1: 'Hiperboloide de una hoja', h2: 'Hiperboloide de dos hojas', cono: 'Cono', pe: 'Paraboloide elíptico', ph: 'Paraboloide hiperbólico', cil: 'Cilindro' };
const POR_QUE = {
  elipsoide: 'Tres cuadrados, todos con el mismo signo, igualados a una constante positiva.',
  h1: 'Tres cuadrados con un solo signo distinto (igualados a 1): conexo, como una torre de enfriamiento.',
  h2: 'Tres cuadrados con dos signos negativos (igualados a 1): en el medio no hay superficie.',
  cono: 'Tres cuadrados con signos mixtos igualados a 0.',
  pe: 'Dos cuadrados con igual signo y la tercera variable lineal.',
  ph: 'Dos cuadrados con signos opuestos y la tercera variable lineal: la silla de montar.',
  cil: 'Falta una variable: la superficie es igual en todas las alturas de ese eje.',
};
// Ecuación al azar con las variables mezcladas, para que no siempre sea z la distinta.
function ecuacion() {
  const tipo = elegir(Object.keys(NOMBRES));
  const [a, b, c] = [2, 3, 4, 5, 9, 16, 25].sort(() => Math.random() - 0.5);
  const [x, y, z] = ['x', 'y', 'z'].sort(() => Math.random() - 0.5);
  const q = (v, n) => `\\frac{${v}^2}{${n}}`;
  const tex = {
    elipsoide: `${q(x, a)}+${q(y, b)}+${q(z, c)}=1`,
    h1: `${q(x, a)}+${q(y, b)}-${q(z, c)}=1`,
    h2: `-${q(x, a)}-${q(y, b)}+${q(z, c)}=1`,
    cono: `${q(x, a)}+${q(y, b)}-${q(z, c)}=0`,
    pe: `${q(x, a)}+${q(y, b)}=\\frac{${z}}{${c}}`,
    ph: `${q(x, a)}-${q(y, b)}=\\frac{${z}}{${c}}`,
    cil: `${q(x, a)}+${q(y, b)}=1`,
  }[tipo];
  return { tipo, tex };
}

export default {
  montar(j) {
    let ronda = 1, puntos = 0, q = ecuacion();
    const vista = j.h('div', { class: 'juego__ecuacion', 'aria-live': 'polite' });
    const aviso = j.h('p', { class: 'juego__aviso', 'aria-live': 'polite' });
    const estado = j.h('p', { class: 'juego__reloj' });
    const mostrar = () => { vista.replaceChildren(j.tex(q.tex, { bloque: true })); estado.textContent = `Ronda ${ronda} de 10 · ${puntos} aciertos`; };
    const responder = (t) => {
      const ok = t === q.tipo;
      if (ok) puntos++;
      aviso.textContent = `${ok ? 'Bien.' : `Era ${NOMBRES[q.tipo].toLowerCase()}.`} ${POR_QUE[q.tipo]}`;
      if (ronda === 10) { j.terminar(puntos * 10, `Acertaste ${puntos} de 10 cuádricas.`); return; }
      ronda++; q = ecuacion(); mostrar();
    };
    j.area.append(estado, vista, j.h('div', { class: 'juego__acciones' }, Object.entries(NOMBRES).map(([v, t]) => j.boton(t, () => responder(v)))), aviso,
      j.h('p', { class: 'juego__ayuda' }, j.h('a', { href: '#/laboratorio/cuadricas' }, 'Ver las siete cuádricas en el laboratorio')));
    mostrar();
  },
};

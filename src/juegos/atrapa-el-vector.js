import { Lienzo2D } from '../graficos/lienzo2d.js';
import { azar } from './indice.js';

// Diez rondas: v₁, v₂ enteros y LI, blanco w = a·v₁ + b·v₂ con a, b enteros. Menos intentos, más puntos.
function ronda() {
  for (;;) {
    const v1 = [azar(-2, 2), azar(-2, 2)], v2 = [azar(-2, 2), azar(-2, 2)];
    if (v1[0] * v2[1] - v1[1] * v2[0] === 0) continue;
    const a = azar(-2, 2), b = azar(-2, 2), w = [a * v1[0] + b * v2[0], a * v1[1] + b * v2[1]];
    if (Math.abs(w[0]) <= 5 && Math.abs(w[1]) <= 4 && (a || b)) return { v1, v2, w };
  }
}

export default {
  montar(j) {
    let n = 1, R = ronda(), al = 0, be = 0, puntos = 0, intentos = 0;
    const cont = j.h('div', { class: 'juego__lienzo' });
    const estado = j.h('p', { class: 'juego__aviso', 'aria-live': 'polite' });
    const valor = (et, get, set) => j.h('div', { class: 'juego__contador' }, j.h('span', {}, et),
      j.boton('−', () => { set(get() - 1); L.redibujar(); }, { 'aria-label': `Bajar ${et}` }),
      j.h('output', { class: 'juego__valor' }, ''), j.boton('+', () => { set(get() + 1); L.redibujar(); }, { 'aria-label': `Subir ${et}` }));
    const ca = valor('α', () => al, (v) => (al = v)), cb = valor('β', () => be, (v) => (be = v));
    j.area.append(cont, j.h('div', { class: 'juego__controles' }, ca, cb), j.boton('Disparar', disparar, { variante: 'primario' }), estado);
    const L = new Lienzo2D(cont, { x: [-6, 6], y: [-5, 5], etiqueta: 'Vectores v1, v2, la combinación y el blanco' });
    L.alDibujar((l) => {
      const { v1, v2, w } = R, c = [al * v1[0] + be * v2[0], al * v1[1] + be * v2[1]];
      l.ejes();
      l.punto(w, { color: l.c.magenta, radio: 10 }); l.punto(w, { color: l.c.papel, radio: 5, borde: false });
      l.flecha([0, 0], v1, { color: l.c.azul, ancho: 3 }); l.flecha([0, 0], v2, { color: l.c.verde, ancho: 3 });
      l.texto('v₁', v1, { dx: 6, color: l.c.azul }); l.texto('v₂', v2, { dx: 6, color: l.c.verde });
      l.flecha([0, 0], c, { color: l.c.tinta, ancho: 2 });
      ca.querySelector('output').textContent = String(al); cb.querySelector('output').textContent = String(be);
      estado.textContent = `Ronda ${n} de 10. v₁ = (${v1}), v₂ = (${v2}), blanco = (${w}). Puntos: ${puntos}.`.replace(/-/g, '−');
    });
    function disparar() {
      const { v1, v2, w } = R;
      intentos++;
      if (al * v1[0] + be * v2[0] === w[0] && al * v1[1] + be * v2[1] === w[1]) {
        puntos += Math.max(2, 10 - 2 * (intentos - 1));
        if (n === 10) { L.destruir(); j.terminar(puntos, `Atrapaste los 10 blancos y sumaste ${puntos} de 100 puntos.`); return; }
        n++; R = ronda(); al = be = 0; intentos = 0;
      } else estado.textContent = 'Fallaste. Planteá el sistema α·v₁ + β·v₂ = w: son dos ecuaciones con dos incógnitas.';
      L.redibujar();
    }
    return () => L.destruir();
  },
};

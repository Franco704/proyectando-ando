import { EXAMENES } from '../examenes/examenes.js';

// Todas las afirmaciones V/F de los exámenes recopilados, mezcladas. Un minuto; al errar se muestra por qué.
export default {
  montar(j) {
    const banco = EXAMENES.flatMap((e) => e.items.filter((i) => i.opciones?.length === 2 && i.opciones[0] === 'Verdadero').map((i) => ({ ...i, examen: e.nombre })))
      .sort(() => Math.random() - 0.5);
    let k = 0, puntos = 0, fin = Date.now() + 60000;
    const reloj = j.h('p', { class: 'juego__reloj' });
    const vista = j.h('div', { class: 'juego__afirmacion prosa', 'aria-live': 'polite' });
    const aviso = j.h('div', { class: 'juego__aviso prosa', 'aria-live': 'polite' });
    const mostrar = () => vista.replaceChildren(j.texto(banco[k % banco.length].enunciado));
    const responder = (v) => {
      const it = banco[k % banco.length], ok = (v ? 0 : 1) === it.ok;
      if (ok) { puntos++; aviso.replaceChildren(); }
      else aviso.replaceChildren(j.h('p', {}, j.h('strong', {}, `Era ${it.ok === 0 ? 'verdadero' : 'falso'}. `), `(${it.examen})`), j.texto(it.resolucion));
      k++; mostrar();
    };
    j.area.append(reloj, vista, j.h('div', { class: 'juego__acciones' }, j.boton('Verdadero', () => responder(true)), j.boton('Falso', () => responder(false))), aviso);
    mostrar();
    const tic = setInterval(() => {
      const s = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      reloj.textContent = `Quedan ${s} s · ${puntos} de ${k}`;
      if (!s) { clearInterval(tic); j.terminar(puntos * 10, `Respondiste bien ${puntos} de ${k} afirmaciones.`); }
    }, 250);
    return () => clearInterval(tic);
  },
};

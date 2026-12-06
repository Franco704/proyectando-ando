import { h, svg, ICONOS } from '../ui/atomos/h.js';
import { filaModulo } from '../ui/moleculas/moleculas.js';
import { portada } from '../ui/organismos/portada.js';
import { PARCIALES, MODULOS, modulosDe, moduloPorId } from '../temario/indice.js';
import { EXAMENES, rankingTemas } from '../examenes/examenes.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';

const enlaceBoton = (href, texto, variante = 'primario', icono = null) =>
  h('a', { class: `boton boton--${variante}`, href }, icono && svg(ICONOS[icono], { tam: 18 }), h('span', {}, texto));

export function vistaInicio(raiz, _params, { almacen }) {
  const s = almacen.leer();
  const final = s.modo === 'final';
  const hero = portada(final
    ? {
      titulo: 'Álgebra y Geometría Analítica, para rendir el final',
      bajada: 'El final de la FRT es teoría y práctica de toda la materia: matrices y sistemas, vectores, recta y plano, cónicas. Acá están los finales y parciales tomados, resueltos paso a paso, un simulacro con ese formato y laboratorios para ver lo que en el papel cuesta imaginar.',
      acciones: [enlaceBoton('#/simulacro/final', 'Hacer un simulacro', 'primario', 'examen'), enlaceBoton('#/examenes', 'Ver exámenes resueltos', 'secundario')],
    }
    : {
      titulo: 'Álgebra y Geometría Analítica, de la matriz al plano',
      bajada: 'Teoría de la cátedra, los prácticos resueltos, laboratorios donde los vectores se arrastran y los planos se giran, y juegos para practicar Gauss-Jordan y reconocer cónicas sin pensarlo dos veces.',
      acciones: [enlaceBoton(siguiente(s), s.leidos.m01 ? 'Seguir donde dejé' : 'Empezar por matrices', 'primario'), enlaceBoton('#/laboratorios', 'Ir a los laboratorios', 'secundario', 'lab')],
    });

  raiz.append(hero, final ? cuerpoFinal(s) : cuerpoCursada(s), agradecimiento(), otrasGuias());
  return () => hero.destruir();
}

function siguiente(s) {
  const pendiente = MODULOS.find((m) => !s.leidos[m.id]);
  return `#/modulo/${pendiente?.id || 'm01'}`;
}

function cuerpoCursada(s) {
  return h('div', { class: 'inicio__parciales' },
    PARCIALES.map((p) => {
      const mods = modulosDe(p.n);
      return h('section', { class: 'parcial', dataset: { parcial: p.n }, 'aria-labelledby': `parcial-${p.n}` },
        h('header', { class: 'parcial__cabecera' },
          h('p', { class: 'parcial__tema' }, p.tema),
          h('h2', { class: 'parcial__titulo', id: `parcial-${p.n}` }, p.titulo),
          h('p', { class: 'parcial__descripcion' }, p.descripcion),
          h('div', { class: 'parcial__acciones' },
            enlaceBoton(`#/simulacro/${p.n}`, 'Simulacro de preguntas', 'secundario'),
            enlaceBoton(`#/examenes?s=${p.n === 1 ? 'primero' : 'segundo'}`, 'Parciales resueltos', 'fantasma'))),
        h('div', { class: 'parcial__ruta' }, mods.map((m) => filaModulo(m, { leido: s.leidos[m.id] }))));
    }));
}

function cuerpoFinal() {
  const ranking = rankingTemas();
  const max = ranking[0]?.veces || 1;
  const finales = EXAMENES.filter((e) => e.tipo === 'final');
  return h('div', { class: 'inicio__final' },
    h('section', { class: 'bloque' },
      h('h2', { class: 'bloque__titulo' }, 'Lo que más se toma'),
      h('p', { class: 'bloque__bajada' }, `Cuántas veces apareció cada tema en los ${EXAMENES.length} exámenes recopilados (${finales.length} finales y ${EXAMENES.length - finales.length} parciales). Tocá un tema para estudiarlo.`),
      h('ol', { class: 'ranking' }, ranking.slice(0, 10).map(({ id, veces }) => {
        const m = moduloPorId(id);
        return h('li', { class: 'ranking__fila', dataset: { parcial: m.parcial } },
          h('a', { href: `#/modulo/${id}` }, h('span', { class: 'ranking__tp' }, String(m.n).padStart(2, '0')), h('span', { class: 'ranking__nombre' }, m.titulo)),
          h('span', { class: 'ranking__barra', style: { '--p': veces / max }, 'aria-hidden': 'true' }),
          h('span', { class: 'ranking__veces' }, `${veces}`));
      }))),
    h('section', { class: 'bloque' },
      h('h2', { class: 'bloque__titulo' }, 'Finales tomados'),
      h('ul', { class: 'lista-finales' }, finales.map((f) =>
        h('li', {}, h('a', { class: 'lista-finales__item', href: `#/examen/${f.id}` },
          h('span', { class: 'lista-finales__fecha' }, f.fecha),
          h('span', { class: 'lista-finales__temas' }, temasDe(f))))))));
}

const temasDe = (f) => [...new Set(f.items.map((i) => moduloPorId(i.tema)?.titulo))].slice(0, 4).join(', ');

// Tres personas hicieron posible esta guía: el material de la cátedra, su recopilación y los apuntes a mano.
const agradecimiento = () =>
  h('section', { class: 'gracias', 'aria-labelledby': 'gracias' },
    h('h2', { class: 'gracias__titulo', id: 'gracias' }, 'Gracias'),
    h('p', { class: 'gracias__texto' },
      'A ', h('strong', {}, 'Pato Fleury'), ', por el material de la cátedra: los apuntes de teoría, los trabajos prácticos y los exámenes de los que salen casi todos los ejercicios de esta guía.'),
    h('p', { class: 'gracias__texto' },
      'A ', h('strong', {}, 'Ana Paula Lopez'), ', por recopilar y ordenar todo ese material, incluidas las fotos de los parciales y finales tomados. Sin ese trabajo no habría exámenes resueltos ni simulacros.'),
    h('p', { class: 'gracias__texto' },
      'A ', h('strong', {}, 'Santiago Naranjo'), ', por sus resúmenes escritos a mano, que se pueden ', h('a', { href: '#/apuntes' }, 'descargar en Apuntes'), '.'));

// Las demás guías de la UTN, separadas por año de la carrera.
const otrasGuias = () =>
  h('section', { class: 'otras-guias', 'aria-labelledby': 'otras-guias' },
    h('h2', { class: 'bloque__titulo', id: 'otras-guias' }, 'También probá'),
    OTRAS_GUIAS.map(({ anio, guias }) => [
      h('h3', { class: 'otras-guias__anio' }, anio),
      h('ul', { class: 'otras-guias__lista' }, guias.map(([nombre, materia, slug]) =>
        h('li', { class: 'otras-guias__item' },
          h('a', { class: 'otras-guias__sitio', href: `https://franco704.github.io/${slug}/`, target: '_blank', rel: 'noopener' },
            h('strong', {}, nombre), h('span', {}, materia)),
          h('a', { class: 'otras-guias__repo', href: `https://github.com/Franco704/${slug}`, target: '_blank', rel: 'noopener', 'aria-label': `Repositorio de ${nombre}` }, 'repositorio')))),
    ]));

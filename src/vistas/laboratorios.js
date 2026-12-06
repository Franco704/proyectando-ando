import { h } from '../ui/atomos/h.js';
import { marcoLaboratorio } from '../ui/organismos/laboratorio.js';
import { LABORATORIOS, cargarLaboratorio } from '../laboratorios/indice.js';
import { MODULOS, PARCIALES, rotulo } from '../temario/indice.js';
import { progreso } from '../nucleo/almacen.js';

const modulosQueUsan = (id) => MODULOS.filter((m) => m.labs.includes(id));

export function vistaLaboratorios(raiz, _p, { almacen }) {
  document.title = 'Laboratorios · Proyectando Ando';
  const hechos = almacen.leer().labs;
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Laboratorios'),
      h('p', { class: 'pagina__bajada' }, 'Arrastrá vectores, girá planos, deformá la cuadrícula. Cada laboratorio muestra en vivo los mismos números que calculás a mano en los prácticos: el determinante, el rango, la distancia, la excentricidad.')),
    PARCIALES.map((p) => h('section', { class: 'catalogo', dataset: { parcial: p.n } },
      h('h2', { class: 'catalogo__titulo' }, p.titulo),
      h('ul', { class: 'catalogo__lista' },
        Object.entries(LABORATORIOS).filter(([, l]) => l.parcial === p.n).map(([id, l]) =>
          h('li', {}, h('a', { class: 'catalogo__item', href: `#/laboratorio/${id}` },
            h('span', { class: 'catalogo__nombre' }, l.titulo),
            h('span', { class: 'catalogo__tps' }, modulosQueUsan(id).map((m) => m.titulo).join(', ')),
            hechos[id] && h('span', { class: 'chip chip--eje' }, 'abierto')))))))));
}

export function vistaLaboratorio(raiz, { id }, { almacen }) {
  let marco = null, vivo = true;
  cargarLaboratorio(id).then((lab) => {
    if (!vivo) return;
    if (!lab) { raiz.append(h('p', { class: 'vacio' }, 'Ese laboratorio no existe. Elegí uno del catálogo.')); return; }
    document.title = `${lab.titulo} · Proyectando Ando`;
    progreso.marcarLab(almacen, id);
    marco = marcoLaboratorio(lab);
    const mods = modulosQueUsan(id);
    raiz.append(h('div', { class: 'pagina pagina--ancha', dataset: { parcial: lab.parcial } },
      h('p', { class: 'modulo__contexto' }, h('a', { href: '#/laboratorios' }, 'Laboratorios')),
      marco,
      mods.length && h('p', { class: 'pagina__relacion' }, 'Se usa en ', mods.map((m, i) => [i ? ', ' : '', h('a', { href: `#/modulo/${m.id}?s=laboratorio` }, `${rotulo(m)}: ${m.titulo}`)]), '.')));
  });
  return () => { vivo = false; marco?.destruir(); };
}

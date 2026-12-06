import { h } from '../ui/atomos/h.js';
import { texto } from '../ui/atomos/matematica.js';
import { boton, chip } from '../ui/atomos/controles.js';
import { pregunta } from '../ui/moleculas/moleculas.js';
import { EXAMENES, examenPorId } from '../examenes/examenes.js';
import { moduloPorId } from '../temario/indice.js';

const TIPOS = { teoria: 'Teoría', practica: 'Práctica', opcion: 'Opción múltiple' };

// Ítem de examen con la resolución oculta hasta que la pidas. Los de opción múltiple se responden ahí mismo.
export function itemExamen(it, { abierto = false } = {}) {
  const m = moduloPorId(it.tema);
  let cuerpo;
  if (it.tipo === 'opcion') {
    cuerpo = pregunta({ id: `ex-${it.n}`, p: it.enunciado, opciones: it.opciones, ok: it.ok, por: it.resolucion });
  } else {
    const res = h('div', { class: 'item-examen__resolucion prosa', hidden: !abierto }, texto(it.resolucion));
    const ver = boton(abierto ? 'Ocultar resolución' : 'Ver resolución', () => {
      res.hidden = !res.hidden;
      ver.querySelector('span').textContent = res.hidden ? 'Ver resolución' : 'Ocultar resolución';
    });
    cuerpo = [h('div', { class: 'item-examen__enunciado prosa' }, texto(it.enunciado)), ver, res];
  }
  return h('article', { class: 'item-examen', id: `item-${it.n}`, dataset: { parcial: m?.parcial } },
    h('header', { class: 'item-examen__cabecera' },
      h('span', { class: 'item-examen__n' }, it.n),
      chip(TIPOS[it.tipo]),
      m && h('a', { class: 'chip chip--eje', href: `#/modulo/${m.id}` }, m.titulo)),
    cuerpo,
    it.lab && h('a', { class: 'enlace-lab', href: `#/laboratorio/${it.lab}` }, 'Verlo en el laboratorio'));
}

const lista = (examenes) => h('ul', { class: 'lista-finales' }, examenes.map((e) =>
  h('li', {}, h('a', { class: 'lista-finales__item', href: `#/examen/${e.id}` },
    h('span', { class: 'lista-finales__fecha' }, e.tipo === 'final' ? e.fecha : e.nombre),
    h('span', { class: 'lista-finales__temas' }, temas(e))))));

const temas = (e) => {
  const ts = [...new Set(e.items.map((i) => moduloPorId(i.tema)?.n))].sort((a, b) => a - b).map((n) => moduloPorId(`m${String(n).padStart(2, '0')}`).titulo.toLowerCase());
  return `${e.items.length} ${e.items.length === 1 ? 'ítem' : 'ítems'}: ${ts.join(', ')}`;
};

export function vistaExamenes(raiz, { consulta }) {
  document.title = 'Exámenes resueltos · Proyectando Ando';
  const grupo = (tipo) => EXAMENES.filter((e) => e.tipo === tipo);
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Exámenes resueltos'),
      h('div', { class: 'prosa pagina__bajada' }, texto(`Finales desde 2017 y parciales desde 2016, transcriptos de las fotos de la carpeta de la cátedra y resueltos paso a paso. El final actual dura una hora: **teoría** (6 puntos: definiciones, una demostración corta y verdadero o falso justificado) y **práctica** (4 puntos). Cuando la foto trae un error de imprenta, la resolución lo marca.`))),
    h('section', { class: 'bloque', id: 'finales' },
      h('h2', { class: 'bloque__titulo' }, 'Finales'),
      lista(grupo('final'))),
    h('section', { class: 'bloque', id: 'integrales', dataset: { parcial: 3 } },
      h('h2', { class: 'bloque__titulo' }, 'Integrales y recuperatorios integrales'),
      lista(grupo('integral'))),
    h('section', { class: 'bloque', id: 'segundo', dataset: { parcial: 2 } },
      h('h2', { class: 'bloque__titulo' }, 'Segundo parcial'),
      h('p', { class: 'bloque__bajada' }, 'Vectores, espacios vectoriales, recta y plano y cónicas. En 2018 el segundo parcial también incluía sistemas de ecuaciones.'),
      lista(grupo('parcial2'))),
    h('section', { class: 'bloque', id: 'primero', dataset: { parcial: 1 } },
      h('h2', { class: 'bloque__titulo' }, 'Primer parcial'),
      h('p', { class: 'bloque__bajada' }, 'Matrices, determinantes, rango, inversa y sistemas. En 2018 el primer parcial incluía cónicas.'),
      lista(grupo('parcial1')))));
  const ancla = consulta.get('s');
  if (ancla) requestAnimationFrame(() => document.getElementById(ancla)?.scrollIntoView());
}

export function vistaExamen(raiz, { id, consulta }) {
  const e = examenPorId(id);
  if (!e) { raiz.append(h('p', { class: 'vacio' }, 'No encontré ese examen. Volvé a la lista de exámenes resueltos.')); return; }
  document.title = `${e.nombre} · Proyectando Ando`;
  raiz.append(h('div', { class: 'pagina', dataset: { parcial: e.tipo === 'final' || e.tipo === 'integral' ? 3 : e.parcial } },
    h('p', { class: 'modulo__contexto' }, h('a', { href: '#/examenes' }, 'Exámenes resueltos')),
    h('h1', { class: 'pagina__titulo' }, e.nombre),
    e.nota && h('p', { class: 'pagina__bajada' }, e.nota),
    e.items.map((it) => itemExamen(it, { abierto: consulta.get('i') === it.n }))));
  const i = consulta.get('i');
  if (i) requestAnimationFrame(() => document.getElementById(`item-${i}`)?.scrollIntoView());
}

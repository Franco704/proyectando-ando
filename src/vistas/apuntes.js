import { h, svg, ICONOS } from '../ui/atomos/h.js';

// Resúmenes a mano de Santiago Naranjo, comprimidos a 150 ppp para que bajen rápido por datos móviles.
const APUNTES = [
  ['resumen-mat-det-rang-inv.pdf', 'Resumen: matrices, determinantes, rango e inversa', 'Primer parcial', 6, '1,1 MB'],
  ['algebra.pdf', 'Álgebra: teoría y práctica completa', 'Primer parcial', 53, '11 MB'],
  ['vectores.pdf', 'Vectores', 'Segundo parcial', 9, '1,7 MB'],
  ['geometria-analitica.pdf', 'Geometría analítica: recta, plano y cónicas', 'Segundo parcial', 52, '8,9 MB'],
  ['practica-2doparcial.pdf', 'Práctica para el segundo parcial', 'Segundo parcial', 17, '2,6 MB'],
  ['cuadricas.pdf', 'Superficies cuádricas', 'Segundo parcial', 9, '1,6 MB'],
];

export function vistaApuntes(raiz) {
  document.title = 'Apuntes · Proyectando Ando';
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Apuntes a mano'),
      h('p', { class: 'pagina__bajada' }, 'Los resúmenes y prácticas resueltas de Santiago Naranjo, escritos a mano durante la cursada. Se abren en el navegador o se descargan en PDF.')),
    h('ul', { class: 'apuntes' }, APUNTES.map(([archivo, titulo, parcial, paginas, peso]) =>
      h('li', { class: 'apuntes__item', dataset: { parcial: parcial.startsWith('Primer') ? 1 : 2 } },
        svg(ICONOS.apuntes, { tam: 22 }),
        h('div', { class: 'apuntes__cuerpo' },
          h('a', { class: 'apuntes__titulo', href: `apuntes/${archivo}`, target: '_blank', rel: 'noopener' }, titulo),
          h('span', { class: 'apuntes__meta' }, `${parcial}, ${paginas} páginas, ${peso}`)),
        h('a', { class: 'boton boton--secundario', href: `apuntes/${archivo}`, download: '' }, h('span', {}, 'Descargar')))))));
}

import { h } from '../ui/atomos/h.js';
import { videosDeUnidad } from '../ui/moleculas/videos.js';
import { VIDEOS } from '../estudio/videos.js';
import { UNIDADES, MODULOS } from '../temario/indice.js';

export function vistaVideos(raiz) {
  document.title = 'Videos · Proyectando Ando';
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Videos de la cátedra'),
      h('p', { class: 'pagina__bajada' }, 'Las clases teóricas y prácticas grabadas por la cátedra, ordenadas por unidad. Abren en YouTube. Las unidades 7 a 9 no tienen videos en el material recopilado.')),
    Object.keys(VIDEOS).map((u) => {
      const m = MODULOS.find((x) => x.unidad === +u);
      return h('section', { class: 'bloque', dataset: { parcial: m.parcial } },
        h('h2', { class: 'bloque__titulo' }, UNIDADES[u]),
        h('p', { class: 'bloque__bajada' }, 'Para estudiar con ', MODULOS.filter((x) => x.unidad === +u).map((x, i) => [i ? ', ' : '', h('a', { href: `#/modulo/${x.id}` }, x.titulo)]), '.'),
        videosDeUnidad(u));
    })));
}

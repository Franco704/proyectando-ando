import { h, svg, ICONOS } from '../atomos/h.js';
import { VIDEOS, urlVideo } from '../../estudio/videos.js';

// Lista de videos de una unidad: enlaces a YouTube (no se incrustan: la página no carga nada de YouTube hasta que tocás).
export function videosDeUnidad(u) {
  const v = VIDEOS[u];
  if (!v) return null;
  const lista = (titulo, ids) => h('div', { class: 'videos__grupo' }, h('h3', { class: 'videos__titulo' }, titulo),
    h('ol', { class: 'videos__lista' }, ids.map((id, i) => h('li', {}, h('a', { href: urlVideo(id), target: '_blank', rel: 'noopener' }, svg(ICONOS.video, { tam: 18 }), `${titulo.slice(0, -1)} ${i + 1}`)))));
  return h('div', { class: 'videos__unidad' }, lista('Teóricos', v.teoricos), lista('Prácticos', v.practicos));
}

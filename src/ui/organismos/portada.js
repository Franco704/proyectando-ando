import { h } from '../atomos/h.js';
import { Lienzo2D } from '../../graficos/lienzo2d.js';

// La idea con la que se entiende toda la materia: una matriz es dónde caen î y ĵ. Al cargar, la cuadrícula
// pasa una sola vez de la identidad a una matriz de ejemplo; después, el usuario arrastra las puntas.
export function portada({ titulo, bajada, acciones }) {
  const lectura = h('p', { class: 'portada__lectura', 'aria-live': 'polite' });
  const lienzo = h('div', { class: 'portada__escena' });
  const raiz = h('section', { class: 'portada' },
    h('div', { class: 'portada__texto' },
      h('h1', { class: 'portada__titulo' }, titulo),
      h('p', { class: 'portada__bajada' }, bajada),
      h('div', { class: 'portada__acciones' }, acciones)),
    h('figure', { class: 'portada__figura' }, lienzo,
      h('figcaption', { class: 'portada__pie' }, 'Arrastrá las puntas de las flechas. Las columnas de la matriz son las imágenes de î y ĵ: la cuadrícula entera las sigue, la circunferencia se vuelve una elipse y el área del cuadrado se multiplica por el determinante.', lectura)));

  const L = new Lienzo2D(lienzo, { x: [-3.2, 3.2], y: [-2.4, 2.4], etiqueta: 'Cuadrícula del plano transformada por una matriz de 2 por 2 que se puede modificar' });
  const meta = [[1.5, 0.5], [0.5, 1]];
  let i = [1, 0], j = [0, 1], t = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0, id = 0;
  if (t === 1) [i, j] = meta;

  L.alDibujar((l) => {
    const c = l.c, T = ([x, y]) => [x * i[0] + y * j[0], x * i[1] + y * j[1]];
    l.ejes({ marcas: false });
    for (let k = -8; k <= 8; k++) {
      l.trazo([T([k, -8]), T([k, 8])], { color: c.azul, ancho: k ? 1 : 1.6, opacidad: k ? 0.35 : 0.8 });
      l.trazo([T([-8, k]), T([8, k])], { color: c.azul, ancho: k ? 1 : 1.6, opacidad: k ? 0.35 : 0.8 });
    }
    l.parametrica((s) => T([Math.cos(s), Math.sin(s)]), 0, 2 * Math.PI, { color: c.verde, ancho: 2 });
    l.trazo([[0, 0], i, T([1, 1]), j], { cerrar: true, relleno: c.magenta, opacidad: 0.18, color: null });
    l.flecha([0, 0], i, { color: c.magenta, ancho: 3.5, cabeza: 11 });
    l.flecha([0, 0], j, { color: c.verde, ancho: 3.5, cabeza: 11 });
    l.texto('î', i, { dx: 8, dy: -6, color: c.magenta, tam: 16 });
    l.texto('ĵ', j, { dx: 8, dy: -6, color: c.verde, tam: 16 });
    const f = (v) => String(+v.toFixed(2)).replace('.', ',').replace('-', '−');
    const d = i[0] * j[1] - i[1] * j[0];
    lectura.textContent = `A = [${f(i[0])} ${f(j[0])}; ${f(i[1])} ${f(j[1])}]   det A = ${f(d)}${Math.abs(d) < 0.02 ? ': el plano se aplasta en una recta' : d < 0 ? ': se invierte la orientación' : ''}`;
  });
  const animar = () => {
    t = Math.min(1, t + 0.02);
    const e = 1 - (1 - t) ** 3;
    i = [1 + (meta[0][0] - 1) * e, meta[0][1] * e];
    j = [meta[1][0] * e, 1 + (meta[1][1] - 1) * e];
    L.redibujar();
    if (t < 1) id = requestAnimationFrame(animar);
  };
  if (t < 1) id = requestAnimationFrame(animar);
  L.arrastrar(() => [i, j], (k, p) => { cancelAnimationFrame(id); if (k) j = p; else i = p; L.redibujar(); }, { ajustar: 0.25, nombres: ['la imagen de î', 'la imagen de ĵ'] });

  raiz.destruir = () => { cancelAnimationFrame(id); L.destruir(); };
  return raiz;
}

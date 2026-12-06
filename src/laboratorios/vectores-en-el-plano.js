import { punto, norma, angulo, proyVectorial } from '../algebra/vectores.js';
const r = String.raw;
// Dos vectores arrastrables: suma, producto escalar, ángulo y proyección.
export default {
  resumen: r`Arrastrá las puntas de $\vec u$ y $\vec v$. Mirá cómo el producto escalar cambia de signo con el ángulo y qué es la proyección de $\vec u$ sobre $\vec v$.`,
  observa: [
    r`$\vec u\cdot\vec v=|\vec u||\vec v|\cos\alpha$: positivo si el ángulo es agudo, negativo si es obtuso, **cero si son perpendiculares**.`,
    r`La proyección es la "sombra" de $\vec u$ sobre la recta de $\vec v$; su longitud con signo es $\frac{\vec u\cdot\vec v}{|\vec v|}$.`,
    r`$\vec u+\vec v$ es la diagonal del paralelogramo (regla del paralelogramo).`,
  ],
  montar(m) {
    let u = [3, 1], v = [1, 2.5];
    const l = m.lienzo({ x: [-5, 5], y: [-4, 4], etiqueta: 'Vectores u y v' });
    l.alDibujar((l) => {
      l.ejes();
      const s = [u[0] + v[0], u[1] + v[1]], p = proyVectorial(u, v);
      l.trazo([u, s, v], { color: l.c.tintaSuave, guiones: [4, 4], ancho: 1 });
      l.flecha([0, 0], s, { color: l.c.tintaSuave, ancho: 2 });
      l.trazo([u, p], { color: l.c.magenta, guiones: [3, 3], ancho: 1.5 });
      l.flecha([0, 0], p, { color: l.c.magenta, ancho: 4 });
      l.flecha([0, 0], u, { color: l.c.azul, ancho: 3 });
      l.flecha([0, 0], v, { color: l.c.verde, ancho: 3 });
      l.texto('u', u, { dx: 6, color: l.c.azul }); l.texto('v', v, { dx: 6, color: l.c.verde }); l.texto('u+v', s, { dx: 6, color: l.c.tintaSuave });
      const f = (x) => +x.toFixed(2);
      m.leer(m.dato('u', `(${f(u[0])}; ${f(u[1])})`), m.dato('v', `(${f(v[0])}; ${f(v[1])})`),
        m.dato('u · v', f(punto(u, v))), m.dato('Ángulo', norma(u) && norma(v) ? `${f(angulo(u, v))}°` : '—'),
        m.dato('|u|, |v|', `${f(norma(u))}; ${f(norma(v))}`), m.dato('proy de u sobre v', norma(v) ? `(${f(p[0])}; ${f(p[1])})` : '—'));
    });
    l.arrastrar(() => [u, v], (k, P) => { if (k) v = P; else u = P; l.redibujar(); }, { ajustar: 0.5, nombres: ['u', 'v'] });
  },
};

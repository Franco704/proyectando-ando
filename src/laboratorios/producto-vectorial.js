import { cruz, mixto, norma, sumar } from '../algebra/vectores.js';
import { texVector } from '../algebra/numeros.js';
const r = String.raw;
// u, v, w en 3D: u×v perpendicular a ambos (área del paralelogramo) y el paralelepípedo de volumen |[u,v,w]|.
export default {
  resumen: r`$\vec u\times\vec v$ es perpendicular a $\vec u$ y a $\vec v$, con módulo igual al **área** del paralelogramo que forman. El producto mixto $[\vec u,\vec v,\vec w]$ es el **volumen** (con signo) del paralelepípedo. Las filas de la matriz son $\vec u$, $\vec v$ y $\vec w$.`,
  observa: [
    r`Intercambiá $\vec u$ y $\vec v$: $\vec u\times\vec v$ se da vuelta ($\vec v\times\vec u=-\vec u\times\vec v$).`,
    r`Si $\vec w$ cae en el plano de $\vec u$ y $\vec v$ el volumen es 0: los tres son **coplanares** (linealmente dependientes).`,
    r`El producto mixto es el determinante de la matriz de filas $\vec u$, $\vec v$, $\vec w$.`,
  ],
  async montar(m) {
    let M = [[2, 0, 0], [1, 2, 0], [0.5, 0.5, 1.5]];
    const e = await m.escena({ rango: 3, etiqueta: 'Producto vectorial y paralelepípedo' });
    m.panel.append(m.entradaMatriz({ etiqueta: 'Filas: u, v, w', valor: M, alCambiar: (X) => { M = X; dibujar(); } }),
      m.boton('Intercambiar u y v', () => { M = [M[1], M[0], M[2]]; m.panel.querySelector('.matriz-entrada').fijar(M); dibujar(); }));
    const dibujar = () => {
      e.limpiar();
      const [u, v, w] = M, c = cruz(u, v), O = [0, 0, 0];
      for (const [a, b] of [[O, u], [u, sumar(u, v)], [sumar(u, v), v], [v, O]]) {
        e.segmento(a, b, { token: 'tinta', opacidad: 0.6 });
        e.segmento(sumar(a, w), sumar(b, w), { token: 'tinta', opacidad: 0.35 });
        e.segmento(a, sumar(a, w), { token: 'tinta', opacidad: 0.35 });
      }
      e.flecha(O, u, { token: 'azul' }); e.flecha(O, v, { token: 'verde' }); e.flecha(O, w, { token: 'ambar' }); e.flecha(O, c, { token: 'magenta' });
      e.agregar(e.etiqueta('u', u, 'azul')); e.agregar(e.etiqueta('v', v, 'verde')); e.agregar(e.etiqueta('w', w, 'ambar')); e.agregar(e.etiqueta('u×v', c, 'magenta'));
      const f = (x) => +x.toFixed(3);
      m.leer(m.dato('u × v', m.tex(texVector(c))), m.dato('Área |u × v|', f(norma(c))), m.dato('[u, v, w]', f(mixto(u, v, w))),
        m.dato('Coplanares', Math.abs(mixto(u, v, w)) < 1e-9 ? 'sí' : 'no'));
    };
    dibujar();
  },
};

import { analizar, canonica } from '../algebra/conicas.js';
const r = String.raw;
const f = (x) => +(+x).toFixed(3);
const pto = (P) => `(${f(P[0])}; ${f(P[1])})`;
// Ax² + Cy² + Dx + Ey + F = 0: se completan cuadrados y se identifica, incluidas las degeneradas.
export default {
  resumen: r`Movés los coeficientes de $Ax^2+Cy^2+Dx+Ey+F=0$ y el laboratorio completa cuadrados: identifica la cónica, da su ecuación canónica y sus elementos.`,
  observa: [
    r`Los **signos de $A$ y $C$** deciden el género: iguales, elipse (circunferencia si $A=C$); opuestos, hipérbola; uno nulo, parábola.`,
    r`$D$ y $E$ solo **trasladan** la cónica; $F$ puede volverla degenerada: un punto, dos rectas o el conjunto vacío.`,
    r`Probá $A=1$, $C=1$, $F=0$: es un punto. Subí $F$ y desaparece (no hay puntos reales).`,
  ],
  montar(m) {
    const k = { A: 4, C: 9, D: -48, E: 72, F: 144 };
    const formula = m.formula(), canon = m.formula();
    const des = (n, min, max, paso) => m.deslizador({ etiqueta: n, min, max, paso, valor: k[n], formato: (v) => v, alCambiar: (v) => { k[n] = v; l.redibujar(); } });
    m.panel.append(formula, des('A', -9, 9, 1), des('C', -9, 9, 1), des('D', -60, 60, 1), des('E', -80, 80, 1), des('F', -200, 200, 1), canon);
    const l = m.lienzo({ x: [-6, 14], y: [-12, 4], etiqueta: 'Cónica de la ecuación general' });
    l.alDibujar((l) => {
      const { A, C, D, E, F } = k;
      const c = analizar(k);
      if (c.centro) { const [h, kk] = c.centro; l.rango = { x: [h - 10, h + 10], y: [kk - 8, kk + 8] }; }
      else if (c.vertice) { const [h, kk] = c.vertice; l.rango = { x: [h - 10, h + 10], y: [kk - 8, kk + 8] }; }
      l.ajustarEscala();
      l.ejes();
      l.contornos((x, y) => A * x * x + C * y * y + D * x + E * y + F, [0], { colores: () => l.c.azul, ancho: 2.5, resolucion: 160 });
      const t = (v, s, primero) => (v === 0 ? '' : `${v < 0 ? '-' : primero ? '' : '+'}${Math.abs(v) === 1 && s ? '' : Math.abs(v)}${s}`);
      formula.fijar(`${t(A, 'x^2', true)}${t(C, 'y^2', !A)}${t(D, 'x')}${t(E, 'y')}${t(F, '')}=0` || '0=0');
      canon.fijar(canonica(c) || r`\text{${c.nombre}}`);
      const datos = [m.dato('Es', c.nombre)];
      if (c.centro) { l.punto(c.centro, { color: l.c.tinta, texto: 'C' }); datos.push(m.dato('Centro', pto(c.centro))); }
      if (c.focos) { c.focos.forEach((P) => l.punto(P, { color: l.c.magenta })); datos.push(m.dato('Focos', c.focos.map(pto).join(' y '))); }
      if (c.vertices) { c.vertices.forEach((P) => l.punto(P, { color: l.c.verde, radio: 4 })); datos.push(m.dato('Vértices', c.vertices.map(pto).join(' y '))); }
      if (c.radio != null) datos.push(m.dato('Radio', f(c.radio)));
      if (c.a != null) datos.push(m.dato('a, b, c', `${f(c.a)}; ${f(c.b)}; ${f(c.c)}`));
      if (c.tipo === 'parabola') {
        l.punto(c.vertice, { color: l.c.verde, texto: 'V' }); l.punto(c.foco, { color: l.c.magenta, texto: 'F' });
        datos.push(m.dato('Vértice', pto(c.vertice)), m.dato('Foco', pto(c.foco)), m.dato('Directriz', `${c.eje === 'x' ? 'x' : 'y'} = ${f(c.directriz)}`), m.dato('Abre hacia', c.abre));
      }
      if (c.e != null) datos.push(m.dato('Excentricidad', f(c.e)));
      m.leer(datos);
    });
  },
};

const r = String.raw;
const f = (x) => +x.toFixed(2);
// Recta por dos puntos arrastrables: ecuación general, explícita, pendiente; y posición relativa con otra recta.
export default {
  resumen: r`Una recta del plano queda definida por dos puntos. Arrastrá los cuatro puntos: cada par define una recta. Mirá sus ecuaciones, el ángulo entre ellas y la distancia del punto $Q$ a la primera.`,
  observa: [
    r`Paralelas: pendientes iguales ($A_1B_2-A_2B_1=0$). Perpendiculares: $m_1m_2=-1$, o mejor $A_1A_2+B_1B_2=0$, que sirve también si alguna es vertical.`,
    r`Una recta vertical no tiene ecuación explícita $y=mx+b$, pero sí general: $x-c=0$.`,
    r`$d(Q,r)=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.`,
  ],
  montar(m) {
    const P = [[-3, -1], [2, 2], [-2, 3], [1, -3], [3, -1]];
    const formula = m.formula();
    m.panel.append(formula);
    const l = m.lienzo({ x: [-5, 5], y: [-4, 4], etiqueta: 'Dos rectas y un punto Q' });
    const recta = ([x1, y1], [x2, y2]) => { const A = y2 - y1, B = x1 - x2; return [A, B, -(A * x1 + B * y1)]; };
    const tex = ([A, B, C]) => `${f(A)}x${B < 0 ? '' : '+'}${f(B)}y${C < 0 ? '' : '+'}${f(C)}=0`;
    const dibujarRecta = ([A, B, C], color) => (Math.abs(B) > 1e-9 ? l.funcion((x) => -(A * x + C) / B, { color, ancho: 2.5 }) : l.trazo([[-C / A, -50], [-C / A, 50]], { color, ancho: 2.5 }));
    l.alDibujar((l) => {
      l.ejes();
      const r1 = recta(P[0], P[1]), r2 = recta(P[2], P[3]);
      if (Math.hypot(r1[0], r1[1]) < 1e-9 || Math.hypot(r2[0], r2[1]) < 1e-9) { m.leer(m.dato('Recta', 'los dos puntos coinciden')); return; }
      dibujarRecta(r1, l.c.azul); dibujarRecta(r2, l.c.verde);
      const [Q] = [P[4]];
      const d = Math.abs(r1[0] * Q[0] + r1[1] * Q[1] + r1[2]) / Math.hypot(r1[0], r1[1]);
      P.slice(0, 2).forEach((p) => l.punto(p, { color: l.c.azul, radio: 6 }));
      P.slice(2, 4).forEach((p) => l.punto(p, { color: l.c.verde, radio: 6 }));
      l.punto(Q, { color: l.c.magenta, radio: 6, texto: 'Q' });
      formula.fijar(r`\begin{aligned}r_1&:\ ${tex(r1)}\\r_2&:\ ${tex(r2)}\end{aligned}`.replace(/−/g, '-').replace(/(\d)\.(\d)/g, '$1{,}$2'));
      const cruzado = r1[0] * r2[1] - r1[1] * r2[0], escalar = r1[0] * r2[0] + r1[1] * r2[1];
      const ang = (Math.acos(Math.abs(escalar) / (Math.hypot(r1[0], r1[1]) * Math.hypot(r2[0], r2[1]))) * 180) / Math.PI;
      m.leer(m.dato('Pendiente r₁', Math.abs(r1[1]) > 1e-9 ? f(-r1[0] / r1[1]) : 'vertical'),
        m.dato('Posición', Math.abs(cruzado) < 1e-9 ? (Math.abs(r1[0] * r2[2] - r2[0] * r1[2]) + Math.abs(r1[1] * r2[2] - r2[1] * r1[2]) < 1e-9 ? 'coincidentes' : 'paralelas') : Math.abs(escalar) < 1e-9 ? 'perpendiculares' : 'se cortan'),
        m.dato('Ángulo', `${f(ang)}°`), m.dato('d(Q, r₁)', f(d)));
    });
    l.arrastrar(() => P, (i, p) => { P[i] = p; l.redibujar(); }, { ajustar: 0.5, nombres: ['A₁', 'B₁', 'A₂', 'B₂', 'Q'] });
  },
};

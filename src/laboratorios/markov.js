const r = String.raw;
// Dos estados; T tiene por columnas el estado de hoy. Se dibuja la proporción en el estado 1 a lo largo de los días.
export default {
  resumen: r`En una cadena de Márkov $X_{k+1}=TX_k$: cada columna de $T$ dice cómo se reparte mañana lo que hoy está en ese estado. Cambiá las probabilidades y el punto de partida.`,
  observa: [
    r`Sin importar dónde empiece, la proporción se acerca al **vector estacionario** $\bar X$, que cumple $T\bar X=\bar X$.`,
    r`Cuanto más parecidas son las dos columnas de $T$, más rápido se llega: el otro autovalor, $p+q-1$, se va apagando como $(p+q-1)^k$.`,
  ],
  montar(m) {
    let p = 0.8, q = 0.3, x0 = 0;
    const formula = m.formula();
    m.panel.append(formula,
      m.deslizador({ etiqueta: 'De 1 sigue en 1', min: 0, max: 1, paso: 0.05, valor: p, alCambiar: (v) => { p = v; l.redibujar(); } }),
      m.deslizador({ etiqueta: 'De 2 pasa a 1', min: 0, max: 1, paso: 0.05, valor: q, alCambiar: (v) => { q = v; l.redibujar(); } }),
      m.deslizador({ etiqueta: 'Hoy en el estado 1', min: 0, max: 1, paso: 0.05, valor: x0, alCambiar: (v) => { x0 = v; l.redibujar(); } }));
    const l = m.lienzo({ x: [-0.5, 15], y: [-0.1, 1.1], proporcional: false, etiqueta: 'Proporción en el estado 1 día a día' });
    l.alDibujar((l) => {
      l.ejes();
      const pts = [];
      let x = x0;
      for (let k = 0; k <= 15; k++) { pts.push([k, x]); x = p * x + q * (1 - x); }
      const est = q / (1 - p + q || 1);
      l.trazo([[0, est], [15, est]], { color: l.c.verde, guiones: [6, 5], ancho: 1.5 });
      l.trazo(pts, { color: l.c.azul });
      pts.forEach((P) => l.punto(P, { color: l.c.azul, radio: 3.5 }));
      const f = (v) => m.coma(+v.toFixed(2));
      formula.fijar(r`T=\begin{pmatrix}${f(p)}&${f(q)}\\${f(1 - p)}&${f(1 - q)}\end{pmatrix}`);
      m.leer(m.dato('Estacionario', p - q === 1 ? 'no hay uno único' : `(${f(est)}; ${f(1 - est)})`), m.dato('Segundo autovalor', f(p - q)));
    });
  },
};

const r = String.raw;
// Las columnas de A son dos vectores; |det A| es el área del paralelogramo. Los botones aplican las propiedades del determinante.
export default {
  resumen: r`Para una matriz $2\times2$, $\det A$ es el área **orientada** del paralelogramo que forman sus columnas. Arrastrá las puntas o aplicá operaciones y mirá qué le pasa al determinante.`,
  observa: [
    r`Intercambiar las columnas solo cambia el signo: el área es la misma, pero se recorre al revés.`,
    r`Multiplicar una columna por $k$ multiplica el área por $k$. Por eso $\det(kA)=k^n\det A$: se multiplica **cada** columna.`,
    r`Sumarle a una columna un múltiplo de la otra "corre" el paralelogramo sin cambiar base ni altura: el determinante no cambia.`,
  ],
  montar(m) {
    let u = [3, 1], v = [1, 2];
    const l = m.lienzo({ x: [-5, 5], y: [-4, 4], etiqueta: 'Paralelogramo formado por las columnas de A' });
    const formula = m.formula();
    const accion = (texto, f) => m.boton(texto, () => { f(); l.redibujar(); });
    m.panel.append(formula,
      accion('Intercambiar columnas', () => ([u, v] = [v, u])),
      accion('Columna 1 por 2', () => (u = u.map((x) => 2 * x))),
      accion('Columna 1 por −1', () => (u = u.map((x) => -x))),
      accion('C₁ ← C₁ + C₂', () => (u = [u[0] + v[0], u[1] + v[1]])),
      accion('Volver al inicio', () => { u = [3, 1]; v = [1, 2]; }));
    l.alDibujar((l) => {
      l.ejes();
      const d = u[0] * v[1] - u[1] * v[0];
      l.trazo([[0, 0], u, [u[0] + v[0], u[1] + v[1]], v], { cerrar: true, relleno: d >= 0 ? l.c.azul : l.c.magenta, opacidad: 0.2, color: d >= 0 ? l.c.azul : l.c.magenta, ancho: 1 });
      l.flecha([0, 0], u, { color: l.c.azul, ancho: 3 });
      l.flecha([0, 0], v, { color: l.c.verde, ancho: 3 });
      l.texto('C₁', u, { dx: 6 }); l.texto('C₂', v, { dx: 6 });
      formula.fijar(r`\det\begin{pmatrix}${u[0]}&${v[0]}\\${u[1]}&${v[1]}\end{pmatrix}=${m.coma(+d.toFixed(2))}`.replace(/−/g, '-'));
      m.leer(m.dato('Área', +Math.abs(d).toFixed(2)), m.dato('Orientación', Math.abs(d) < 1e-9 ? 'columnas paralelas: det 0' : d > 0 ? 'antihoraria (+)' : 'horaria (−)'));
    });
    l.arrastrar(() => [u, v], (k, P) => { if (k) v = P; else u = P; l.redibujar(); }, { ajustar: 0.5, nombres: ['columna 1', 'columna 2'] });
  },
};

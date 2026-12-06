const r = String.raw;
// Cono doble x² + y² = z² cortado por un plano que contiene la dirección del eje y: la inclinación decide la cónica.
export default {
  resumen: r`Las cónicas se llaman así porque son **cortes de un cono doble** por un plano. Inclinás el plano y lo subís o bajás: según el ángulo comparado con la generatriz del cono, sale una u otra.`,
  observa: [
    r`Plano horizontal: circunferencia. Un poco inclinado: elipse.`,
    r`Exactamente paralelo a una generatriz ($45^\circ$ en este cono): parábola.`,
    r`Más inclinado que la generatriz: corta las dos hojas, hipérbola.`,
    r`Si el plano pasa por el vértice salen las **degeneradas**: un punto, una recta o dos rectas.`,
  ],
  async montar(m) {
    let ang = 20, h = 1;
    const e = await m.escena({ rango: 3, etiqueta: 'Cono doble cortado por un plano' });
    m.panel.append(
      m.deslizador({ etiqueta: 'Inclinación del plano', min: 0, max: 85, paso: 1, valor: ang, formato: (v) => `${v}°`, alCambiar: (v) => { ang = v; dibujar(); } }),
      m.deslizador({ etiqueta: 'Altura', min: -2, max: 2, paso: 0.05, valor: h, alCambiar: (v) => { h = v; dibujar(); } }));
    const dibujar = () => {
      e.limpiar();
      e.parametrizada((u, v) => [v * Math.cos(u), v * Math.sin(u), v], [0, 2 * Math.PI], [-2.5, 2.5], { n: 48, opacidad: 0.45 });
      const a = (ang * Math.PI) / 180, n = [-Math.sin(a), 0, Math.cos(a)];
      // plano: n·(P − (0,0,h)) = 0
      e.plano([0, 0, h], n, { tam: 6, token: 'magenta', opacidad: 0.3 });
      // curva de corte: P = (ρcosθ, ρsinθ, ρ) con −sin(a)ρcosθ + cos(a)ρ = cos(a)h
      const ca = Math.cos(a), sa = Math.sin(a);
      const corte = (s) => (th) => { const d = ca - sa * Math.cos(th); const rho = Math.abs(d) < 1e-6 ? NaN : (ca * h) / d; const p = [s * rho * Math.cos(th), rho * Math.sin(th), rho]; return Math.abs(rho) <= 2.5 ? p : [NaN, NaN, NaN]; };
      if (Math.abs(h) > 0.02) e.curva(corte(1), 0, 2 * Math.PI, { token: 'tinta', grosor: 0.01, n: 360 });
      const nombre = Math.abs(h) <= 0.02 ? (ang < 45 ? 'un punto (degenerada)' : ang === 45 ? 'una recta (degenerada)' : 'dos rectas que se cortan (degenerada)')
        : ang === 0 ? 'circunferencia' : ang < 45 ? 'elipse' : ang === 45 ? 'parábola' : 'hipérbola';
      m.leer(m.dato('Corte', nombre), m.dato('Generatriz', '45°'));
    };
    dibujar();
  },
};

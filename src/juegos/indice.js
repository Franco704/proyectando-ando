// Catálogo de juegos; el código de cada uno se descarga al abrirlo. Contrato: export default { montar(j) -> limpiar? },
// donde j trae { area, h, tex, texto, boton, terminar(puntaje, texto) }.
export const JUEGOS = {
  'a-la-identidad': { titulo: 'A la identidad', resumen: 'Llevá una matriz a la identidad con operaciones elementales, en la menor cantidad de pasos.', parcial: 1 },
  'atrapa-el-vector': { titulo: 'Atrapá el vector', resumen: 'Encontrá los coeficientes α y β que llevan la combinación lineal hasta el blanco.', parcial: 2 },
  'que-conica-es': { titulo: '¿Qué cónica es?', resumen: 'Un minuto para reconocer cónicas desde la ecuación general, degeneradas incluidas.', parcial: 2 },
  'cuadrica-misteriosa': { titulo: 'Cuádrica misteriosa', resumen: 'Mirá los signos y la variable que falta: ¿qué superficie es?', parcial: 2 },
  'vf-relampago': { titulo: 'Verdadero o falso relámpago', resumen: 'Afirmaciones de parciales y finales reales, un minuto, sin red.', parcial: 'final' },
};

export async function cargarJuego(id) {
  if (!JUEGOS[id]) return null;
  const { default: juego } = await import(`./${id}.js`);
  return { id, ...JUEGOS[id], ...juego };
}

// Entero aleatorio en [a, b]
export const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const elegir = (lista) => lista[Math.floor(Math.random() * lista.length)];

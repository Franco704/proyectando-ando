// Registro de laboratorios: el catálogo conoce título y parcial; el código de cada uno se descarga al abrirlo (proxy virtual).
const L = (titulo, parcial) => ({ titulo, parcial });
export const LABORATORIOS = {
  'producto-de-matrices': L('Producto de matrices, fila por columna', 1),
  markov: L('Cadena de Márkov', 1),
  'determinante-area': L('El determinante es un área', 1),
  'gauss-jordan': L('Gauss-Jordan paso a paso', 1),
  'sistemas-2x2': L('Dos rectas, un sistema', 1),
  'tres-planos': L('Tres planos en el espacio', 1),
  'minimos-cuadrados': L('Mínimos cuadrados', 1),
  'vectores-en-el-plano': L('Vectores en el plano', 2),
  'producto-vectorial': L('Producto vectorial y mixto', 2),
  'combinacion-lineal': L('Combinación lineal y generado', 2),
  'rectas-en-r2': L('Rectas en el plano', 2),
  'recta-y-plano': L('Recta y plano en R³', 2),
  'lugar-geometrico': L('Cónicas como lugar geométrico', 2),
  'ecuacion-general': L('De la ecuación general a la canónica', 2),
  'cortes-del-cono': L('Cortes del cono', 2),
  cuadricas: L('Superficies cuádricas', 2),
  'transformacion-lineal': L('Transformación lineal del plano', 2),
  autovectores: L('Autovectores: los que no giran', 2),
};

export async function cargarLaboratorio(id) {
  if (!LABORATORIOS[id]) return null;
  const { default: lab } = await import(`./${id}.js`);
  return { id, ...LABORATORIOS[id], ...lab };
}

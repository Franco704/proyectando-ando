// Mapa de la materia. Los metadatos viven acá (livianos) y el contenido de cada módulo se carga al entrar.
// En la FRT el primer parcial toma álgebra (matrices, determinantes, rango, inversa y sistemas) y el segundo,
// geometría (vectores, espacios vectoriales, recta y plano, cónicas). Las cuádricas y las unidades 8 y 9
// están en el programa pero casi no aparecen en los exámenes recopilados: se estudian para el final.

export const PARCIALES = [
  {
    n: 1, titulo: 'Primer parcial', tema: 'Álgebra lineal',
    descripcion: 'Matrices y sus operaciones, determinantes, rango y matriz inversa, ecuaciones matriciales y sistemas de ecuaciones lineales con Rouché-Frobenius, Cramer y Gauss-Jordan.',
  },
  {
    n: 2, titulo: 'Segundo parcial', tema: 'Geometría analítica',
    descripcion: 'Vectores en el plano y el espacio, espacios vectoriales, recta y plano en R³, cónicas y cuádricas. Al final, transformaciones lineales y autovalores, del programa.',
  },
];

export const UNIDADES = {
  1: 'Unidad 1: matrices y determinantes',
  2: 'Unidad 2: sistemas de ecuaciones lineales',
  3: 'Unidad 3: vectores geométricos',
  4: 'Unidad 4: espacios vectoriales',
  5: 'Unidad 5: recta y plano',
  6: 'Unidad 6: cónicas',
  7: 'Unidad 7: superficies cuádricas',
  8: 'Unidad 8: transformaciones lineales',
  9: 'Unidad 9: autovalores y autovectores',
};

// id = mNN: es la ruta (#/modulo/m07) y la clave del progreso guardado, así que no cambia; archivo = el tema.
// tp = cómo se llama el práctico en la guía de la cátedra (null si la unidad no tiene práctico propio).
const ARCHIVOS = {
  m01: 'matrices', m02: 'determinantes', m03: 'rango-y-matriz-inversa', m04: 'sistemas-de-ecuaciones-lineales',
  m05: 'vectores-geometricos', m06: 'espacios-vectoriales', m07: 'recta-y-plano', m08: 'conicas',
  m09: 'superficies-cuadricas', m10: 'transformaciones-lineales', m11: 'autovalores-y-autovectores',
};
const m = (n, parcial, unidad, tp, titulo, resumen, labs = []) => {
  const id = `m${String(n).padStart(2, '0')}`;
  return { id, n, archivo: ARCHIVOS[id], parcial, unidad, tp, titulo, resumen, labs };
};

export const MODULOS = [
  m(1, 1, 1, 'TP 1', 'Matrices', 'Tipos, suma, producto y ecuaciones matriciales', ['producto-de-matrices', 'markov']),
  m(2, 1, 1, 'TP 2', 'Determinantes', 'Cofactores, propiedades y el determinante como área', ['determinante-area']),
  m(3, 1, 1, 'TP 3', 'Rango y matriz inversa', 'Operaciones elementales, Gauss-Jordan e inversa', ['gauss-jordan']),
  m(4, 1, 2, 'TP 4', 'Sistemas de ecuaciones lineales', 'Rouché-Frobenius, Cramer, Gauss-Jordan y mínimos cuadrados', ['sistemas-2x2', 'tres-planos', 'minimos-cuadrados']),
  m(5, 2, 3, 'TP 6', 'Vectores geométricos', 'Producto escalar, vectorial y mixto con su geometría', ['vectores-en-el-plano', 'producto-vectorial']),
  m(6, 2, 4, 'TP de espacios vectoriales', 'Espacios vectoriales', 'Subespacios, independencia lineal, bases y coordenadas', ['combinacion-lineal']),
  m(7, 2, 5, 'TP 7', 'Recta y plano', 'Ecuaciones, ángulos, distancias e intersecciones', ['rectas-en-r2', 'recta-y-plano']),
  m(8, 2, 6, 'TP 8', 'Cónicas', 'Circunferencia, parábola, elipse e hipérbola', ['lugar-geometrico', 'ecuacion-general', 'cortes-del-cono']),
  m(9, 2, 7, 'TP 9', 'Superficies cuádricas', 'Esfera, elipsoide, hiperboloides, paraboloides, conos y cilindros', ['cuadricas']),
  m(10, 2, 8, null, 'Transformaciones lineales', 'Núcleo, imagen y matriz asociada', ['transformacion-lineal']),
  m(11, 2, 9, null, 'Autovalores y autovectores', 'Polinomio característico y diagonalización', ['autovectores']),
];

export const moduloPorId = (id) => MODULOS.find((x) => x.id === id);
export const modulosDe = (parcial) => MODULOS.filter((x) => x.parcial === parcial);
export const rotulo = (m) => m.tp ? `${m.tp} · unidad ${m.unidad}` : `Unidad ${m.unidad} · sin práctico de la cátedra`;

// Carga perezosa del contenido (Virtual Proxy): el primer parcial no descarga el texto del segundo.
export async function cargarModulo(id) {
  const meta = moduloPorId(id);
  if (!meta) return null;
  const carpeta = meta.parcial === 1 ? 'primer-parcial' : 'segundo-parcial';
  const contenido = (await import(`./${carpeta}/${meta.archivo}.js`)).default;
  return { ...meta, ...contenido };
}

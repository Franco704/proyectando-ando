# Proyectando Ando

Guía de estudio de **Álgebra y Geometría Analítica (UTN-FRT, 1.er año)**, armada con el material de la cátedra: teoría, trabajos prácticos y las fotos de los parciales y finales tomados desde 2016. Sirve para la cursada (por parcial y por tema) y para preparar el final.

- **Primer parcial (álgebra lineal):** matrices, determinantes, rango y matriz inversa, sistemas de ecuaciones lineales (Rouché-Frobenius, Cramer, Gauss-Jordan, mínimos cuadrados).
- **Segundo parcial (geometría analítica):** vectores geométricos, espacios vectoriales, recta y plano, cónicas, superficies cuádricas. Al final, transformaciones lineales y autovalores, que están en el programa pero no tienen material de la cátedra (la guía lo avisa).
- **18 laboratorios**, 5 en 3D: producto fila por columna, Márkov, el determinante como área, Gauss-Jordan paso a paso, dos rectas y tres planos de un sistema, mínimos cuadrados, vectores y proyección, producto vectorial y mixto, combinación lineal, rectas en el plano, recta y plano en R³, cónicas como lugar geométrico, de la ecuación general a la canónica, cortes del cono, cuádricas, transformación lineal y autovectores.
- **5 juegos:** llevar una matriz a la identidad, atrapar un vector con una combinación lineal, reconocer cónicas contra reloj, cuádrica misteriosa y verdadero o falso relámpago con afirmaciones de exámenes reales.
- **Exámenes resueltos:** 14 finales y 20 parciales, recuperatorios e integrales, ítem por ítem. Donde la foto tiene un error de imprenta, la resolución lo marca (Final 5, Final B).
- **Apuntes a mano** de Santiago Naranjo para descargar, videos de la cátedra por unidad, autoevaluación con explicación, simulacros, repaso de falladas y hoja de fórmulas.

Las cuentas de las resoluciones se verificaron con el mismo motor de álgebra que usan los laboratorios (`src/algebra/`).

Sitio en GitHub Pages: [franco704.github.io/proyectando-ando](https://franco704.github.io/proyectando-ando/)

## Gracias

- **Pato Fleury**, por el material de la cátedra: apuntes de teoría, trabajos prácticos y exámenes.
- **Ana Paula Lopez**, por recopilar y ordenar todo ese material.
- **Santiago Naranjo**, por sus resúmenes escritos a mano (carpeta `apuntes/`, comprimidos a 150 ppp).

## Cómo está hecha

HTML, CSS y JavaScript con módulos ES, sin build. Como los navegadores no cargan módulos desde `file://`, para verla en tu compu levantá un servidor estático en la carpeta (por ejemplo `python3 -m http.server`) y abrí `http://localhost:8000`. Three.js y KaTeX se cargan desde jsDelivr con versión fija; Three.js solo se descarga al abrir un laboratorio 3D. El progreso se guarda en el navegador (clave `proyectando-ando:v1`).

```
src/
  main.js            raíz de composición: conecta almacén, router y vistas
  nucleo/            router por hash y almacén observable del progreso
  algebra/           matrices, sistemas, vectores, recta y plano, cónicas (sin dependencias)
  graficos/          Lienzo2D (canvas, con puntos arrastrables) y Escena3D (fachada sobre Three.js)
  ui/atomos|moleculas|organismos/   componentes en atomic design
  temario/           índice de la materia y un archivo por tema (primer-parcial/, segundo-parcial/)
  laboratorios/      un archivo por laboratorio, más su registro
  juegos/            un archivo por juego, más su registro
  examenes/          finales, parciales e integrales resueltos, bloques del simulacro y ranking
  estudio/           hoja de fórmulas, videos y otras guías
  vistas/            páginas
styles/              tokens, base y una hoja por nivel de atomic design
apuntes/             PDF de Santiago Naranjo
```

Diseño *mobile-first* con la identidad de una carpeta de Álgebra: hoja cuadriculada, birome azul para el primer parcial, verde para el segundo y magenta para el final; el rojo solo marca errores. En oscuro, pizarrón verde y tizas. Los números de módulo van entre corchetes, como elementos de una matriz. La portada abre con una transformación lineal que se arrastra: las columnas de la matriz son las imágenes de î y ĵ, la circunferencia unidad se vuelve elipse y el determinante se lee en vivo. Tipografía: Archivo para títulos e interfaz, Newsreader para la teoría y KaTeX para las fórmulas.

Para sumar un laboratorio: crear el archivo con `{ resumen, observa, montar(m) }` y agregar una línea en `src/laboratorios/indice.js`. El marco común (`ui/organismos/laboratorio.js`) arma la estructura y libera los gráficos al salir.

## Pruebas

```
npm test
```

`tests/algebra.test.js` recalcula con el motor los resultados de los exámenes resueltos. `tests/contenido.test.js` revisa que cada módulo tenga teoría, ejercicios y preguntas, que existan todas las referencias a laboratorios, juegos, módulos y apuntes, que ninguna fórmula quede abierta y que la opción correcta no sea casi siempre la más larga.

## También probá

### 1.er año

- [Programando Ando](https://franco704.github.io/programando-ando/): Algoritmos y Estructuras de Datos ([repositorio](https://github.com/Franco704/programando-ando))

### 2.º año

- [Integrando Ando](https://franco704.github.io/integrando-ando/): Análisis Matemático II ([repositorio](https://github.com/Franco704/integrando-ando))
- [Operando Ando](https://franco704.github.io/operando-ando/): Sistemas Operativos ([repositorio](https://github.com/Franco704/operando-ando))
- [Induciendo Ando](https://franco704.github.io/induciendo-ando/): Física II ([repositorio](https://github.com/Franco704/induciendo-ando))

### 3.er año

- [Consultando Ando](https://franco704.github.io/consultando-ando/): Gestión de Datos ([repositorio](https://github.com/Franco704/consultando-ando))
- [Prototipando Ando](https://franco704.github.io/prototipando-ando/): Diseño UX para Productos Digitales ([repositorio](https://github.com/Franco704/prototipando-ando))
- [Cifrando Ando](https://franco704.github.io/cifrando-ando/): Seguridad Informática ([repositorio](https://github.com/Franco704/cifrando-ando))
- [Backeando Ando](https://franco704.github.io/backeando-ando/): Desarrollo de Software, backend ([repositorio](https://github.com/Franco704/backeando-ando))
- [Fronteando Ando](https://franco704.github.io/fronteando-ando/): Desarrollo de Software, frontend ([repositorio](https://github.com/Franco704/fronteando-ando))
- [Diseñando Ando](https://franco704.github.io/disenando-ando/): Diseño de Sistemas de Información ([repositorio](https://github.com/Franco704/disenando-ando))
- [Iterando Ando](https://franco704.github.io/iterando-ando/): Matemática Superior ([repositorio](https://github.com/Franco704/iterando-ando))
- [Modulando Ando](https://franco704.github.io/modulando-ando/): Comunicación de Datos ([repositorio](https://github.com/Franco704/modulando-ando))
- [Probando Ando](https://franco704.github.io/probando-ando/): Probabilidad y Estadística ([repositorio](https://github.com/Franco704/probando-ando))
- [Economizando Ando](https://franco704.github.io/economizando-ando/): Economía ([repositorio](https://github.com/Franco704/economizando-ando))

### 4.º año

- [Legislando Ando](https://franco704.github.io/legislando-ando/): Legislación ([repositorio](https://github.com/Franco704/legislando-ando))

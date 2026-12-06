const r = String.raw;

export default {
  intro: r`El determinante es **un número** asociado a una matriz cuadrada. Dice si la matriz es inversible ($|A|\neq0$), si un sistema cuadrado tiene solución única y, en geometría, cuánto **área o volumen** encierran sus filas. En los parciales se pide calcularlo "**aplicando propiedades**": hacer ceros antes de desarrollar.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Definición, menores y cofactores',
      texto: r`- Orden 1: $|a_{11}|=a_{11}$.
- Orden 2: $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$.
- Orden 3 (regla de Sarrus): se suman los productos de las diagonales "hacia abajo" y se restan los de "hacia arriba". **Sarrus solo vale para orden 3.**

El **menor** $M_{ij}$ es el determinante de la submatriz que queda al **borrar la fila $i$ y la columna $j$**. El **cofactor** (o adjunto) es

$$C_{ij}=(-1)^{i+j}M_{ij}$$

El signo $(-1)^{i+j}$ sigue un tablero de ajedrez que empieza con $+$ arriba a la izquierda.

**Determinante de orden $n$ (desarrollo de Laplace)**: se elige una fila $i$ (o una columna) y

$$|A|=\sum_{j=1}^{n}a_{ij}\,C_{ij}=a_{i1}C_{i1}+a_{i2}C_{i2}+\cdots+a_{in}C_{in}$$

Da lo mismo cualquier fila o columna: conviene la que tenga **más ceros**.

> En un final preguntaron: "escriba la matriz general de orden 3 y el cofactor de $a_{13}$". Es $C_{13}=(-1)^{1+3}\begin{vmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{vmatrix}=a_{21}a_{32}-a_{22}a_{31}$. Ojo: el cofactor es **un número**, no la submatriz.`,
    },
    {
      id: 'propiedades', titulo: 'Propiedades',
      texto: r`1. $|A^t|=|A|$: todo lo que vale para filas vale para columnas.
2. Si una fila (o columna) es **nula**, $|A|=0$.
3. Si dos filas son **iguales o proporcionales**, $|A|=0$. Más general: si una fila es **combinación lineal** de otras, $|A|=0$.
4. **Permutar** dos filas cambia el signo del determinante.
5. Multiplicar **una** fila por $k$ multiplica el determinante por $k$. Por eso $|kA|=k^n|A|$ si $A$ es de orden $n$ (cada una de las $n$ filas aporta un $k$).
6. Sumar a una fila un múltiplo de otra **no cambia** el determinante. Es la propiedad que permite hacer ceros.
7. Si una fila es suma de dos, el determinante se separa en suma de dos determinantes.
8. Triangular (o diagonal): $|A|$ es el **producto de la diagonal**. En particular $|I|=1$ y $|kI_n|=k^n$.
9. $|AB|=|A|\,|B|$ y, si existe la inversa, $|A^{-1}|=\dfrac1{|A|}$.

> Lo que **no** vale: $|A+B|\neq|A|+|B|$ y $|kA|\neq k|A|$ (salvo orden 1). Son las trampas favoritas de los verdadero o falso: "si $|A|=4$ y $A$ es $3\times3$, entonces $|2A|=8$" es falso; vale $2^3\cdot4=32$.

**Dos propiedades que anulan un determinante** (pregunta de final): una fila nula; dos filas proporcionales (o una combinación lineal de las otras).`,
    },
    {
      id: 'metodo', titulo: 'Cómo calcularlo aplicando propiedades',
      texto: r`El método de los parciales es: **hacer ceros con la propiedad 6 y después desarrollar** por la fila o columna con ceros.

1. Elegir un elemento "cómodo" (un $1$ o un $-1$) como pivote.
2. Con operaciones $F_i\leftarrow F_i+kF_j$, hacer cero el resto de su columna. El determinante no cambia.
3. Desarrollar por esa columna: queda un solo término, $a\cdot C$, de orden $n-1$.
4. Repetir hasta llegar a orden 2 o 3.

Cada **permutación** suma un signo menos y cada fila **multiplicada** por $k$ obliga a dividir el resultado por $k$. Lo más seguro es usar solo la operación 6.`,
    },
    {
      id: 'geometria', titulo: 'El determinante como área y volumen',
      texto: r`Si las columnas de una matriz $2\times2$ son los vectores $\vec u$ y $\vec v$, entonces $|\det(\vec u\ \vec v)|$ es el **área del paralelogramo** que forman. En $3\times3$, $|\det(\vec a\ \vec b\ \vec c)|$ es el **volumen del paralelepípedo** (es el producto mixto de la unidad 3).

- El **signo** dice la orientación: positivo si al ir de $\vec u$ a $\vec v$ se gira en sentido antihorario.
- $\det=0$ significa que el paralelogramo se **aplastó**: los vectores son paralelos (dependientes). Por eso una matriz con filas proporcionales tiene determinante nulo.
- Como transformación, $A$ multiplica todas las áreas por $|\det A|$ (lo vas a ver en la portada y en el laboratorio).`,
    },
  ],
  ejercicios: [
    {
      fuente: '1.er parcial, 5/07/2018, tema 2, práctica 3',
      enunciado: r`Calcule $\begin{vmatrix}0&5&7&-4\\1&2&3&0\\0&1&2&1\\0&0&9&-1\end{vmatrix}$.`,
      pasos: [
        r`La primera columna ya tiene tres ceros: se desarrolla por ella. El único término es $a_{21}C_{21}=1\cdot(-1)^{2+1}M_{21}$.`,
        r`$M_{21}=\begin{vmatrix}5&7&-4\\1&2&1\\0&9&-1\end{vmatrix}$. Por Sarrus: $5\cdot2\cdot(-1)+7\cdot1\cdot0+(-4)\cdot1\cdot9-[(-4)\cdot2\cdot0+5\cdot1\cdot9+7\cdot1\cdot(-1)]$`,
        r`$=-10+0-36-(0+45-7)=-46-38=-84$`,
        r`$|A|=1\cdot(-1)\cdot(-84)=84$.`,
      ],
      respuesta: r`$|A|=84$.`,
      lab: 'determinante-area',
    },
    {
      fuente: '1.er parcial, 4/07/2019, tema 2, ejercicio III',
      enunciado: r`Sea $A=\begin{pmatrix}10&1&3&1&0\\9&0&-3&-1&0\\12&-2&6&-3&1\\3&0&0&0&0\\4&3&1&-2&0\end{pmatrix}$. a) Calcule $\det(A)$. b) ¿Es singular? c) Calcule $\det(2A)$.`,
      pasos: [
        r`La fila 4 tiene un solo elemento no nulo: $a_{41}=3$. Desarrollando por ella: $|A|=3\,(-1)^{4+1}M_{41}=-3M_{41}$.`,
        r`$M_{41}=\begin{vmatrix}1&3&1&0\\0&-3&-1&0\\-2&6&-3&1\\3&1&-2&0\end{vmatrix}$: la última columna tiene un solo no nulo ($1$ en la posición $(3,4)$): $M_{41}=1\cdot(-1)^{3+4}\begin{vmatrix}1&3&1\\0&-3&-1\\3&1&-2\end{vmatrix}$.`,
        r`Ese $3\times3$ vale $1(6+1)-3(0+3)+1(0+9)=7-9+9=7$, así que $M_{41}=-7$ y $|A|=-3(-7)=21$.`,
        r`**b)** $|A|=21\neq0$: $A$ es **no singular** (tiene inversa). **c)** $|2A|=2^5\cdot21=672$, porque $A$ es de orden 5.`,
      ],
      respuesta: r`$|A|=21$, no singular, $|2A|=672$.`,
    },
    {
      fuente: 'Recuperatorio del 1.er parcial, 1/12/2022 (noche), teoría 2 a',
      enunciado: r`Verdadero o falso: si $\begin{vmatrix}p&q&f\\a&b&c\\r&s&t\end{vmatrix}=2$, entonces $\begin{vmatrix}3p&3f&-3q\\a&c&-b\\r&t&-s\end{vmatrix}=6$.`,
      pasos: [
        r`Se saca el $3$ de la fila 1: $3\begin{vmatrix}p&f&-q\\a&c&-b\\r&t&-s\end{vmatrix}$.`,
        r`Se saca el $-1$ de la columna 3: $-3\begin{vmatrix}p&f&q\\a&c&b\\r&t&s\end{vmatrix}$.`,
        r`Se permutan las columnas 2 y 3 (cambia el signo): $+3\begin{vmatrix}p&q&f\\a&b&c\\r&s&t\end{vmatrix}=3\cdot2=6$.`,
      ],
      respuesta: r`**Verdadero.**`,
    },
    {
      fuente: 'Recuperatorio del 1.er parcial, 1/12/2022 (noche), práctica 3',
      enunciado: r`a) Si $\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=7$, calcule $\begin{vmatrix}g&2h&i\\a&2b&c\\d&2e&f\end{vmatrix}$. b) Halle $x$ tal que $\begin{vmatrix}4&x^2&3\\6&x&1\\5&4&2\end{vmatrix}=-28$.`,
      pasos: [
        r`**a)** Se saca el $2$ de la columna 2: $2\begin{vmatrix}g&h&i\\a&b&c\\d&e&f\end{vmatrix}$. Las filas están en el orden $3,1,2$: es una permutación **cíclica**, que se logra con dos intercambios (signo $+$). Resultado: $2\cdot7=14$.`,
        r`**b)** Desarrollo por la primera fila: $4(2x-4)-x^2(12-5)+3(24-5x)=-7x^2-7x+56$.`,
        r`$-7x^2-7x+56=-28\Rightarrow x^2+x-12=0\Rightarrow x=3$ o $x=-4$.`,
      ],
      respuesta: r`a) $14$. b) $x=3$ o $x=-4$.`,
    },
    {
      fuente: 'Recuperatorio del 1.er parcial, 1/12/2022, práctica 3',
      enunciado: r`Encuentre, **aplicando propiedades**, $|B|=\begin{vmatrix}1&2&-1\\0&3&4\\1&5&3\end{vmatrix}$.`,
      pasos: [
        r`Se mira antes de calcular: $F_1+F_2=(1,5,3)=F_3$. La fila 3 es combinación lineal de las otras dos.`,
        r`Con $F_3\leftarrow F_3-F_1-F_2$ (no cambia el determinante) queda una fila nula.`,
      ],
      respuesta: r`$|B|=0$, sin hacer ninguna multiplicación.`,
    },
    {
      fuente: '1.er parcial, 5/07/2018 (noche), teoría 2 b',
      enunciado: r`Verdadero o falso: $\begin{vmatrix}1&1&x\\-2&x&4\\1&2-x^2&2x-1\end{vmatrix}=(2+x)(1-x)(-3-2x)$.`,
      pasos: [
        r`Desarrollo por la primera fila: $1\,[x(2x-1)-4(2-x^2)]-1\,[-2(2x-1)-4]+x\,[-2(2-x^2)-x]$.`,
        r`$=6x^2-x-8+4x+2+2x^3-x^2-4x=2x^3+5x^2-x-6$.`,
        r`$(2+x)(1-x)(-3-2x)=(2-x-x^2)(-3-2x)=2x^3+5x^2-x-6$. Coinciden.`,
      ],
      respuesta: r`**Verdadero.** Control rápido: con $x=1$ las filas 1 y 3 quedan iguales, y ambos lados dan $0$.`,
    },
  ],
  preguntas: [
    { id: 'm02-q1', p: r`$A$ es $3\times3$ con $|A|=-3$. ¿Cuánto vale $|2A|$?`, opciones: [r`$-6$`, r`$-24$`, r`$6$`, r`$-9$`], ok: 1, por: r`$|2A|=2^3|A|=8(-3)=-24$. El $-6$ sale de olvidar que el 2 multiplica las **tres** filas.` },
    { id: 'm02-q2', p: r`$B$ es $3\times3$ y $|B|=-2$. ¿Cuánto vale $|4B^t|$?`, opciones: [r`$8$`, r`$-8$`, r`$-128$`, r`$128$`], ok: 2, por: r`$|B^t|=|B|=-2$ y $|4B^t|=4^3(-2)=-128$. El "$8$" que proponía un final sale de multiplicar $4\cdot(-2)$ y además perder el signo.` },
    { id: 'm02-q3', p: r`Se intercambian la fila 1 con la 2 y después la 2 con la 3 de una matriz $3\times3$. El determinante:`, opciones: [r`Cambia de signo`, r`No cambia`, r`Se anula`, r`Se multiplica por $3$`], ok: 1, por: r`Dos permutaciones: el signo cambia dos veces y vuelve al original.` },
    { id: 'm02-q4', p: r`¿Cuál de estas operaciones **sí** cambia el valor del determinante?`, opciones: [r`$F_2\leftarrow F_2-5F_1$`, r`Transponer la matriz`, r`$F_2\leftarrow 5F_2-F_1$`, r`$C_3\leftarrow C_3+C_1$`], ok: 2, por: r`$5F_2-F_1$ multiplica la fila 2 por $5$ antes de sumar: el determinante queda multiplicado por $5$. Las otras tres lo dejan igual.` },
    { id: 'm02-q5', p: r`Si $A$ es inversible y $|A^{-1}|=-\frac12$, entonces $|A|$ es:`, opciones: [r`$\frac12$`, r`$-2$`, r`$2$`, r`$-\frac12$`], ok: 1, por: r`$|A|\,|A^{-1}|=|AA^{-1}|=|I|=1$, así que $|A|=-2$.` },
    { id: 'm02-q6', p: r`$A=\begin{pmatrix}-2&3\\3&-4\end{pmatrix}$. ¿Se cumple $|A^{-1}|=-|A|$?`, opciones: [r`Sí, porque $|A|=-1$`, r`No: $|A^{-1}|=-1$ y $-|A|=1$`, r`Sí, siempre se cumple`, r`No existe $A^{-1}$`], ok: 1, por: r`$|A|=8-9=-1$, $|A^{-1}|=\frac1{-1}=-1$ y $-|A|=1$. Es falso, aunque los números "se parezcan". Salió en el final del 3/12/2026.` },
    { id: 'm02-q7', p: r`¿Para qué matrices se puede usar la regla de Sarrus?`, opciones: [r`Para cualquier matriz cuadrada`, r`Solo para las de orden 3`, r`Para las de orden 2 y 3`, r`Solo para las triangulares`], ok: 1, por: r`Sarrus es un atajo del desarrollo de Laplace que **solo** funciona en orden 3. En orden 4 da cualquier cosa.` },
    { id: 'm02-q8', p: r`Las columnas de $A$ ($2\times2$) son $\vec u=(3,1)$ y $\vec v=(1,2)$. El área del paralelogramo que forman es:`, opciones: [r`$7$`, r`$5$`, r`$-5$`, r`$\sqrt{10}\sqrt5$`], ok: 1, por: r`$\det=3\cdot2-1\cdot1=5$. El área es $|\det|=5$; un determinante negativo daría la misma área con la orientación invertida.` },
  ],
};

const r = String.raw;

export default {
  intro: r`Un sistema de ecuaciones lineales se escribe como **una sola ecuación matricial** $A\cdot X=B$. Todo lo anterior converge acá: el **rango** decide si hay solución (Rouché-Frobenius), el **determinante** decide si es única (Cramer) y las **operaciones elementales** la encuentran (Gauss-Jordan). El ejercicio estrella: "determine $k$ para que el sistema sea compatible determinado, indeterminado o incompatible".`,
  teoria: [
    {
      id: 'definiciones', titulo: 'Definiciones y notación matricial',
      texto: r`Un sistema de $m$ ecuaciones con $n$ incógnitas

$$\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1\\\quad\vdots\\a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=b_m\end{cases}\iff A_{m\times n}\,X_{n\times1}=B_{m\times1}$$

$A$ es la **matriz de coeficientes**, $X$ el vector de incógnitas y $B$ el de términos independientes. La **matriz ampliada** es $A^*=(A\,|\,B)$, de $m\times(n+1)$.

- **Homogéneo** si $B=N$; **no homogéneo** si algún $b_i\neq0$.
- **Solución**: una $n$-upla que verifica todas las ecuaciones a la vez.
- **Sistemas equivalentes**: tienen el mismo conjunto solución. Las operaciones elementales sobre las filas de $A^*$ dan sistemas equivalentes (por eso Gauss-Jordan funciona).

**Clasificación**:

- **Compatible** (tiene solución): **determinado** (SCD, única) o **indeterminado** (SCI, infinitas).
- **Incompatible** (SI): no tiene solución.

No hay término medio: un sistema lineal no puede tener exactamente dos soluciones. Si $X_1\neq X_2$ son soluciones, todos los $X_1+t(X_2-X_1)$ también lo son.`,
    },
    {
      id: 'rouche', titulo: 'Teorema de Rouché-Frobenius',
      texto: r`**Enunciado**: el sistema $A_{m\times n}X=B$ es **compatible si y solo si** $r(A)=r(A^*)$.

**Consecuencias** (siempre se piden junto con el enunciado):

1. Si $r(A)\neq r(A^*)$ (necesariamente $r(A^*)=r(A)+1$), el sistema es **incompatible**.
2. Si $r(A)=r(A^*)=n$ (número de incógnitas), es **compatible determinado**.
3. Si $r(A)=r(A^*)<n$, es **compatible indeterminado**, con $n-r$ **incógnitas libres** (grados de libertad).

**Sistemas homogéneos** $AX=N$: siempre son compatibles, porque la columna de ceros no aumenta el rango, y siempre admiten la **solución trivial** $X=N$.

- $r(A)=n$: solo la trivial.
- $r(A)<n$: infinitas soluciones además de la trivial. Si $A$ es cuadrada, esto pasa exactamente cuando $|A|=0$.

> Las trampas de los finales: "3 ecuaciones y 4 incógnitas, entonces tiene infinitas soluciones" es **falso** (puede ser incompatible; lo que no puede ser es determinado). "Si $r(A)<3$ y $X_0$ es solución, es la única" es **falso**: si hay solución y el rango no llega a $n=4$, hay infinitas. "$AX=N$ tiene única solución" es falso: depende del rango.`,
    },
    {
      id: 'cramer', titulo: 'Regla de Cramer',
      texto: r`Un sistema es **cramer**iano si es **cuadrado** ($m=n$) y $|A|\neq0$. Entonces tiene solución **única** y

$$x_j=\frac{|A_j|}{|A|}$$

donde $A_j$ es la matriz que se obtiene **reemplazando la columna $j$ de $A$ por la columna $B$**.

**¿Bajo qué condiciones un sistema cuadrado tiene solución única?** Cuando $|A|\neq0$ (equivalentemente $r(A)=n$, o $A$ inversible). En ese caso, además, $X=A^{-1}B$.

Si $|A|=0$, Cramer **no sirve** y hay que ir a Rouché: el sistema puede ser SCI o SI.

> Ejercicio típico al revés: "la incógnita $y$ es $\frac{|\cdots|}{|\cdots|}$; reconstruya el sistema". El denominador es $A$ y, en el numerador, la columna que **cambió** respecto de $A$ es $B$.`,
    },
    {
      id: 'gauss', titulo: 'Método de Gauss-Jordan',
      texto: r`1. Se escribe la matriz ampliada $(A\,|\,B)$.
2. Con operaciones elementales sobre filas se lleva $A$ a la forma **escalonada reducida**: pivotes iguales a 1 y ceros arriba y abajo de cada pivote.
3. Se lee: el rango de $A$ y el de $A^*$ (Rouché) y, si es compatible, la solución.

Si queda una fila $(0\ 0\ \cdots\ 0\,|\,c)$ con $c\neq0$, es la ecuación $0=c$: **incompatible**.

Si es SCI, las columnas sin pivote son las **incógnitas libres**: se les da un parámetro ($t$, $\lambda$) y se despejan las demás. La solución general queda en forma vectorial:

$$X=X_p+t\,\vec v$$

($X_p$ es una solución particular y $\vec v$ resuelve el homogéneo). Geométricamente es una **recta** (un parámetro) o un **plano** (dos parámetros).

### Sistemas con parámetro
1. Si el sistema es cuadrado, se calcula $|A|$ en función del parámetro. Para los valores que **no** lo anulan, es SCD.
2. Para cada valor que lo anula, se **reemplaza** y se estudian los rangos con Gauss.`,
    },
    {
      id: 'geometria', titulo: 'Interpretación geométrica',
      texto: r`**Dos incógnitas**: cada ecuación es una **recta** del plano.

- SCD: las rectas se cortan en un punto.
- SCI: son la misma recta (coincidentes).
- SI: son paralelas distintas.

**Tres incógnitas**: cada ecuación es un **plano** del espacio.

- $r(A)=r(A^*)=3$: los tres planos se cortan en **un punto**.
- $r(A)=r(A^*)=2$: se cortan en **una recta** (como las hojas de un libro).
- $r(A)=r(A^*)=1$: los tres son **el mismo plano**.
- $r(A)=2$, $r(A^*)=3$: no hay punto común (forman un "prisma" o dos son paralelos).
- $r(A)=1$, $r(A^*)=2$: planos **paralelos** sin punto común.

En un homogéneo todos los planos pasan por el origen, así que el conjunto solución es el **origen**, una **recta por el origen** o un **plano por el origen**.`,
    },
    {
      id: 'minimos', titulo: 'Mínimos cuadrados y pseudo-inversa',
      texto: r`Cuando un sistema es **incompatible** (típico: más ecuaciones que incógnitas, datos medidos con error) se busca el $\hat X$ que hace **más chico el error** $\|A\hat X-B\|^2$. Ese $\hat X$ cumple las **ecuaciones normales**:

$$A^tA\,\hat X=A^tB\quad\Rightarrow\quad\hat X=(A^tA)^{-1}A^tB$$

La matriz $A^+=(A^tA)^{-1}A^t$ es la **pseudo-inversa** (por izquierda) de $A$: existe si las columnas de $A$ son independientes, aunque $A$ no sea cuadrada. Si $A$ es cuadrada e inversible, $A^+=A^{-1}$.

**Aplicación**: ajustar una recta $y=a+bx$ a puntos $(x_i,y_i)$. Cada punto da una ecuación $a+bx_i=y_i$; el sistema es incompatible y la solución de mínimos cuadrados es la **recta de regresión**.`,
    },
  ],
  ejercicios: [
    {
      fuente: '1.er parcial, 4/07/2024, tema 4, práctica 2',
      enunciado: r`Clasifique y resuelva por Rouché-Frobenius y Gauss-Jordan: $\begin{cases}x+2y-z=-1\\2x+5y-2z=1\\5x+11y-5z=-2\end{cases}$`,
      pasos: [
        r`$\left(\begin{array}{ccc|c}1&2&-1&-1\\2&5&-2&1\\5&11&-5&-2\end{array}\right)$. $F_2\leftarrow F_2-2F_1$, $F_3\leftarrow F_3-5F_1$: filas $(0,1,0\,|\,3)$ y $(0,1,0\,|\,3)$.`,
        r`$F_3\leftarrow F_3-F_2$ deja una fila nula. $F_1\leftarrow F_1-2F_2$: $(1,0,-1\,|\,-7)$.`,
        r`$r(A)=r(A^*)=2<3$: **compatible indeterminado** con una incógnita libre ($z=t$).`,
        r`$y=3$, $x-z=-7\Rightarrow x=-7+t$.`,
      ],
      respuesta: r`$(x,y,z)=(-7,3,0)+t(1,0,1)$, $t\in\mathbb R$: los tres planos se cortan en una recta.`,
      lab: 'tres-planos',
    },
    {
      fuente: 'Recuperación del 2.º parcial (2016), tema 2, 1 b',
      enunciado: r`Determine $k$ para que $\begin{cases}k^3x+y=0\\x+2y+z=0\\-x+y+z=0\end{cases}$ sea compatible determinado.`,
      pasos: [
        r`Es homogéneo: siempre compatible. Será determinado (solo la trivial) si $|A|\neq0$.`,
        r`$|A|=k^3\begin{vmatrix}2&1\\1&1\end{vmatrix}-1\begin{vmatrix}1&1\\-1&1\end{vmatrix}+0=k^3-2$.`,
      ],
      respuesta: r`Es SCD para todo $k\neq\sqrt[3]2$; con $k=\sqrt[3]2$ es SCI.`,
    },
    {
      fuente: '2.º parcial, 22/11/2018, tema 2, ejercicio 3',
      enunciado: r`Determine $a$ y $b$ para que $\begin{cases}x-ay+z=1\\x+y=1\\x+z=b\end{cases}$ sea incompatible, compatible determinado o compatible indeterminado.`,
      pasos: [
        r`$|A|=\begin{vmatrix}1&-a&1\\1&1&0\\1&0&1\end{vmatrix}=1(1)+a(1)+1(0-1)=a$.`,
        r`Si $a\neq0$: **SCD** (cualquier $b$).`,
        r`Si $a=0$: la ecuación 1 es $x+z=1$ y la 3 es $x+z=b$. Si $b\neq1$ se contradicen: **incompatible** ($r(A)=2$, $r(A^*)=3$).`,
        r`Si $a=0$ y $b=1$: las ecuaciones 1 y 3 son iguales, $r(A)=r(A^*)=2<3$: **SCI**.`,
      ],
      respuesta: r`SCD si $a\neq0$; SI si $a=0$ y $b\neq1$; SCI si $a=0$ y $b=1$.`,
    },
    {
      fuente: 'Integral, 28/02/2023, tema 2, ejercicio 3',
      enunciado: r`Halle $m$ y $p$ para que $\begin{cases}3x+4y+z=m\\x+y+2z=1\\2x+y+pz=-1\end{cases}$ admita infinitas soluciones.`,
      pasos: [
        r`Para que no sea SCD, $|A|=3(p-2)-4(p-4)+1(1-2)=-p+9=0\Rightarrow p=9$.`,
        r`Con $p=9$ se busca la dependencia entre filas de $A$: $\alpha(1,1,2)+\beta(2,1,9)=(3,4,1)$ da $\alpha=5$, $\beta=-1$. Es decir, $F_1=5F_2-F_3$.`,
        r`Para que $r(A^*)$ también sea 2, la misma relación debe valer en los términos independientes: $m=5\cdot1-(-1)=6$.`,
      ],
      respuesta: r`$p=9$ y $m=6$. Con $p=9$ y $m\neq6$, el sistema es incompatible.`,
    },
    {
      fuente: 'Final, ejercicio de "sea y = …" (repetido en dos finales y en un parcial)',
      enunciado: r`Sea $y=\dfrac{\begin{vmatrix}1&2&-2\\3&-1&0\\0&-4&3\end{vmatrix}}{\begin{vmatrix}1&1&-2\\3&2&0\\0&2&3\end{vmatrix}}$ la incógnita de un sistema. i) Escriba el sistema. ii) Calcule $y$. iii) Calcule $x$ y $z$. iv) ¿Hay otras soluciones?`,
      pasos: [
        r`El denominador es $|A|$, con $A=\begin{pmatrix}1&1&-2\\3&2&0\\0&2&3\end{pmatrix}$. En el numerador cambió la **segunda** columna: esa es $B=(2,-1,-4)^t$.`,
        r`i) $\begin{cases}x+y-2z=2\\3x+2y=-1\\2y+3z=-4\end{cases}$`,
        r`ii) Numerador: $1(-3)-2(9)-2(-12)=3$. Denominador: $1(6)-1(9)-2(6)=-15$. $y=-\frac15$.`,
        r`iii) Por Cramer, $x=\frac{|A_1|}{|A|}=-\frac15$ y $z=\frac{|A_3|}{|A|}=-\frac65$.`,
        r`iv) No: $|A|\neq0$, el sistema es cramer**iano** y la solución es única.`,
      ],
      respuesta: r`$x=-\frac15$, $y=-\frac15$, $z=-\frac65$, única.`,
    },
    {
      fuente: 'TP 4, ej. 6 y final, tema 1',
      enunciado: r`¿Para qué valores de $k$ el sistema homogéneo $\begin{cases}(2-k)x-3y+6z=0\\4x+(1+k)y-2z=0\\2x-y+(2+k)z=0\end{cases}$ admite soluciones distintas de la trivial?`,
      pasos: [
        r`Homogéneo y cuadrado: tiene soluciones no triviales $\iff|A|=0$.`,
        r`Desarrollando por la primera fila y ordenando: $|A|=-k^3-k^2+6k=-k(k^2+k-6)=-k(k-2)(k+3)$.`,
        r`Control con $k=1$: $\begin{vmatrix}1&-3&6\\4&2&-2\\2&-1&3\end{vmatrix}=1(4)+3(16)+6(-8)=4$, y $-1(1-2)(1+3)=4$. Coincide.`,
      ],
      respuesta: r`$k\in\{0,\ 2,\ -3\}$.`,
    },
  ],
  preguntas: [
    { id: 'm04-q1', p: r`Un sistema tiene 3 ecuaciones y 4 incógnitas. ¿Qué es **imposible**?`, opciones: [r`Que sea incompatible`, r`Que sea compatible determinado`, r`Que sea compatible indeterminado`, r`Que sea homogéneo`], ok: 1, por: r`$r(A)\le3<4=n$: nunca se llega a $r=n$. Puede ser SCI o SI, pero nunca determinado.` },
    { id: 'm04-q2', p: r`$A$ es $3\times3$ singular. El sistema $AX=N$:`, opciones: [r`Es incompatible`, r`Tiene solo la solución trivial`, r`Tiene infinitas soluciones`, r`Puede ser cualquiera de las anteriores`], ok: 2, por: r`Homogéneo: siempre compatible. Singular: $r(A)<3$. Por Rouché es SCI.` },
    { id: 'm04-q3', p: r`$A=\begin{pmatrix}-1&-2\\3&6\end{pmatrix}$ y $B=\begin{pmatrix}-1\\2\end{pmatrix}$. El sistema $AX=B$:`, opciones: [r`Tiene infinitas soluciones`, r`Es incompatible`, r`Tiene solución única`, r`Se resuelve con Cramer`], ok: 1, por: r`$r(A)=1$ (la fila 2 es $-3$ veces la 1), pero $(3,6\,|\,2)$ no es $-3\cdot(-1,-2\,|\,-1)=(3,6\,|\,3)$: $r(A^*)=2$. El final lo daba como "infinitas soluciones" para que caigas.` },
    { id: 'm04-q4', p: r`Un sistema lineal tiene dos soluciones distintas $X_1$ y $X_2$. Entonces:`, opciones: [r`Tiene exactamente dos`, r`Tiene infinitas`, r`Es incompatible`, r`$X_1+X_2$ también es solución`], ok: 1, por: r`$X_1+t(X_2-X_1)$ es solución para todo $t$. Ojo con la última: $A(X_1+X_2)=2B$, que solo es $B$ si el sistema es homogéneo.` },
    { id: 'm04-q5', p: r`En un sistema con $n=3$ incógnitas, $r(A)=r(A^*)=1$. Geométricamente:`, opciones: [r`Tres planos que se cortan en una recta`, r`Tres planos coincidentes`, r`Tres planos paralelos distintos`, r`Un punto`], ok: 1, por: r`Rango 1: todas las ecuaciones son múltiplos de una sola, también los términos independientes. Es un único plano; la solución tiene 2 parámetros.` },
    { id: 'm04-q6', p: r`¿Cuál es la relación correcta entre $r(A)$ y $r(A^*)$ en cualquier sistema?`, opciones: [r`$r(A^*)\le r(A)$`, r`$r(A)\le r(A^*)\le r(A)+1$`, r`$r(A^*)=r(A)+1$ siempre`, r`Son independientes`], ok: 1, por: r`Agregar una columna puede subir el rango a lo sumo en 1, y nunca bajarlo.` },
    { id: 'm04-q7', p: r`Se puede usar la regla de Cramer cuando:`, opciones: [r`El sistema es compatible, de cualquier tamaño`, r`$r(A)=r(A^*)$, aunque sea indeterminado`, r`Es cuadrado y $|A|\neq0$`, r`El sistema es homogéneo y cuadrado`], ok: 2, por: r`Cramer exige las dos cosas: matriz cuadrada y determinante no nulo. Un SCI es compatible y Cramer no le sirve.` },
    { id: 'm04-q8', p: r`¿Para qué $k$ el sistema $\begin{cases}kx+2y+z=3\\x+y+z=5\\3x-2y+kz=-1\end{cases}$ **no** se puede resolver con matriz inversa?`, opciones: [r`Solo para $k=0$`, r`Para $k=1$ y para $k=-1$`, r`Para ningún $k$ real`, r`Solo para $k=2$`], ok: 2, por: r`$|A|=k^2+1$, que nunca se anula en los reales. Es el TP 4, ej. 4: tiene trampa porque uno espera encontrar valores prohibidos.` },
  ],
};

const r = String.raw;

// shortcut: unidad del programa sin material ni ejercicios de la cátedra en la carpeta compartida; escrita con
// bibliografía general. Si la cátedra publica su TP, reemplazar los ejercicios por los de la guía.
export default {
  aviso: 'Esta unidad está en el programa 2026, pero en el material recopilado no hay apuntes, práctico ni ejercicios de examen. Está escrita con la bibliografía general de la materia para que llegues al final con la idea clara.',
  intro: r`Una **transformación lineal** es una función entre espacios vectoriales que **respeta la suma y el producto por escalar**. Toda transformación lineal de $\mathbb R^n$ en $\mathbb R^m$ es, en el fondo, **multiplicar por una matriz**: por eso cierra la materia uniendo el álgebra (matrices) con la geometría (rotaciones, simetrías, proyecciones). La portada de esta guía es una transformación lineal: arrastrá $\hat\imath$ y $\hat\jmath$ y mirá qué le pasa a la cuadrícula.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Definición y propiedades',
      texto: r`$T:V\to W$ es una **transformación lineal** si para todos $\vec u,\vec v\in V$ y $\alpha\in\mathbb R$:

1. $T(\vec u+\vec v)=T(\vec u)+T(\vec v)$
2. $T(\alpha\vec u)=\alpha\,T(\vec u)$

(o las dos juntas: $T(\alpha\vec u+\beta\vec v)=\alpha T(\vec u)+\beta T(\vec v)$).

**Propiedades que salen de la definición**:

- $T(\vec0)=\vec0$. **Si $T(\vec0)\neq\vec0$, no es lineal**: es la forma más rápida de descartar. $T(x,y)=(x+1,y)$ es una traslación y no es lineal.
- $T(-\vec u)=-T(\vec u)$.
- Una transformación lineal queda **totalmente determinada por lo que hace con una base**: si se conocen $T(\vec v_1),\dots,T(\vec v_n)$, entonces $T(\alpha_1\vec v_1+\cdots+\alpha_n\vec v_n)=\alpha_1T(\vec v_1)+\cdots+\alpha_nT(\vec v_n)$.

**Cómo reconocerlas en $\mathbb R^n$**: cada componente de $T(x,y,z)$ tiene que ser una combinación lineal de $x$, $y$, $z$, **sin constantes, sin potencias, sin productos entre variables**. $T(x,y)=(2x-y,\ 3y)$ es lineal; $T(x,y)=(xy,\ x)$ y $T(x,y)=(x,\ y^2)$ no.`,
    },
    {
      id: 'matriz', titulo: 'Matriz asociada',
      texto: r`Si $T:\mathbb R^n\to\mathbb R^m$ es lineal, existe una única matriz $A$ de $m\times n$ con

$$T(\vec x)=A\,\vec x$$

y se arma así: **las columnas de $A$ son las imágenes de los vectores canónicos**,

$$A=\big(\,T(\hat e_1)\ \big|\ T(\hat e_2)\ \big|\ \cdots\ \big|\ T(\hat e_n)\,\big)$$

Ejemplo: $T(x,y,z)=(x+y,\ y-z)$. $T(1,0,0)=(1,0)$, $T(0,1,0)=(1,1)$, $T(0,0,1)=(0,-1)$, así que $A=\begin{pmatrix}1&1&0\\0&1&-1\end{pmatrix}$.

**Transformaciones del plano** (las del laboratorio):

| Transformación | Matriz |
|---|---|
| Rotación de ángulo $\theta$ | $\begin{pmatrix}\cos\theta&-\operatorname{sen}\theta\\\operatorname{sen}\theta&\cos\theta\end{pmatrix}$ |
| Simetría respecto del eje $x$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ |
| Proyección sobre el eje $x$ | $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ |
| Homotecia de razón $k$ | $\begin{pmatrix}k&0\\0&k\end{pmatrix}$ |
| Corte (cizalla) horizontal | $\begin{pmatrix}1&k\\0&1\end{pmatrix}$ |

**Composición**: aplicar $S$ y después $T$ es multiplicar las matrices **en orden inverso**: $T\circ S$ tiene matriz $A_TA_S$. Por eso el producto de matrices no conmuta: rotar y después proyectar no es lo mismo que proyectar y después rotar.

**El determinante**: $|\det A|$ es el factor por el que $T$ multiplica las áreas (o volúmenes). Si $\det A<0$, $T$ invierte la orientación (como un espejo). Si $\det A=0$, aplasta el plano en una recta o un punto.`,
    },
    {
      id: 'nucleo', titulo: 'Núcleo e imagen',
      texto: r`- **Núcleo** (o kernel): $N(T)=\{\vec v\in V: T(\vec v)=\vec0\}$. Es un **subespacio de $V$**. Se calcula resolviendo el sistema homogéneo $A\vec x=\vec0$.
- **Imagen**: $\operatorname{Im}(T)=\{T(\vec v): \vec v\in V\}$. Es un **subespacio de $W$**, generado por las columnas de $A$. Su dimensión es $r(A)$.

**Teorema de las dimensiones**:

$$\dim N(T)+\dim\operatorname{Im}(T)=\dim V$$

Es Rouché-Frobenius con otro nombre: $n$ incógnitas $=$ variables libres $+$ rango.

**Clasificación**:

- $T$ es **inyectiva** (monomorfismo) $\iff N(T)=\{\vec0\}$.
- $T$ es **sobreyectiva** (epimorfismo) $\iff\operatorname{Im}(T)=W$.
- $T$ es **biyectiva** (isomorfismo) si es las dos cosas. Si $V=W=\mathbb R^n$, esto pasa $\iff\det A\neq0$, y entonces $T^{-1}$ tiene matriz $A^{-1}$.

En el ejemplo $T(x,y,z)=(x+y,\ y-z)$: el núcleo es $\{t(-1,1,1)\}$ (dimensión 1) y la imagen es todo $\mathbb R^2$ (rango 2). $1+2=3$. ✓`,
    },
  ],
  ejercicios: [
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`Decida si son lineales: a) $T(x,y)=(2x-y,\ x+3y)$; b) $T(x,y)=(x+1,\ y)$; c) $T(x,y)=(x,\ y^2)$.`,
      pasos: [
        r`a) Es $A\vec x$ con $A=\begin{pmatrix}2&-1\\1&3\end{pmatrix}$: lineal.`,
        r`b) $T(0,0)=(1,0)\neq\vec0$: no es lineal.`,
        r`c) $T(0,0)=\vec0$, pero $T(2\cdot(0,1))=(0,4)$ y $2T(0,1)=(0,2)$: no respeta el producto por escalar.`,
      ],
      respuesta: r`Solo la a). La c) muestra que $T(\vec0)=\vec0$ es necesario pero no alcanza.`,
      lab: 'transformacion-lineal',
    },
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`$T:\mathbb R^2\to\mathbb R^2$ es lineal con $T(1,0)=(2,1)$ y $T(0,1)=(-1,3)$. Halle su matriz y $T(3,-2)$.`,
      pasos: [
        r`Columnas = imágenes de los canónicos: $A=\begin{pmatrix}2&-1\\1&3\end{pmatrix}$.`,
        r`$T(3,-2)=3T(1,0)-2T(0,1)=3(2,1)-2(-1,3)=(8,-3)$.`,
      ],
      respuesta: r`$A=\begin{pmatrix}2&-1\\1&3\end{pmatrix}$, $T(3,-2)=(8,-3)$.`,
    },
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`$T$ es lineal con $T(1,1)=(3,1)$ y $T(1,-1)=(1,-1)$. Halle la matriz asociada en la base canónica.`,
      pasos: [
        r`Se escriben los canónicos en la base dada: $(1,0)=\frac12(1,1)+\frac12(1,-1)$ y $(0,1)=\frac12(1,1)-\frac12(1,-1)$.`,
        r`$T(1,0)=\frac12(3,1)+\frac12(1,-1)=(2,0)$; $T(0,1)=\frac12(3,1)-\frac12(1,-1)=(1,1)$.`,
      ],
      respuesta: r`$A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$. Comprobación: $A(1,1)^t=(3,1)^t$.`,
    },
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`Halle núcleo e imagen de $T(x,y,z)=(x-y,\ y-z,\ x-z)$ y verifique el teorema de las dimensiones.`,
      pasos: [
        r`$A=\begin{pmatrix}1&-1&0\\0&1&-1\\1&0&-1\end{pmatrix}$. La fila 3 es la suma de las dos primeras: $r(A)=2$.`,
        r`Núcleo: $x=y$, $y=z$: $N(T)=\{t(1,1,1)\}$, dimensión 1.`,
        r`Imagen: generada por las columnas, dimensión 2. Como toda imagen cumple $w_3=w_1+w_2$, es el plano $x+y-z=0$.`,
      ],
      respuesta: r`$\dim N(T)+\dim\operatorname{Im}(T)=1+2=3=\dim\mathbb R^3$. No es inyectiva ni sobreyectiva.`,
      lab: 'transformacion-lineal',
    },
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`Encuentre la matriz que primero rota $90^\circ$ en sentido antihorario y después refleja respecto del eje $x$. ¿Es igual si se hace al revés?`,
      pasos: [
        r`$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $S=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$. "Primero $R$, después $S$" es $SR=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$.`,
        r`Al revés: $RS=\begin{pmatrix}0&1\\1&0\end{pmatrix}$.`,
      ],
      respuesta: r`$SR=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$ (simetría respecto de $y=-x$) y $RS$ es la simetría respecto de $y=x$. No conmutan.`,
    },
  ],
  preguntas: [
    { id: 'm10-q1', p: r`$T:\mathbb R^3\to\mathbb R^2$ es lineal. ¿Puede ser inyectiva?`, opciones: [r`Sí, si su matriz de $2\times3$ tiene rango 2`, r`No: su núcleo tiene dimensión $\geq1$`, r`Sí, toda transformación lineal es inyectiva`, r`Solo si la imagen es todo $\mathbb R^2$`], ok: 1, por: r`$\dim N(T)=3-\dim\operatorname{Im}(T)\ge3-2=1$. Siempre hay vectores no nulos que van a $\vec0$.` },
    { id: 'm10-q2', p: r`La matriz $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ representa:`, opciones: [r`Una rotación de $90^\circ$ antihoraria`, r`La simetría respecto de la recta $y=x$`, r`La identidad con los ejes cambiados de nombre`, r`Una proyección sobre la recta $y=x$`], ok: 1, por: r`Intercambia $x$ e $y$. Su determinante es $-1$: invierte la orientación, cosa que una rotación nunca hace.` },
    { id: 'm10-q3', p: r`Una transformación del plano tiene $\det A=0$. ¿Qué le hace al cuadrado unitario?`, opciones: [r`Lo rota`, r`Lo convierte en un paralelogramo de área 1`, r`Lo aplasta sobre una recta o un punto`, r`Lo refleja`], ok: 2, por: r`El área se multiplica por $|\det A|=0$. Las columnas son paralelas: la imagen de todo el plano es una recta (o el origen).` },
    { id: 'm10-q4', p: r`Si $T(\vec0)=\vec0$, entonces $T$:`, opciones: [r`Es lineal`, r`Puede no ser lineal`, r`No es lineal`, r`Es inyectiva`], ok: 1, por: r`Es necesario, no suficiente: $T(x,y)=(x,y^2)$ cumple $T(\vec0)=\vec0$ y no es lineal.` },
    { id: 'm10-q5', p: r`¿Cuál es la matriz de la proyección de $\mathbb R^3$ sobre el plano $xy$?`, opciones: [r`$\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}$`, r`$\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$`, r`$\begin{pmatrix}0&0&0\\0&0&0\\0&0&1\end{pmatrix}$`, r`$\begin{pmatrix}1&1&0\\0&0&0\\0&0&0\end{pmatrix}$`], ok: 0, por: r`$(x,y,z)\mapsto(x,y,0)$: las columnas son $T(\hat\imath)=\hat\imath$, $T(\hat\jmath)=\hat\jmath$ y $T(\hat k)=\vec0$. La tercera opción proyecta sobre el eje $z$.` },
    { id: 'm10-q6', p: r`$T$ rota $30^\circ$ y $S$ rota $60^\circ$. ¿Qué es $T\circ S$?`, opciones: [r`Una rotación de $1800^\circ$`, r`Una rotación de $90^\circ$`, r`Una homotecia`, r`Depende del orden`], ok: 1, por: r`Las rotaciones del plano alrededor del origen **sí** conmutan entre ellas: los ángulos se suman. Es uno de los pocos casos de matrices que conmutan.` },
  ],
};

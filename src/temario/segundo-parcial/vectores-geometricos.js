const r = String.raw;

export default {
  intro: r`Un vector es una flecha con **módulo, dirección y sentido**, y también una lista de números $(a_1,a_2,a_3)$. La materia vive de pasar de una lectura a la otra. Los tres productos (escalar, vectorial y mixto) tienen cada uno una **interpretación geométrica** que se pide definir y demostrar en el segundo parcial y en el final.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Vectores en R², R³ y Rⁿ',
      texto: r`Un **vector geométrico** $\overrightarrow{AB}$ es un segmento orientado: tiene **origen** $A$ y **extremo** $B$. Sus componentes son $\overrightarrow{AB}=B-A$. Dos vectores son **equipolentes** (iguales como vectores libres) si tienen el mismo módulo, dirección y sentido.

- **Módulo**: $|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}$ (la longitud).
- **Dirección**: la recta que lo contiene (vectores paralelos tienen la misma dirección).
- **Sentido**: hacia dónde apunta dentro de esa dirección.
- **Versor** (vector unitario): módulo 1. El versor en la dirección de $\vec a$ es $\hat a=\dfrac{\vec a}{|\vec a|}$. Los canónicos: $\hat\imath=(1,0,0)$, $\hat\jmath=(0,1,0)$, $\hat k=(0,0,1)$, y $\vec a=a_1\hat\imath+a_2\hat\jmath+a_3\hat k$.

**Vector de $\mathbb R^n$**: una $n$-upla ordenada $(a_1,\dots,a_n)$ de números reales. Las operaciones se definen componente a componente y cumplen las propiedades de espacio vectorial (unidad 4).

**Suma**: $\vec a+\vec b=(a_1+b_1,\dots,a_n+b_n)$; geométricamente, la regla del paralelogramo. Cumple conmutativa, asociativa, neutro $\vec0$ y opuesto. **Producto por escalar**: $k\vec a=(ka_1,\dots,ka_n)$: estira ($|k|>1$), achica ($|k|<1$) o invierte el sentido ($k<0$).

**Igualdad**: $\vec a=\vec b\iff a_i=b_i$ para todo $i$. Ejercicio clásico: $\vec u=(x-2,x,y^2)$ y $\vec v=(-x^2,y,3y-2)$ son iguales si $x-2=-x^2$, $x=y$, $y^2=3y-2$: la única solución común es $x=y=1$.`,
    },
    {
      id: 'escalar', titulo: 'Producto escalar',
      texto: r`$$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3=|\vec a|\,|\vec b|\cos\alpha$$

donde $\alpha\in[0^\circ,180^\circ]$ es el ángulo entre ellos. El resultado es un **número** (escalar).

**Propiedades**: conmutativa, distributiva respecto de la suma, $(k\vec a)\cdot\vec b=k(\vec a\cdot\vec b)$, $\vec a\cdot\vec a=|\vec a|^2\ge0$ (y $=0$ solo si $\vec a=\vec0$).

**Ángulo**: $\cos\alpha=\dfrac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}$. Si el producto es negativo, el ángulo es obtuso.

**Ortogonalidad**: $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$.

**Interpretación geométrica**: $\vec a\cdot\vec b=|\vec b|\cdot\left(|\vec a|\cos\alpha\right)$: es el **producto de la longitud de $\vec b$ por la proyección de $\vec a$ sobre $\vec b$** (los "completar espacios" de los parciales piden exactamente esta frase).

**Proyecciones** de $\vec u$ sobre $\vec v$:

$$\text{escalar: } \operatorname{proy}_{\vec v}\vec u=\frac{\vec u\cdot\vec v}{|\vec v|}\qquad\text{vectorial: } \overrightarrow{\operatorname{proy}}_{\vec v}\vec u=\frac{\vec u\cdot\vec v}{|\vec v|^2}\,\vec v$$

La escalar es un número (puede ser negativo); la vectorial es un vector paralelo a $\vec v$. Confundirlas es un verdadero o falso de final.

**Cosenos directores**: los ángulos $\alpha,\beta,\gamma$ que forma $\vec a$ con los ejes cumplen $\cos\alpha=\frac{a_1}{|\vec a|}$, $\cos\beta=\frac{a_2}{|\vec a|}$, $\cos\gamma=\frac{a_3}{|\vec a|}$ y la identidad $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$.`,
    },
    {
      id: 'vectorial', titulo: 'Producto vectorial',
      texto: r`Solo en $\mathbb R^3$:

$$\vec a\times\vec b=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$$

Es un **vector**:

- **dirección** perpendicular a $\vec a$ y a $\vec b$ (al plano que forman);
- **sentido** dado por la regla de la mano derecha (o del tirabuzón);
- **módulo** $|\vec a\times\vec b|=|\vec a|\,|\vec b|\operatorname{sen}\alpha$.

**Interpretación geométrica del módulo** (la pregunta más repetida de teoría): es el **área del paralelogramo** de lados $\vec a$ y $\vec b$. Demostración: el paralelogramo tiene base $|\vec a|$ y altura $h=|\vec b|\operatorname{sen}\alpha$, así que su área es $|\vec a|\,|\vec b|\operatorname{sen}\alpha=|\vec a\times\vec b|$. El área del **triángulo** es la mitad.

**Propiedades**:

1. **Anticonmutativa**: $\vec a\times\vec b=-\vec b\times\vec a$ (al permutar dos filas del determinante cambia el signo).
2. $\vec a\times\vec a=\vec0$ y, más general, $\vec a\parallel\vec b\iff\vec a\times\vec b=\vec0$. Si $\vec a=\mu\vec b$, el determinante tiene dos filas proporcionales.
3. Distributiva: $\vec a\times(\vec b+\vec c)=\vec a\times\vec b+\vec a\times\vec c$.
4. $(k\vec a)\times\vec b=k(\vec a\times\vec b)$.
5. **No es asociativa**: $(\hat\imath\times\hat\imath)\times\hat\jmath=\vec0$ pero $\hat\imath\times(\hat\imath\times\hat\jmath)=-\hat\jmath$.
6. $\hat\imath\times\hat\jmath=\hat k$, $\hat\jmath\times\hat k=\hat\imath$, $\hat k\times\hat\imath=\hat\jmath$.`,
    },
    {
      id: 'mixto', titulo: 'Producto mixto (triple producto escalar)',
      texto: r`$$[\vec a,\vec b,\vec c]=\vec a\cdot(\vec b\times\vec c)=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$$

Es un **número**. **Interpretación geométrica**: su **valor absoluto es el volumen del paralelepípedo** de aristas $\vec a$, $\vec b$, $\vec c$. Porque $|\vec b\times\vec c|$ es el área de la base y $|\vec a|\,|\cos\theta|$ (con $\theta$ el ángulo entre $\vec a$ y la normal $\vec b\times\vec c$) es la altura. El tetraedro de esas aristas tiene $\frac16$ de ese volumen.

**Propiedades**:

1. Permutación cíclica no lo cambia: $[\vec a,\vec b,\vec c]=[\vec b,\vec c,\vec a]=[\vec c,\vec a,\vec b]$.
2. Intercambiar dos vectores cambia el signo (propiedad de determinantes).
3. Si dos vectores son iguales o paralelos, vale 0.
4. **Coplanaridad**: $\vec a$, $\vec b$, $\vec c$ están en un mismo plano $\iff[\vec a,\vec b,\vec c]=0$ (el paralelepípedo es "chato").`,
    },
  ],
  ejercicios: [
    {
      fuente: 'Recuperación del 2.º parcial, 1/12/2022 (noche), práctica 2',
      enunciado: r`Determine $a$ para que $\vec u=(1,-4,-1)$, $\vec v=(0,a^2,1)$ y $\vec w=(1,a-2,0)$ estén en un mismo plano.`,
      pasos: [
        r`Coplanares $\iff[\vec u,\vec v,\vec w]=0$.`,
        r`$\begin{vmatrix}1&-4&-1\\0&a^2&1\\1&a-2&0\end{vmatrix}=1(0-(a-2))+4(0-1)-1(0-a^2)=a^2-a-2$.`,
        r`$a^2-a-2=(a-2)(a+1)=0$.`,
      ],
      respuesta: r`$a=2$ o $a=-1$.`,
      lab: 'producto-vectorial',
    },
    {
      fuente: '2.º parcial, 17/11/2022 (noche), práctica 2',
      enunciado: r`Dados $\vec u=m\hat\imath-2\hat\jmath+3\hat k$ y $\vec v=-\hat\imath+m\hat\jmath+\hat k$: i) halle $m$ para que sean ortogonales; ii) calcule el área del paralelogramo que determinan.`,
      pasos: [
        r`i) $\vec u\cdot\vec v=-m-2m+3=3-3m=0\Rightarrow m=1$.`,
        r`ii) Con $m=1$: $\vec u\times\vec v=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\1&-2&3\\-1&1&1\end{vmatrix}=(-2-3,\ -3-1,\ 1-2)=(-5,-4,-1)$.`,
        r`Área $=|\vec u\times\vec v|=\sqrt{25+16+1}=\sqrt{42}$. Control: como son ortogonales, también es $|\vec u|\,|\vec v|=\sqrt{14}\sqrt3=\sqrt{42}$.`,
      ],
      respuesta: r`$m=1$; área $\sqrt{42}\approx6{,}48$. Si después piden la proyección de $\vec u$ sobre $\vec v$ (recuperatorio de 2023): es el vector nulo, porque son ortogonales.`,
      lab: 'producto-vectorial',
    },
    {
      fuente: '2.º parcial, 17/11/2022, tema 1, práctica 2',
      enunciado: r`Determine $k$ para que $\vec u=(1,0,2k)$, $\vec v=(-3,0,-k)$ y $\vec w=(2k,1,-1)$ cumplan $(3\vec u-\vec v)\cdot\vec w-\vec w\cdot(\vec u\times\vec v)=5$.`,
      pasos: [
        r`$3\vec u-\vec v=(6,0,7k)$ y $(3\vec u-\vec v)\cdot\vec w=12k+0-7k=5k$.`,
        r`$\vec u\times\vec v=(0\cdot(-k)-2k\cdot0,\ 2k(-3)-1(-k),\ 0-0)=(0,-5k,0)$, y $\vec w\cdot(\vec u\times\vec v)=-5k$.`,
        r`$5k-(-5k)=10k=5\Rightarrow k=\frac12$.`,
      ],
      respuesta: r`$k=\frac12$.`,
    },
    {
      fuente: 'Recuperación del 2.º parcial (2016), tema 2, 2 a',
      enunciado: r`Dados $\vec u=(-1,2,-2)$ y $\vec v=(-4,0,-2)$, encuentre: i) un vector $\vec w$ perpendicular a ambos; ii) $|\vec w|$; iii) $\vec u\cdot\vec v$; iv) el ángulo entre $\vec u$ y $\vec v$; v) el versor de $\vec u$.`,
      pasos: [
        r`i) $\vec w=\vec u\times\vec v=(2(-2)-(-2)0,\ (-2)(-4)-(-1)(-2),\ (-1)0-2(-4))=(-4,6,8)$.`,
        r`ii) $|\vec w|=\sqrt{16+36+64}=\sqrt{116}=2\sqrt{29}$. iii) $\vec u\cdot\vec v=4+0+4=8$.`,
        r`iv) $|\vec u|=3$, $|\vec v|=\sqrt{20}$: $\cos\alpha=\frac{8}{3\sqrt{20}}\approx0{,}596\Rightarrow\alpha\approx53{,}4^\circ$.`,
        r`v) $\hat u=\frac13(-1,2,-2)$.`,
      ],
      respuesta: r`$\vec w=(-4,6,8)$, $|\vec w|=2\sqrt{29}$, $\vec u\cdot\vec v=8$, $\alpha\approx53{,}4^\circ$, $\hat u=\left(-\frac13,\frac23,-\frac23\right)$.`,
      lab: 'vectores-en-el-plano',
    },
    {
      fuente: 'Recuperación integral, 28/02/2023 (noche), tema 1, ejercicio 3',
      enunciado: r`Dados $\vec A=2\hat\imath-\hat\jmath+2\hat k$ y $\vec B=3\hat\imath+4\hat\jmath-\hat k$, encuentre $\vec C$ tal que $\vec A\times\vec C=\vec B$ y $\vec A\cdot\vec C=1$.`,
      pasos: [
        r`Primero, ¿es posible? $\vec A\times\vec C$ es perpendicular a $\vec A$, así que hace falta $\vec A\cdot\vec B=0$: $6-4-2=0$. Sí.`,
        r`Con $\vec C=(x,y,z)$: $\vec A\times\vec C=(-z-2y,\ 2x-2z,\ 2y+x)=(3,4,-1)$. Las tres ecuaciones son dependientes: dan $x-z=2$ y $x+2y=-1$.`,
        r`Con $x=t$: $z=t-2$, $y=-\frac{1+t}2$. La condición $\vec A\cdot\vec C=2t+\frac{1+t}2+2t-4=1$ da $t=1$.`,
      ],
      respuesta: r`$\vec C=(1,-1,-1)$. Comprobación: $\vec A\cdot\vec C=2+1-2=1$.`,
    },
    {
      fuente: 'Ejercicio tipo del 2.º parcial',
      enunciado: r`El área del paralelogramo de lados $\vec v$ y $\vec u$ es $3\sqrt3$. Si $\vec v=(3,2,1)$ y $\vec u$ es paralelo a $\vec w=(2,1,1)$, halle $|\vec u|$.`,
      pasos: [
        r`$\vec u=t\vec w=(2t,t,t)$. $\vec u\times\vec v=t\,(\vec w\times\vec v)=t\,(1\cdot1-1\cdot2,\ 1\cdot3-2\cdot1,\ 2\cdot2-1\cdot3)=t(-1,1,1)$.`,
        r`$|\vec u\times\vec v|=|t|\sqrt3=3\sqrt3\Rightarrow|t|=3$.`,
      ],
      respuesta: r`$|\vec u|=3|\vec w|=3\sqrt6$.`,
    },
  ],
  preguntas: [
    { id: 'm05-q1', p: r`¿Cuál de estas expresiones **no tiene sentido**?`, opciones: [r`$(\vec a\cdot\vec b)\,\vec c$`, r`$\vec a\cdot(\vec b\times\vec c)$`, r`$(\vec a\cdot\vec b)\times\vec c$`, r`$|\vec a\times\vec b|\,\vec c$`], ok: 2, por: r`$\vec a\cdot\vec b$ es un número y no se puede hacer "número $\times$ vector" con el producto vectorial. Las otras son número por vector, producto mixto y número por vector.` },
    { id: 'm05-q2', p: r`La proyección **vectorial** de $\hat\imath$ sobre $\hat\jmath$ es:`, opciones: [r`$\hat k$`, r`$\vec0$`, r`$1$`, r`$\hat\imath$`], ok: 1, por: r`$\hat\imath\cdot\hat\jmath=0$, así que la proyección es $0\cdot\hat\jmath=\vec0$. El final la daba como "$\hat k$", confundiendo con el producto vectorial.` },
    { id: 'm05-q3', p: r`$|\vec a\times\vec b|=\vec a\cdot\vec b$ (ambos no nulos). ¿Qué ángulo forman?`, opciones: [r`$0^\circ$`, r`$45^\circ$`, r`$90^\circ$`, r`$60^\circ$`], ok: 1, por: r`$|\vec a||\vec b|\operatorname{sen}\alpha=|\vec a||\vec b|\cos\alpha\Rightarrow\operatorname{tg}\alpha=1$.` },
    { id: 'm05-q4', p: r`Si $\vec a\times\vec b=\vec0$ con $\vec a,\vec b\neq\vec0$, entonces:`, opciones: [r`$\vec a\perp\vec b$, porque el seno vale 1`, r`$\vec a=\mu\vec b$ para algún $\mu$`, r`$\vec a=\vec b$ necesariamente`, r`$\vec a\cdot\vec b=0$ y además $|\vec a|=|\vec b|$`], ok: 1, por: r`El seno del ángulo es 0: son paralelos (mismo o contrario sentido), no necesariamente iguales.` },
    { id: 'm05-q5', p: r`Los ángulos directores de un vector son $\alpha=60^\circ$ y $\beta=60^\circ$. ¿Cuánto vale $\gamma$?`, opciones: [r`$60^\circ$`, r`$45^\circ$ o $135^\circ$`, r`$90^\circ$`, r`No puede existir`], ok: 1, por: r`$\cos^2\gamma=1-\frac14-\frac14=\frac12$, así que $\cos\gamma=\pm\frac{\sqrt2}2$. Hay dos vectores posibles.` },
    { id: 'm05-q6', p: r`$[\vec a,\vec b,\vec c]=6$. ¿Cuánto vale $[\vec b,\vec a,2\vec c]$?`, opciones: [r`$12$`, r`$-12$`, r`$-6$`, r`$6$`], ok: 1, por: r`Intercambiar $\vec a$ y $\vec b$ cambia el signo, y el 2 sale como factor de una fila: $-2\cdot6$.` },
    { id: 'm05-q7', p: r`El módulo del producto vectorial de dos vectores **ortogonales** de módulos 3 y 4 es:`, opciones: [r`$0$`, r`$12$`, r`$7$`, r`$5$`], ok: 1, por: r`$\operatorname{sen}90^\circ=1$: $3\cdot4=12$. El $5$ sería el módulo de la suma (Pitágoras).` },
    { id: 'm05-q8', p: r`¿Qué mide $\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$?`, opciones: [r`El volumen del tetraedro $ABC$`, r`El área del triángulo $ABC$`, r`La distancia de $A$ a $BC$`, r`El área del paralelogramo`], ok: 1, por: r`El módulo es el área del paralelogramo; el triángulo es la mitad.` },
  ],
};

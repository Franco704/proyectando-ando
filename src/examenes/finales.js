// Finales de Álgebra y Geometría Analítica (UTN-FRT), transcriptos de las fotos de la carpeta "Finales" y resueltos.
// tema = módulo donde se estudia; tipo = teoria | practica | opcion (las de verdadero o falso son opción con dos botones).
// Los finales sin fecha en la foto se nombran como en la carpeta de la cátedra (Final 5, Final A, Examen 1…).
const r = String.raw;
const VF = ['Verdadero', 'Falso'];
const vf = (n, tema, enunciado, verdadero, resolucion) => ({ n, tema, tipo: 'opcion', enunciado, opciones: VF, ok: verdadero ? 0 : 1, resolucion });

// Definiciones que se repiten en muchos finales: se escriben una vez.
const D = {
  hiperbola: r`**Hipérbola**: lugar geométrico de los puntos del plano cuya diferencia de distancias (en valor absoluto) a dos puntos fijos $F_1$ y $F_2$, los **focos**, es constante e igual a $2a$, con $2a<d(F_1,F_2)$:

$$|d(P,F_1)-d(P,F_2)|=2a$$

Con focos $(\pm c,0)$ en el eje $x$ y centro en el origen, la definición lleva a $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$, con $c^2=a^2+b^2$.

Elementos: vértices $(\pm a,0)$, focos $(\pm c,0)$, eje real $2a$, eje imaginario $2b$, excentricidad $e=\frac ca>1$, asíntotas $y=\pm\frac bax$ (las diagonales del rectángulo de lados $2a$ y $2b$).`,
  elipse: r`**Elipse**: lugar geométrico de los puntos del plano cuya suma de distancias a dos puntos fijos (los **focos**) es constante e igual a $2a$, con $2a>d(F_1,F_2)$:

$$d(P,F_1)+d(P,F_2)=2a$$

Con focos $(\pm c,0)$ y centro en el origen: $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$, con $b^2=a^2-c^2$ (o sea, $a^2=b^2+c^2$).

Elementos: centro, vértices $(\pm a,0)$ (eje mayor $2a$), covértices $(0,\pm b)$ (eje menor $2b$), focos $(\pm c,0)$ (distancia focal $2c$), excentricidad $e=\frac ca$ con $0<e<1$.`,
  parabola: r`**Parábola**: lugar geométrico de los puntos del plano que equidistan de un punto fijo $F$ (**foco**) y de una recta fija $d$ (**directriz**) que no lo contiene: $d(P,F)=d(P,d)$.

Con vértice en el origen y foco $F=\left(\frac p2,0\right)$ sobre el eje $x$, la directriz es $x=-\frac p2$ y

$$\sqrt{\left(x-\tfrac p2\right)^2+y^2}=\left|x+\tfrac p2\right|\ \Longrightarrow\ y^2=2px$$

($p$ es la distancia entre el foco y la directriz). Elementos: vértice, foco, directriz, eje focal $y=0$, lado recto $2p$, excentricidad $e=1$. Si $p>0$ abre a la derecha.`,
  vectorial: r`**Producto vectorial**: para $\vec a,\vec b\in\mathbb R^3$, $\vec a\times\vec b=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$. Es un vector **perpendicular** a $\vec a$ y a $\vec b$, con sentido dado por la regla de la mano derecha y módulo $|\vec a\times\vec b|=|\vec a|\,|\vec b|\operatorname{sen}\alpha$.

**Interpretación geométrica del módulo**: es el **área del paralelogramo** de lados $\vec a$ y $\vec b$, porque la base es $|\vec a|$ y la altura es $h=|\vec b|\operatorname{sen}\alpha$. La mitad es el área del triángulo.`,
  propVectorial: r`Propiedades: anticonmutativo ($\vec a\times\vec b=-\vec b\times\vec a$); $\vec a\times\vec b=\vec0\iff\vec a\parallel\vec b$ (en particular $\vec a\times\vec a=\vec0$); distributivo respecto de la suma; $(k\vec a)\times\vec b=k(\vec a\times\vec b)$; no es asociativo.`,
  plano: r`Sea $P=(x,y,z)$ un punto cualquiera del plano. El vector $\overrightarrow{P_0P}=P-P_0$ está contenido en el plano, así que es perpendicular a la normal:

$$\vec N\cdot(P-P_0)=0\quad\text{(ecuación vectorial)}$$

Desarrollando el producto escalar: $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$, o sea $Ax+By+Cz+D=0$ con $D=-(Ax_0+By_0+Cz_0)$ (ecuación general o cartesiana).`,
  matrices: r`**Producto**: si $A\in M_{m\times p}$ y $B\in M_{p\times n}$, $AB=C\in M_{m\times n}$ con $c_{ij}=\sum_{k=1}^pa_{ik}b_{kj}$ (fila $i$ de $A$ por columna $j$ de $B$). Solo existe si las columnas de $A$ son tantas como las filas de $B$.

**Suma**: si $A,B\in M_{m\times n}$ (mismo orden), $A+B=(a_{ij}+b_{ij})$.

**Rango**: el máximo número de vectores canónicos columna distintos que se pueden obtener con operaciones elementales sobre las filas de $A$; equivale al máximo número de filas (o columnas) linealmente independientes.`,
  rouche: r`**Teorema de Rouché-Frobenius**: el sistema $A_{m\times n}X=B$ es compatible si y solo si $r(A)=r(A^*)$, donde $A^*=(A\,|\,B)$ es la ampliada.

Consecuencias: si $r(A)\neq r(A^*)$ es **incompatible**; si $r(A)=r(A^*)=n$ (número de incógnitas) es **compatible determinado**; si $r(A)=r(A^*)<n$ es **compatible indeterminado**, con $n-r$ incógnitas libres.`,
  inversa: r`**Matriz inversa**: $A\in M_{n\times n}$ es inversible si existe $A^{-1}$ del mismo orden con $AA^{-1}=A^{-1}A=I$. Existe si y solo si $|A|\neq0$, y entonces es única.

Propiedades: $(A^{-1})^{-1}=A$; $(AB)^{-1}=B^{-1}A^{-1}$; $(A^t)^{-1}=(A^{-1})^t$; $(kA)^{-1}=\frac1kA^{-1}$; $|A^{-1}|=\frac1{|A|}$.`,
  subespacio: r`$W\subseteq V$ es subespacio de $(V,+,\mathbb R,\cdot)$ si y solo si: $W\neq\emptyset$ (contiene a $\vec0$); es **cerrado para la suma** ($\vec u,\vec v\in W\Rightarrow\vec u+\vec v\in W$); y es **cerrado para el producto por escalar** ($\vec u\in W,\ \alpha\in\mathbb R\Rightarrow\alpha\vec u\in W$).`,
  recta: r`$P=(x,y,z)$ está en la recta si $\overrightarrow{P_0P}$ es paralelo a $\vec A$: $P-P_0=\lambda\vec A$. Entonces:

- vectorial: $(x,y,z)=(x_0,y_0,z_0)+\lambda(a,b,c)$, $\lambda\in\mathbb R$;
- paramétricas: $x=x_0+\lambda a,\ y=y_0+\lambda b,\ z=z_0+\lambda c$;
- simétricas (o cartesianas, o "segmentarias" en algunos enunciados): despejando $\lambda$ e igualando, $\dfrac{x-x_0}a=\dfrac{y-y_0}b=\dfrac{z-z_0}c$ (si $a,b,c\neq0$).`,
  mixto: r`**Producto mixto**: $[\vec a,\vec b,\vec c]=\vec a\cdot(\vec b\times\vec c)=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$. Es un número. **Interpretación**: su valor absoluto es el **volumen del paralelepípedo** de aristas $\vec a,\vec b,\vec c$ (área de la base $|\vec b\times\vec c|$ por la altura, que es la proyección de $\vec a$ sobre la normal $\vec b\times\vec c$).

Propiedades: no cambia por permutación cíclica; cambia de signo al intercambiar dos vectores; vale $0$ si y solo si los vectores son coplanares.`,
};

const VF_RANGO = vf('', 'm03', r`Sea $A$ una matriz inversible de orden $m$, entonces se verifica que el rango $r(AA^{-1})=m$.`, true, r`$AA^{-1}=I_m$ y la identidad de orden $m$ tiene $m$ filas independientes: $r(I_m)=m$.`);

export const FINALES = [
  {
    id: 'f-2026-12-03', fecha: '3 de diciembre de 2026', detalle: 'Tema 1. Teoría (6 puntos) y práctica (4 puntos), una hora.',
    nota: 'El formato actual: teoría con definiciones, una demostración corta y verdadero o falso justificado; práctica de opción múltiple con explicación.',
    items: [
      { n: '1a I', tema: 'm08', tipo: 'teoria', enunciado: r`Defina **elipse**. Indique sus elementos si el centro es el origen de coordenadas y el eje focal es paralelo al eje $x$.`, resolucion: D.elipse },
      { n: '1a II', tema: 'm05', tipo: 'teoria', enunciado: r`Defina **producto mixto** de vectores y mencione dos propiedades.`, resolucion: D.mixto },
      { n: '1b', tema: 'm01', tipo: 'teoria', enunciado: r`Demuestre: si $A$ es una matriz de orden $m\times n$, entonces $(A\cdot A^t)^t=A\cdot A^t$.`, resolucion: r`Por la propiedad de la transpuesta de un producto, $(BC)^t=C^tB^t$, y porque $(A^t)^t=A$:

$$(A\cdot A^t)^t=(A^t)^t\cdot A^t=A\cdot A^t$$

El producto existe ($A_{m\times n}A^t_{n\times m}$) y es cuadrado de orden $m$. Lo que se demostró es que $AA^t$ es **simétrica**.` },
      { n: '1c', tema: 'm06', tipo: 'teoria', enunciado: r`Demuestre que el conjunto $W=\{(x,y,0)\in\mathbb R^3: x+y=0\}$ es un subespacio vectorial de $\mathbb R^3$.`, resolucion: r`$W=\{(x,-x,0)\}$.

1. $\vec0=(0,0,0)\in W$ porque $0+0=0$.
2. Suma: si $(x_1,y_1,0),(x_2,y_2,0)\in W$, su suma es $(x_1+x_2,\ y_1+y_2,\ 0)$, con tercera componente nula y $(x_1+x_2)+(y_1+y_2)=0+0=0$. Está en $W$.
3. Escalar: $\alpha(x,y,0)=(\alpha x,\alpha y,0)$ y $\alpha x+\alpha y=\alpha(x+y)=0$. Está en $W$.

Es subespacio: la recta por el origen con dirección $(1,-1,0)$.` },
      vf('2a I', 'm03', r`Si $A=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\\a_{31}&a_{32}\end{pmatrix}$, el rango de $A$ es 3.`, false, r`$r(A)\le\min(3,2)=2$: con dos columnas no puede haber más de dos columnas independientes.`),
      vf('2a II', 'm03', r`Para la misma $A$ ($3\times2$): la matriz $A$ no admite inversa.`, true, r`Solo las matrices **cuadradas** pueden tener inversa. $A$ es $3\times2$.`),
      vf('2a III', 'm04', r`Si $A$ ($3\times2$) es la matriz del sistema $AX=B$, entonces el sistema admite solución única.`, false, r`Puede ser incompatible (3 ecuaciones con 2 incógnitas: alcanza con que $r(A^*)=3$) o, si $r(A)=1$, indeterminado. Es único solo si $r(A)=r(A^*)=2$.`),
      vf('2b', 'm02', r`Si $A=\begin{pmatrix}-2&3\\3&-4\end{pmatrix}$, entonces $|A^{-1}|=-|A|$.`, false, r`$|A|=8-9=-1$, así que $|A^{-1}|=\frac1{|A|}=-1$. Pero $-|A|=1$. No coinciden.`),
      { n: '3a', tema: 'm05', tipo: 'opcion', enunciado: r`Dados $\vec u=(1,0,2)$ y $\vec v=(2x+1,\ x,\ 2x)$, son perpendiculares si:`, opciones: [r`$x=\frac14$`, r`$x=-\frac12$`, r`$x=\frac15$`, r`Otro: $x=-\frac16$`], ok: 3, resolucion: r`$\vec u\cdot\vec v=2x+1+0+4x=6x+1=0\Rightarrow x=-\frac16$. Ninguna de las tres primeras: hay que marcar "Otro".` },
      { n: '3b', tema: 'm04', tipo: 'opcion', enunciado: r`Si $A=\begin{pmatrix}1&0&5\\0&3&0\\2&0&7\end{pmatrix}$ y $AX=(10\ \ 9\ \ 8)^t$, entonces:`, opciones: [r`$X=\begin{pmatrix}2\\3\\-3\end{pmatrix}$`, r`$X=(2\ \ 3\ \ {-3})$`, r`$X=(2\ \ 3\ \ 3)$`, r`Otro: $X=(-10\ \ 3\ \ 4)^t$`], ok: 3, resolucion: r`$\begin{cases}x+5z=10\\3y=9\\2x+7z=8\end{cases}$. $y=3$; de la primera $x=10-5z$ y en la tercera $20-10z+7z=8\Rightarrow z=4$, $x=-10$. Comprobación de la primera opción: $2+5(-3)=-13\neq10$. Las opciones fila ni siquiera tienen el orden correcto ($X$ es $3\times1$).` },
    ],
  },
  {
    id: 'f-2017-03-17', fecha: '17 de marzo de 2017', detalle: 'Es el que la carpeta llama Final 1 (también Final 4 y Final 7: mismo texto).',
    items: [
      { n: '1', tema: 'm08', tipo: 'teoria', enunciado: r`Defina **hipérbola**. Escriba la ecuación correspondiente a la definición considerando que los focos están en el eje $x$ y su centro en el origen. Grafique indicando todos los elementos y la posición de las asíntotas. ¿Qué relación cumplen los parámetros?`, resolucion: D.hiperbola + r`

La relación es $c^2=a^2+b^2$ (en la elipse era $a^2=b^2+c^2$).` },
      { n: '1a', tema: 'm05', tipo: 'teoria', enunciado: r`Defina producto vectorial entre vectores y realice la interpretación geométrica de su módulo.`, resolucion: D.vectorial },
      { n: '1b', tema: 'm07', tipo: 'teoria', enunciado: r`Deduzca la ecuación del plano determinado por $\vec N=(A,B,C)$ y un punto $P_0=(x_0,y_0,z_0)$ contenido en el plano, con $\vec N$ vector normal al plano.`, resolucion: D.plano },
      { n: '2', tema: 'm01', tipo: 'teoria', enunciado: r`Defina: i) producto de matrices; ii) suma de matrices; iii) rango de una matriz.`, resolucion: D.matrices },
      { n: '2a', tema: 'm04', tipo: 'teoria', enunciado: r`Enuncie el teorema de Rouché-Frobenius y sus consecuencias.`, resolucion: D.rouche },
      { n: '2b', tema: 'm03', tipo: 'teoria', enunciado: r`Defina matriz inversa y enuncie tres propiedades referidas a este concepto.`, resolucion: D.inversa },
      { n: '3', tema: 'm06', tipo: 'teoria', enunciado: r`Enuncie la condición necesaria y suficiente para que un subconjunto $W$ de un espacio vectorial $V$ sea subespacio vectorial del mismo.`, resolucion: D.subespacio },
      { ...VF_RANGO, n: '4a' },
      vf('4b', 'm02', r`Sea $B\in M^{3\times3}$. Si $|B|=-2$, entonces $|4B^t|=8$.`, false, r`$|B^t|=|B|=-2$ y, como el 4 multiplica las tres filas, $|4B^t|=4^3(-2)=-128$.`),
      vf('4c', 'm04', r`Sea $AX=B$ un sistema de 3 ecuaciones lineales y 4 incógnitas. Si $r(A)<3$ y el vector $X_0$ es una solución del sistema, entonces $X_0$ es la única solución.`, false, r`Si $X_0$ es solución, el sistema es compatible: $r(A)=r(A^*)$. Como $r(A)<3<4=n$, es **indeterminado**: tiene infinitas soluciones (al menos $4-2=2$ parámetros libres).`),
      vf('4d', 'm03', r`Si $A\in M^{2\times1}$ y $B\in M^{1\times2}$, entonces la matriz producto $AB$ es inversible.`, false, r`$AB$ es $2\times2$, pero $r(AB)\le\min(r(A),r(B))\le1<2$. Sus filas son proporcionales y $|AB|=0$ siempre.`),
    ],
  },
  {
    id: 'f-2017-03-06', fecha: '6 de marzo de 2017', detalle: 'Es el que la carpeta llama Final 2.',
    items: [
      { n: '1', tema: 'm08', tipo: 'teoria', enunciado: r`Defina **elipse** y escriba la ecuación correspondiente a la definición. a) Grafique indicando todos los elementos. ¿Cuál es la relación entre sus parámetros? b) Escriba la ecuación de una elipse con centro en $(h,k)$ y semieje mayor paralelo al eje $y$.`, resolucion: D.elipse + r`

**b)** $\dfrac{(x-h)^2}{b^2}+\dfrac{(y-k)^2}{a^2}=1$, con $a>b$: el denominador mayor va debajo de la variable del eje mayor.` },
      { n: '2', tema: 'm02', tipo: 'teoria', enunciado: r`Defina determinante de orden $n$ de una matriz $A$. a) Escriba en forma general una matriz de orden 3 y el cofactor correspondiente al elemento $a_{13}$. b) Enuncie dos propiedades que anulen el valor de un determinante.`, resolucion: r`El determinante de $A\in M_{n\times n}$ es el número $|A|=\sum_{j=1}^na_{ij}C_{ij}$ (desarrollo por cualquier fila $i$), donde $C_{ij}=(-1)^{i+j}M_{ij}$ es el cofactor y $M_{ij}$ el menor que resulta de borrar la fila $i$ y la columna $j$. Para $n=1$, $|a_{11}|=a_{11}$.

**a)** $A=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{pmatrix}$, $C_{13}=(-1)^{1+3}\begin{vmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{vmatrix}=a_{21}a_{32}-a_{22}a_{31}$.

**b)** Si una fila (o columna) es nula, $|A|=0$. Si dos filas son iguales o proporcionales (o una es combinación lineal de las otras), $|A|=0$.` },
      { n: '3', tema: 'm04', tipo: 'teoria', enunciado: r`Enuncie la regla de Cramer. a) ¿Bajo qué condiciones un sistema cuadrado tiene solución única?`, resolucion: r`Si $AX=B$ es un sistema de $n$ ecuaciones con $n$ incógnitas y $|A|\neq0$, tiene solución única dada por $x_j=\dfrac{|A_j|}{|A|}$, donde $A_j$ es $A$ con la columna $j$ reemplazada por $B$.

**a)** Cuando $|A|\neq0$ (equivalentemente $r(A)=n$, o $A$ inversible). Entonces además $X=A^{-1}B$.` },
      { n: '4', tema: 'm07', tipo: 'teoria', enunciado: r`Dados un vector $\vec A=(a,b,c)$ y un punto $P_0(x_0,y_0,z_0)$, defina la ecuación de una recta en $\mathbb R^3$ determinada por $\vec A$ y $P_0$.`, resolucion: D.recta },
      vf('5a', 'm08', r`La ecuación $x^2+y^2+Dx+Ey+F=0$ representa una circunferencia desplazada del origen, con centro en $\left(-\frac D2,-\frac E2\right)$, si $D^2+E^2-4F>0$.`, true, r`Completando cuadrados: $\left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2=\frac{D^2+E^2-4F}4$. Con el segundo miembro positivo es una circunferencia de centro $\left(-\frac D2,-\frac E2\right)$ y radio $\frac12\sqrt{D^2+E^2-4F}$. (Si $D=E=0$ el centro es el origen, no desplazado: es el único matiz.)`),
      vf('5b', 'm03', r`Si $A_{3\times2}$ y $B_{2\times5}$ y $C=AB$, entonces $r(C)\le2$.`, true, r`$r(AB)\le\min(r(A),r(B))$ y $r(A)\le2$. Aunque $C$ es $3\times5$, su rango no pasa de 2.`),
      vf('5c', 'm08', r`La ecuación canónica de la parábola con vértice $(h,k)$ y eje de simetría paralelo al eje $x$ es $(x-h)^2=2p(y-k)$.`, false, r`Con eje paralelo al eje $x$ la variable al cuadrado es $y$: $(y-k)^2=2p(x-h)$. La que se dio tiene eje paralelo al eje $y$.`),
      vf('5d', 'm04', r`Si $AX=N$ ($N$: matriz nula), entonces el sistema tiene única solución.`, false, r`Un homogéneo siempre tiene la trivial, pero es la única solo si $r(A)=n$. Si $r(A)<n$ (por ejemplo, $A$ cuadrada singular) hay infinitas.`),
      vf('5e', 'm07', r`Dos planos $\pi_1$ y $\pi_2$ son paralelos si $\vec N_{\pi_1}\times\vec N_{\pi_2}=\vec0$.`, true, r`Producto vectorial nulo $\iff$ normales paralelas $\iff$ planos paralelos (o coincidentes, si además las ecuaciones son proporcionales).`),
      vf('5f', 'm01', r`Si $AB=N$, entonces $A=N$ o $B=N$.`, false, r`$\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=N$ y ninguna es nula: el producto de matrices tiene divisores de cero.`),
    ],
  },
  {
    id: 'f-2017-06-13', fecha: '13 de junio de 2017', detalle: 'Es el que la carpeta llama Final 3. La práctica viene en la misma foto.',
    items: [
      { n: '1', tema: 'm08', tipo: 'teoria', enunciado: r`Defina **parábola**. Escriba la ecuación correspondiente a la definición considerando que el foco está en el eje $x$ y su vértice en el origen. Grafique indicando todos los elementos y la posición de la directriz.`, resolucion: D.parabola },
      { n: '1a', tema: 'm05', tipo: 'teoria', enunciado: r`Defina producto vectorial entre vectores e indique la interpretación geométrica de su módulo.`, resolucion: D.vectorial },
      { n: '1b', tema: 'm07', tipo: 'teoria', enunciado: r`Deduzca la ecuación del plano determinado por $\vec N=(A,B,C)$ y un punto $P_0=(x_0,y_0,z_0)$, con $\vec N$ vector normal al plano.`, resolucion: D.plano },
      { n: '3', tema: 'm06', tipo: 'teoria', enunciado: r`Defina subespacio vectorial y enuncie la condición necesaria y suficiente para la existencia del mismo.`, resolucion: r`Un **subespacio** de $(V,+,\mathbb R,\cdot)$ es un subconjunto $W\subseteq V$ que, con las mismas operaciones de $V$, es a su vez un espacio vectorial.

` + D.subespacio },
      vf('4a', 'm04', r`Dado el sistema $AX=B$ con $A=\begin{pmatrix}-1&-2\\3&6\end{pmatrix}$, $B=\begin{pmatrix}-1\\2\end{pmatrix}$ y $X=\begin{pmatrix}x\\y\end{pmatrix}$, el sistema admite infinitas soluciones.`, false, r`$r(A)=1$ porque $F_2=-3F_1$. En la ampliada, $-3\cdot(-1)=3\neq2$: $r(A^*)=2$. Es **incompatible** (dos rectas paralelas distintas).`),
      vf('4b', 'm08', r`La gráfica de $x^2+y^2-2x+a=0$ es una circunferencia si $a<1$.`, true, r`$(x-1)^2+y^2=1-a$: es una circunferencia de centro $(1,0)$ si $1-a>0$, o sea $a<1$. Con $a=1$ es un punto y con $a>1$ no hay lugar geométrico.`),
      vf('4c', 'm04', r`Dado el sistema $AX=N$ con $A$ matriz singular, entonces admite infinitas soluciones además de la trivial.`, true, r`Homogéneo: siempre compatible. Singular: $r(A)<n$. Por Rouché es compatible indeterminado.`),
      { n: 'P1', tema: 'm08', tipo: 'practica', lab: 'ecuacion-general', enunciado: r`a) Identifique la cónica $9x^2-16y^2-18x-64y-199=0$. b) Halle centro, focos, vértices, excentricidad. c) Grafique.`, resolucion: r`$9(x^2-2x+1)-16(y^2+4y+4)=199+9-64=144\Rightarrow\dfrac{(x-1)^2}{16}-\dfrac{(y+2)^2}{9}=1$.

**Hipérbola** con eje focal paralelo al eje $x$: $C(1,-2)$, $a=4$, $b=3$, $c=5$. Vértices $(-3,-2)$ y $(5,-2)$; focos $(-4,-2)$ y $(6,-2)$; $e=\frac54$; asíntotas $y+2=\pm\frac34(x-1)$.` },
      { n: 'P2', tema: 'm08', tipo: 'practica', lab: 'lugar-geometrico', enunciado: r`Determine las ordenadas de los puntos de intersección de la elipse $\dfrac{(x-3)^2}{25}+\dfrac{(y+2)^2}{9}=1$ con la recta que pasa por $(0,0)$ y por el foco de abscisa negativa de la elipse. Grafique.`, resolucion: r`$a=5$, $b=3$, $c=4$; focos $(3\pm4,-2)$. El de abscisa negativa es $(-1,-2)$. La recta por el origen y $(-1,-2)$ es $y=2x$.

Reemplazando: $9(x-3)^2+25(2x+2)^2=225\Rightarrow109x^2+146x-44=0\Rightarrow x=\dfrac{-73\pm45\sqrt5}{109}$.

Ordenadas ($y=2x$): $y=\dfrac{-146\pm90\sqrt5}{109}$, es decir $y\approx0{,}507$ e $y\approx-3{,}186$.` },
      { n: 'P3', tema: 'm01', tipo: 'practica', lab: 'producto-de-matrices', enunciado: r`Dadas $A=\begin{pmatrix}2&1&-2\\3&2&5\end{pmatrix}$, $B=\begin{pmatrix}2&-1\\3&4\\1&-2\end{pmatrix}$ y $C=\begin{pmatrix}2&1&3\\-1&2&4\\3&1&0\end{pmatrix}$, calcule $(B^t+A)\cdot C$.`, resolucion: r`(En la foto la transpuesta se lee como "$B^1$": no puede ser una inversa porque $B$ no es cuadrada.)

$B^t=\begin{pmatrix}2&3&1\\-1&4&-2\end{pmatrix}$, $B^t+A=\begin{pmatrix}4&4&-1\\2&6&3\end{pmatrix}$ ($2\times3$), y por $C$ ($3\times3$):

$$(B^t+A)C=\begin{pmatrix}1&11&28\\7&17&30\end{pmatrix}$$` },
      { n: 'P4', tema: 'm03', tipo: 'practica', lab: 'gauss-jordan', enunciado: r`Halle la matriz $X$ tal que $A^t\cdot X+B^t=C$, siendo $A=\begin{pmatrix}-1&3\\2&0\end{pmatrix}$, $B=\begin{pmatrix}-4&-3\\0&-4\end{pmatrix}$ y $C=\begin{pmatrix}-2&3\\2&-3\end{pmatrix}$.`, resolucion: r`(Como en P3, el superíndice de la foto es una transpuesta.)

$A^tX=C-B^t\Rightarrow X=(A^t)^{-1}(C-B^t)$.

$A^t=\begin{pmatrix}-1&2\\3&0\end{pmatrix}$, $|A^t|=-6$, $(A^t)^{-1}=-\frac16\begin{pmatrix}0&-2\\-3&-1\end{pmatrix}=\begin{pmatrix}0&\frac13\\\frac12&\frac16\end{pmatrix}$.

$C-B^t=\begin{pmatrix}-2&3\\2&-3\end{pmatrix}-\begin{pmatrix}-4&0\\-3&-4\end{pmatrix}=\begin{pmatrix}2&3\\5&1\end{pmatrix}$.

$$X=\begin{pmatrix}\frac53&\frac13\\\frac{11}6&\frac53\end{pmatrix}$$` },
    ],
  },
  {
    id: 'f-practica-sin-fecha', fecha: 'Práctica de final (sin fecha)', detalle: 'Hoja de práctica que acompaña al final del 6 de marzo de 2017 en la carpeta de la cátedra.',
    items: [
      { n: '1', tema: 'm08', tipo: 'practica', lab: 'lugar-geometrico', enunciado: r`Halle la ecuación general de la parábola con foco $F(3,2)$ y directriz $x+3=0$. Grafique.`, resolucion: r`La distancia del foco a la directriz es $p=3-(-3)=6$. El vértice es el punto medio: $V(0,2)$. Abre a la derecha:

$$(y-2)^2=12x\ \Longrightarrow\ y^2-4y-12x+4=0$$

Comprobación con la definición: $\sqrt{(x-3)^2+(y-2)^2}=|x+3|\Rightarrow(y-2)^2=12x$.` },
      { n: '2', tema: 'm08', tipo: 'practica', enunciado: r`Escriba la ecuación de la circunferencia concéntrica con $x^2+6x+y^2+5=0$ y tangente al eje $OY$. Grafique.`, resolucion: r`$(x+3)^2+y^2=4$: centro $(-3,0)$. Tangente al eje $y$: el radio es la distancia del centro a ese eje, $r=3$.

$$(x+3)^2+y^2=9\iff x^2+y^2+6x=0$$` },
      { n: '3', tema: 'm08', tipo: 'practica', enunciado: r`Halle la ecuación de la elipse con centro $C(-3,2)$, tangente a los dos ejes coordenados, sabiendo que sus ejes de simetría son paralelos a los ejes $x$ e $y$. Grafique.`, resolucion: r`Tangente al eje $y$: el semieje horizontal es $|{-3}|=3$. Tangente al eje $x$: el semieje vertical es $2$. El mayor es el horizontal:

$$\frac{(x+3)^2}{9}+\frac{(y-2)^2}{4}=1$$

$c=\sqrt5$, focos $(-3\pm\sqrt5,2)$.` },
      { n: '4a', tema: 'm01', tipo: 'practica', enunciado: r`Determine la matriz $X$ si $A-\frac12X=I$, con $A=(a_{ij})_2$ y $a_{ij}=3i-j$.`, resolucion: r`$A=\begin{pmatrix}2&1\\5&4\end{pmatrix}$. $\frac12X=A-I\Rightarrow X=2(A-I)=2\begin{pmatrix}1&1\\5&3\end{pmatrix}=\begin{pmatrix}2&2\\10&6\end{pmatrix}$.` },
      { n: '4b', tema: 'm03', tipo: 'practica', enunciado: r`Dadas $A=\begin{pmatrix}-4&1\\-5&-4\end{pmatrix}$ y $C=\begin{pmatrix}-3&-5\\1&-3\end{pmatrix}$, resuelva $C^t-AX=X$ sabiendo que $X$ es una matriz escalar.`, resolucion: r`$C^t=AX+X=(A+I)X\Rightarrow X=(A+I)^{-1}C^t$.

$A+I=\begin{pmatrix}-3&1\\-5&-3\end{pmatrix}$ y $C^t=\begin{pmatrix}-3&1\\-5&-3\end{pmatrix}$: **son iguales**. Entonces $X=(A+I)^{-1}(A+I)=I$, que efectivamente es escalar ($kI$ con $k=1$).

Si no se ve el atajo: con $X=kI$, $C^t=(A+I)k$ obliga a $k=1$.` },
    ],
  },
  {
    id: 'f-final-5', fecha: 'Final 5', detalle: 'Sin fecha en la foto. Aparece repetido en el archivo "22" de la carpeta.',
    items: [
      { n: '1', tema: 'm08', tipo: 'teoria', enunciado: r`Defina parábola y escriba la ecuación de una parábola con vértice en $(h,k)$, eje de simetría horizontal y que se abre hacia la izquierda (no haga la deducción).`, resolucion: r`Lugar geométrico de los puntos del plano que equidistan de un punto fijo (foco) y de una recta fija (directriz) que no lo contiene.

$$(y-k)^2=-2p(x-h),\quad p>0$$

Foco $\left(h-\frac p2,k\right)$, directriz $x=h+\frac p2$, eje $y=k$.` },
      { n: '2', tema: 'm03', tipo: 'teoria', enunciado: r`Defina matriz inversa. Enuncie y demuestre el teorema de unicidad.`, resolucion: r`$A\in M_{n\times n}$ es inversible si existe $B\in M_{n\times n}$ con $AB=BA=I$; se escribe $B=A^{-1}$.

**Teorema**: si $A$ es inversible, su inversa es única.

**Demostración**: si $B$ y $C$ son inversas de $A$, entonces $B=BI=B(AC)=(BA)C=IC=C$.` },
      { n: '3', tema: 'm05', tipo: 'teoria', enunciado: r`Defina el producto vectorial y enuncie tres de sus propiedades.`, resolucion: D.vectorial + '\n\n' + D.propVectorial },
      { n: '4', tema: 'm06', tipo: 'teoria', enunciado: r`Sea $V$ un conjunto no vacío y dos operaciones "$+$" y "$\cdot$". Escriba al menos 4 axiomas que se deben cumplir para que $(V,+,k,\cdot)$ sea un espacio vectorial.`, resolucion: r`Para todos $\vec u,\vec v,\vec w\in V$ y $\alpha,\beta\in\mathbb R$:

1. Cierre de la suma: $\vec u+\vec v\in V$.
2. Conmutativa: $\vec u+\vec v=\vec v+\vec u$.
3. Asociativa: $(\vec u+\vec v)+\vec w=\vec u+(\vec v+\vec w)$.
4. Neutro: existe $\vec0$ con $\vec u+\vec0=\vec u$.
5. Opuesto: existe $-\vec u$ con $\vec u+(-\vec u)=\vec0$.
6. Cierre del producto: $\alpha\vec u\in V$.
7. $\alpha(\vec u+\vec v)=\alpha\vec u+\alpha\vec v$. 8. $(\alpha+\beta)\vec u=\alpha\vec u+\beta\vec u$. 9. $\alpha(\beta\vec u)=(\alpha\beta)\vec u$. 10. $1\vec u=\vec u$.` },
      { n: '5', tema: 'm05', tipo: 'practica', enunciado: r`Sean $\vec A=(1,0,2)$ y $\vec B=(2x+1,\ x,\ 2x)$. Determine $x$ para que sean perpendiculares.`, resolucion: r`$\vec A\cdot\vec B=2x+1+4x=6x+1=0\Rightarrow x=-\frac16$. Es el mismo ejercicio que se tomó, como opción múltiple, en el final del 3/12/2026.` },
      { n: '6', tema: 'm04', tipo: 'practica', enunciado: r`Sea $\begin{cases}-x+y=1\\2x-2y+z=1\\-3x+4y-2z=2\end{cases}$. Resuelva el sistema sabiendo que la matriz de coeficientes es no singular con $A^{-1}=\begin{pmatrix}1&2&1\\1&2&1\\2&1&0\end{pmatrix}$.`, resolucion: r`**Cuidado: la inversa del enunciado tiene un error de tipeo.** Con dos filas iguales sería singular, y una inversa nunca lo es. Calculándola, $A^{-1}=\begin{pmatrix}0&2&1\\1&2&1\\2&1&0\end{pmatrix}$ (solo cambia el primer elemento). Se verifica que $AA^{-1}=I$.

$X=A^{-1}B=\begin{pmatrix}0&2&1\\1&2&1\\2&1&0\end{pmatrix}\begin{pmatrix}1\\1\\2\end{pmatrix}=\begin{pmatrix}4\\5\\3\end{pmatrix}$.

Comprobación: $-4+5=1$; $8-10+3=1$; $-12+20-6=2$. (Con la matriz del enunciado saldría $(5,5,3)$, que no verifica la primera ecuación.)` },
    ],
  },
  {
    id: 'f-final-6', fecha: 'Final 6', detalle: 'Sin fecha en la foto.',
    items: [
      { n: '1', tema: 'm08', tipo: 'teoria', enunciado: r`Defina hipérbola. Escriba la ecuación de una hipérbola con centro $(0,0)$ y eje real paralelo al eje $y$. Grafique indicando todos los elementos y la posición de las asíntotas.`, resolucion: D.hiperbola + r`

Con el eje real sobre el eje $y$: $\dfrac{y^2}{a^2}-\dfrac{x^2}{b^2}=1$, vértices $(0,\pm a)$, focos $(0,\pm c)$ y asíntotas $y=\pm\frac abx$.` },
      { n: '2', tema: 'm03', tipo: 'teoria', enunciado: r`Defina: a) operaciones elementales sobre las filas de una matriz; b) rango de una matriz.`, resolucion: r`**a)** Son tres: permutar dos filas ($F_i\leftrightarrow F_j$); multiplicar una fila por un escalar no nulo ($F_i\leftarrow kF_i$, $k\neq0$); sumar a una fila otra multiplicada por un escalar ($F_i\leftarrow F_i+kF_j$). Producen matrices equivalentes, con el mismo rango.

**b)** El rango es el máximo número de vectores canónicos columna distintos que se obtienen con operaciones elementales de filas; equivale al máximo número de filas linealmente independientes.` },
      { n: '3', tema: 'm05', tipo: 'teoria', enunciado: r`Defina producto mixto de vectores y realice la interpretación geométrica del mismo.`, resolucion: D.mixto },
      { n: '4', tema: 'm07', tipo: 'teoria', enunciado: r`Encuentre la ecuación del plano determinado por $\vec N=(A,B,C)$ y un punto $P_0=(x_0,y_0,z_0)$ contenido en el plano, con $\vec N$ vector normal.`, resolucion: D.plano },
      vf('5a', 'm08', r`La ecuación $x^2+y^2+Dx+Ey+F=0$ representa una circunferencia desplazada del origen, con centro en $\left(-\frac D2,-\frac E2\right)$ y radio $r=\frac12\sqrt{D^2+E^2-4F}$.`, false, r`Solo si $D^2+E^2-4F>0$. Por ejemplo, $x^2+y^2+1=0$ tiene esa forma y no representa ningún punto. Con la condición agregada, sería verdadero.`),
      vf('5b', 'm08', r`La elipse $\dfrac{(x-h)^2}{b^2}+\dfrac{(y-k)^2}{a^2}=1$ tiene centro en $(h,k)$ y eje mayor paralelo al eje $x$.`, false, r`$a^2$ (el mayor) está debajo de $(y-k)^2$: el eje mayor es paralelo al eje $y$. El centro sí es $(h,k)$.`),
      { ...VF_RANGO, n: '5c', enunciado: r`Sea $A$ una matriz inversible de orden $n$; entonces el rango de $AA^{-1}$ es $n$.` },
      vf('5d', 'm02', r`Sea $A$ cuadrada de orden $n$; entonces $|A|=\sum_{j=1}^na_{ij}C_{ij}$ es el desarrollo mediante cofactores correspondientes a los elementos de la $i$-ésima fila.`, true, r`Es el desarrollo de Laplace: $i$ queda fijo (la fila) y $j$ recorre las columnas.`),
      vf('5e', 'm07', r`La recta $\vec P=\vec P_0+\lambda\vec A$ es paralela al plano $\vec N\cdot\vec P-D=0$ si y solo si $\vec N\cdot\vec A=0$.`, true, r`La recta es paralela al plano cuando su dirección es perpendicular a la normal. (Con $\vec N\cdot\vec A=0$ la recta también puede estar contenida, que es un caso particular de paralelismo.)`),
      vf('5f', 'm04', r`Si $X_0$ es una solución del sistema $AX=B$, con $A\in M^{m\times n}$ y $m<n$, entonces $r(A)=r(A^*)\le m$.`, true, r`Si tiene solución es compatible: $r(A)=r(A^*)$ (Rouché). Y el rango no puede superar la cantidad de filas, $m$.`),
    ],
  },
  {
    id: 'f-final-8', fecha: 'Final 8', detalle: 'Sin fecha en la foto.',
    items: [
      { n: '1', tema: 'm06', tipo: 'practica', lab: 'combinacion-lineal', enunciado: r`Sea $W=\{(x,y,z)\in\mathbb R^3: x=2y-z\}$ subespacio de $(\mathbb R^3,+,\mathbb R,\cdot)$. Determine una base para $W$ y su dimensión.`, resolucion: r`$W=\{(2y-z,\ y,\ z)\}=\{y(2,1,0)+z(-1,0,1)\}$. Los dos vectores generan $W$ y no son proporcionales: base $\{(2,1,0),(-1,0,1)\}$, $\dim W=2$ (un plano por el origen).` },
      { n: '2', tema: 'm03', tipo: 'practica', enunciado: r`Resuelva matricialmente la ecuación $X=AX+B$, sabiendo que $|I-A|\neq0$.`, resolucion: r`$X-AX=B\Rightarrow(I-A)X=B$. Como $|I-A|\neq0$, existe la inversa y $X=(I-A)^{-1}B$ (inversa por **izquierda**, porque $X$ quedó a la derecha).` },
      { n: '3', tema: 'm01', tipo: 'teoria', enunciado: r`Defina matriz transpuesta y enuncie tres propiedades de la transposición de matrices.`, resolucion: r`La transpuesta de $A=(a_{ij})_{m\times n}$ es $A^t=(a_{ji})_{n\times m}$: se cambian filas por columnas.

Propiedades: $(A^t)^t=A$; $(A+B)^t=A^t+B^t$; $(kA)^t=kA^t$; $(AB)^t=B^tA^t$; $|A^t|=|A|$.` },
      { n: '4', tema: 'm08', tipo: 'practica', enunciado: r`¿Para qué valores de $a$ la ecuación $x^2+y^2-ay+4=0$ tiene por representación gráfica una circunferencia? Explique.`, resolucion: r`$x^2+\left(y-\frac a2\right)^2=\frac{a^2}4-4$. Es una circunferencia si el segundo miembro es positivo: $a^2>16\iff|a|>4$. Con $|a|=4$ es un punto y con $|a|<4$ no representa nada.` },
      vf('5a', 'm03', r`Sea $A$ una matriz inversible de orden $n$; entonces $r(AA^{-1})\le n$.`, true, r`$r(AA^{-1})=r(I_n)=n$, y $n\le n$. Es verdadero aunque la información precisa es la igualdad.`),
      vf('5b', 'm05', r`La proyección vectorial de $\hat\imath$ sobre $\hat\jmath$ es el versor $\hat k$.`, false, r`$\hat\imath\cdot\hat\jmath=0$: la proyección es el **vector nulo**. El $\hat k$ es $\hat\imath\times\hat\jmath$, otro producto.`),
      vf('5c', 'm07', r`La recta $\vec P=\vec P_0+\lambda\vec A$ es paralela al plano $\vec N\cdot\vec P-D=0$ si y solo si $\vec N\cdot\vec A=0$.`, true, r`Dirección perpendicular a la normal: la recta es paralela al plano (o está contenida).`),
      vf('5d', 'm09', r`El paraboloide elíptico $x^2+4z^2-12y=0$, al intersecarse con el plano $y=3$, determina una elipse cuyo eje mayor es el eje $z$.`, false, r`$x^2+4z^2=36\Rightarrow\frac{x^2}{36}+\frac{z^2}{9}=1$: el eje mayor ($a=6$) es paralelo al eje $x$. Enunciado correcto: "…una elipse cuyo eje mayor es paralelo al eje $x$".`),
    ],
  },
  {
    id: 'f-final-a', fecha: 'Final A', detalle: 'Sin fecha en la foto.',
    items: [
      { n: '1', tema: 'm03', tipo: 'teoria', enunciado: r`Defina rango de una matriz y enuncie dos propiedades del mismo.`, resolucion: r`El rango es el máximo número de filas (o columnas) linealmente independientes de la matriz; con la definición de la cátedra, el máximo número de vectores canónicos columna distintos que se obtienen con operaciones elementales de filas.

Propiedades: $r(A)\le\min(m,n)$; $r(A)=r(A^t)$; matrices equivalentes tienen el mismo rango; una matriz cuadrada de orden $n$ es inversible si y solo si $r(A)=n$.` },
      { n: '2', tema: 'm07', tipo: 'teoria', enunciado: r`Dado un vector $\vec A=(a,b,c)$ y un punto $P_0(x_0,y_0,z_0)$, defina la ecuación de una recta en $\mathbb R^3$. a) Deduzca las ecuaciones vectoriales, paramétricas y segmentarias de la recta.`, resolucion: D.recta },
      { n: '3', tema: 'm08', tipo: 'practica', lab: 'ecuacion-general', enunciado: r`Defina parábola. a) Encuentre la ecuación de la parábola cuyo eje focal es el eje positivo de las $y$, la distancia del foco a la directriz es 4 y el vértice coincide con el centro de la elipse $x^2+4y^2-8y=0$. Determine todos los elementos de las curvas y grafique.`, resolucion: r`Elipse: $x^2+4(y^2-2y+1)=4\Rightarrow\dfrac{x^2}{4}+(y-1)^2=1$. Centro $(0,1)$, $a=2$ (eje mayor horizontal), $b=1$, $c=\sqrt3$, focos $(\pm\sqrt3,1)$, $e=\frac{\sqrt3}2$.

Parábola: vértice $(0,1)$, eje sobre el eje $y$ abriendo hacia $y$ positivo, $p=4$:

$$x^2=8(y-1)$$

Foco $(0,3)$, directriz $y=-1$, lado recto $8$.` },
      { n: '4', tema: 'm04', tipo: 'practica', enunciado: r`Enuncie cuándo un sistema es crameriano y describa el método de resolución. a) Sea $y=\dfrac{\begin{vmatrix}1&2&-2\\3&-1&0\\0&-4&3\end{vmatrix}}{\begin{vmatrix}1&1&-2\\3&2&0\\0&2&3\end{vmatrix}}$ la incógnita de un sistema. i) Exprese el sistema; ii) determine $y$; iii) exprese $x$ y $z$; iv) ¿existen otras soluciones?`, resolucion: r`Es crameriano si es cuadrado y $|A|\neq0$; entonces $x_j=\frac{|A_j|}{|A|}$.

i) La columna que cambió es la segunda: $\begin{cases}x+y-2z=2\\3x+2y=-1\\2y+3z=-4\end{cases}$

ii) $y=\frac{3}{-15}=-\frac15$. iii) $x=-\frac15$, $z=-\frac65$. iv) No: $|A|=-15\neq0$.` },
      { n: '5', tema: 'm06', tipo: 'practica', enunciado: r`Sea $V=\left\{A\in M_{2\times2}: A=\begin{pmatrix}1&a\\b&1\end{pmatrix}\right\}$, con $a,b\in\mathbb R$. Verifique si $(V,+,\mathbb R,\cdot)$ tiene estructura de espacio vectorial.`, resolucion: r`**No.** La matriz nula no tiene unos en la diagonal: $N\notin V$. Además no es cerrado para la suma: $\begin{pmatrix}1&a\\b&1\end{pmatrix}+\begin{pmatrix}1&c\\d&1\end{pmatrix}$ tiene diagonal $(2,2)$.` },
      { n: '6', tema: 'm01', tipo: 'teoria', enunciado: r`Defina producto de matrices. Escriba el elemento genérico del producto. Enuncie 3 propiedades del producto de matrices.`, resolucion: r`Si $A\in M_{m\times p}$ y $B\in M_{p\times n}$, $AB=C\in M_{m\times n}$ con elemento genérico $c_{ij}=\sum_{k=1}^pa_{ik}b_{kj}$.

Propiedades: asociativa $(AB)C=A(BC)$; distributivas $A(B+C)=AB+AC$; neutro $AI=IA=A$; $k(AB)=(kA)B$. **No** es conmutativo.` },
      vf('7a', 'm08', r`La elipse $\dfrac{(x-h)^2}{b^2}+\dfrac{(y-k)^2}{a^2}=1$ tiene centro en $(h,k)$ y eje mayor paralelo al eje $x$.`, false, r`El denominador mayor $a^2$ está bajo $(y-k)^2$: eje mayor paralelo al eje $y$.`),
      vf('7b', 'm03', r`Sea $A$ inversible de orden $n$; entonces $r(AA^{-1})<n$.`, false, r`$AA^{-1}=I_n$ tiene rango exactamente $n$.`),
      vf('7c', 'm02', r`Sea $A$ cuadrada de orden $n$; $|A|=\sum_{j=1}^na_{ij}C_{ij}$ es el desarrollo del determinante por cofactores de la $i$-ésima fila.`, true, r`Desarrollo de Laplace por la fila $i$.`),
      vf('7d', 'm05', r`La proyección vectorial de $\hat\imath$ sobre $\hat\jmath$ es el versor $\hat k$.`, false, r`$\hat\imath\perp\hat\jmath$: la proyección es el vector nulo.`),
      vf('7e', 'm09', r`La ecuación canónica de una cuádrica de la forma $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=1$ corresponde a un paraboloide elíptico.`, false, r`Tres variables al cuadrado, un signo menos, igualada a 1: **hiperboloide de una hoja** de eje $z$. En un paraboloide una variable aparece sin cuadrado.`),
    ],
  },
  {
    id: 'f-final-b', fecha: 'Final B', detalle: 'Sin fecha en la foto.',
    items: [
      { n: '1', tema: 'm03', tipo: 'teoria', enunciado: r`Defina matriz inversa y enuncie dos propiedades de la misma.`, resolucion: D.inversa },
      { n: '2b', tema: 'm07', tipo: 'practica', lab: 'recta-y-plano', enunciado: r`Halle la ecuación de la recta que pasa por $(-1,2,3)$ y es paralela a $\begin{cases}2x-y+z=0\\x+y+2x+1=0\end{cases}$.`, resolucion: r`La segunda ecuación tiene una errata (la $x$ aparece dos veces); lo esperable es $x+y+2z+1=0$.

Director: $(2,-1,1)\times(1,1,2)=((-1)2-1\cdot1,\ 1\cdot1-2\cdot2,\ 2\cdot1-(-1)1)=(-3,-3,3)\sim(1,1,-1)$.

$$(x,y,z)=(-1,2,3)+\lambda(1,1,-1)$$

(Si se toma literalmente $3x+y+1=0$, el director sería $(2,-1,1)\times(3,1,0)=(-1,3,5)$.)` },
      { n: '3', tema: 'm08', tipo: 'teoria', enunciado: r`Defina hipérbola. Escriba la ecuación correspondiente a la definición. Grafique indicando todos sus elementos.`, resolucion: D.hiperbola },
      { n: '4', tema: 'm04', tipo: 'teoria', enunciado: r`Enuncie el teorema de Rouché-Frobenius y sus consecuencias.`, resolucion: D.rouche },
      { n: '5', tema: 'm04', tipo: 'practica', enunciado: r`Sea $y=\dfrac{\begin{vmatrix}1&2&-2\\3&-2&0\\0&-4&2\end{vmatrix}}{\begin{vmatrix}1&1&-2\\3&2&0\\0&2&2\end{vmatrix}}$ la incógnita de un sistema. i) Exprese el sistema; ii) determine $y$; iii) exprese $x$ y $z$; iv) ¿existen otras soluciones?`, resolucion: r`i) $\begin{cases}x+y-2z=2\\3x+2y=-2\\2y+2z=-4\end{cases}$ (la segunda columna del numerador es $B$).

ii) Numerador: $1(-4)-2(6)-2(-12)=8$. Denominador: $1(4)-1(6)-2(6)=-14$. $y=-\frac47$.

iii) $x=-\frac27$, $z=-\frac{10}7$. iv) No: $|A|\neq0$, la solución es única.` },
      { n: '6', tema: 'm06', tipo: 'practica', enunciado: r`Sea $V=\left\{A\in M_{2\times2}: A=\begin{pmatrix}1&a\\b&1\end{pmatrix}\right\}$. Verifique si $(V,+,\mathbb R,\cdot)$ es espacio vectorial.`, resolucion: r`No: $N\notin V$ y la suma de dos elementos tiene diagonal $(2,2)$.` },
      { n: '7', tema: 'm05', tipo: 'teoria', enunciado: r`Defina producto mixto de vectores y realice la interpretación geométrica del mismo.`, resolucion: D.mixto },
      vf('8b', 'm07', r`Dado $P_0(x_0,y_0,z_0)$ y un plano $\pi:\ \vec N\cdot\vec P-D=0$, la distancia del punto al plano es $d=\dfrac{\vec N\cdot\vec P_0-D}{|\vec P_0|}$.`, false, r`Se divide por el módulo de la **normal** y se toma valor absoluto: $d=\dfrac{|\vec N\cdot\vec P_0-D|}{|\vec N|}$.`),
      vf('8d', 'm05', r`Si $\vec u$ y $\vec v$ son no nulos, $P_{v,u}=\dfrac{\vec u\cdot\vec v}{|\vec v|}$ representa la proyección vectorial de $\vec u$ sobre $\vec v$.`, false, r`Ese número es la proyección **escalar**. La vectorial es $\dfrac{\vec u\cdot\vec v}{|\vec v|^2}\vec v$.`),
      vf('8e', 'm08', r`La circunferencia tangente al eje $OX$ cuyo centro coincide con el vértice de la parábola $y=2x^2+8x+11$ es $(x+2)^2+(y+3)^2=9$.`, false, r`$y=2(x+2)^2+3$: el vértice es $(-2,3)$ y el radio (distancia al eje $x$) es 3. La correcta es $(x+2)^2+(y-3)^2=9$: el enunciado tiene mal el signo de $k$.`),
    ],
  },
  {
    id: 'f-examen-1', fecha: 'Examen 1', detalle: 'Sin fecha en la foto.',
    items: [
      { n: '1a', tema: 'm02', tipo: 'teoria', enunciado: r`Defina matriz escalar de orden $n$ y cómo calcular el determinante de dicha matriz.`, resolucion: r`Es una matriz diagonal con todos los elementos de la diagonal iguales: $kI_n$. Como es triangular, su determinante es el producto de la diagonal: $|kI_n|=k^n$.` },
      vf('2a', 'm03', r`Si $A\sim I_n$, entonces $r(A)\le n$.`, true, r`Matrices equivalentes tienen el mismo rango: $r(A)=r(I_n)=n$, que cumple $\le n$.`),
      vf('2b', 'm04', r`Si $AX=B$, con 3 ecuaciones y 3 incógnitas, tiene la solución $X_0$, entonces es un sistema compatible determinado.`, false, r`Que tenga una solución lo hace compatible, pero puede ser indeterminado si $|A|=0$ (por ejemplo, dos ecuaciones iguales).`),
      vf('2c', 'm02', r`$\begin{vmatrix}ka&kb\\kc&kd\end{vmatrix}=k(ad-bc)$.`, false, r`$k$ sale de **cada** fila: $k^2(ad-bc)$.`),
      { n: '3', tema: 'm03', tipo: 'practica', enunciado: r`Resuelva la ecuación matricial $AX=C^t+X$.`, resolucion: r`$AX-X=C^t\Rightarrow(A-I)X=C^t\Rightarrow X=(A-I)^{-1}C^t$, si $|A-I|\neq0$.` },
      { n: '4', tema: 'm07', tipo: 'teoria', enunciado: r`Dados tres puntos del plano $\pi$, deduzca la ecuación.`, resolucion: r`Con $P_0,P_1,P_2$ no alineados, los vectores $\overrightarrow{P_0P_1}$ y $\overrightarrow{P_0P_2}$ están en el plano y su producto vectorial es una normal: $\vec N=\overrightarrow{P_0P_1}\times\overrightarrow{P_0P_2}$. Un punto $P$ está en el plano si $\overrightarrow{P_0P}$, $\overrightarrow{P_0P_1}$ y $\overrightarrow{P_0P_2}$ son coplanares (producto mixto nulo):

$$\begin{vmatrix}x-x_0&y-y_0&z-z_0\\x_1-x_0&y_1-y_0&z_1-z_0\\x_2-x_0&y_2-y_0&z_2-z_0\end{vmatrix}=0$$` },
      { n: '6', tema: 'm08', tipo: 'practica', enunciado: r`Halle el valor de $a$ para que $x^2+2y^2-2ay+a^4=0$ sea una elipse.`, resolucion: r`$x^2+2\left(y-\frac a2\right)^2=\frac{a^2}2-a^4=a^2\left(\frac12-a^2\right)$.

Es una elipse si el segundo miembro es positivo: $a\neq0$ y $a^2<\frac12$, o sea $0<|a|<\frac{\sqrt2}2$. Con $a=0$ o $|a|=\frac{\sqrt2}2$ es un punto.` },
      { n: '7', tema: 'm08', tipo: 'practica', enunciado: r`Encuentre la ecuación de la parábola cuyo eje focal es el eje positivo de las $y$, la distancia del foco a la directriz es 4 y el vértice coincide con el centro de la elipse $x^2+4y^2-8y=0$.`, resolucion: r`Igual que en el Final A: elipse $\frac{x^2}4+(y-1)^2=1$, centro $(0,1)$. Parábola $x^2=8(y-1)$, foco $(0,3)$, directriz $y=-1$.` },
    ],
  },
  {
    id: 'f-2017-02-20', fecha: '20 de febrero de 2017', detalle: 'Es el que la carpeta llama Examen 2 (manuscrito).',
    items: [
      { n: '1', tema: 'm08', tipo: 'teoria', enunciado: r`a) Defina y deduzca la ecuación de la parábola con vértice en el origen y eje de simetría el eje $x$. Grafique. b) Escriba la ecuación con vértice en $(h,k)$ y eje de simetría paralelo al eje $y$.`, resolucion: D.parabola + r`

**b)** $(x-h)^2=2p(y-k)$.` },
      { n: '3b', tema: 'm01', tipo: 'practica', enunciado: r`Si $c_{ij}=\sum_{k=1}^6a_{ik}b_{kj}$, con $i=1,2,3$ y $j=1,2,3,4$, es el elemento genérico de $C=AB$, indique el orden de cada matriz.`, resolucion: r`$k$ va de 1 a 6: es la dimensión "del medio". $i$ recorre 3 filas y $j$ 4 columnas. $A\in M_{3\times6}$, $B\in M_{6\times4}$, $C\in M_{3\times4}$.` },
      { n: '4a', tema: 'm07', tipo: 'teoria', enunciado: r`Ecuación del plano que pasa por tres puntos $P_0$, $P_1$, $P_2$.`, resolucion: r`$\vec N=\overrightarrow{P_0P_1}\times\overrightarrow{P_0P_2}$ y $\vec N\cdot(P-P_0)=0$; equivalentemente, el determinante de $(P-P_0,\ P_1-P_0,\ P_2-P_0)$ igualado a cero.` },
      vf('5a', 'm02', r`Si $A\in M^{4\times4}$ con $|A|=2$, entonces $|-3A|=-6$.`, false, r`$|-3A|=(-3)^4|A|=81\cdot2=162$.`),
      vf('5b', 'm04', r`Dado $AX=N$ con $A\in M^{n\times n}$ y $|A|=0$, el sistema es compatible determinado.`, false, r`Con $|A|=0$, $r(A)<n$: es compatible **indeterminado**.`),
      vf('5c', 'm08', r`La elipse de semiejes $a$ y $b$ tangente a los ejes coordenados tiene ecuación $\dfrac{(x-a)^2}{a}+\dfrac{(y-b)^2}{b}=1$.`, false, r`El centro es $(a,b)$ (o con signos según el cuadrante), pero los denominadores son los **cuadrados** de los semiejes: $\frac{(x-a)^2}{a^2}+\frac{(y-b)^2}{b^2}=1$.`),
    ],
  },
  {
    id: 'f-examen-3', fecha: 'Examen 3', detalle: 'Manuscrito, sin fecha.',
    items: [
      { n: '1b', tema: 'm08', tipo: 'practica', lab: 'lugar-geometrico', enunciado: r`Determine la ecuación de la elipse con $C(-1,2)$, eje mayor paralelo al eje $y$, eje menor de longitud 3 y distancia focal igual a 4. Grafique.`, resolucion: r`$2b=3\Rightarrow b=\frac32$; $2c=4\Rightarrow c=2$; $a^2=b^2+c^2=\frac94+4=\frac{25}4$, $a=\frac52$.

$$\frac{(x+1)^2}{9/4}+\frac{(y-2)^2}{25/4}=1$$

Vértices $\left(-1,2\pm\frac52\right)$, focos $(-1,4)$ y $(-1,0)$, $e=\frac45$.` },
      vf('3a', 'm04', r`Si un sistema $A_{m\times n}X_{n\times1}=B_{m\times1}$ es compatible determinado, su solución es $X=A^{-1}B$.`, false, r`$A^{-1}$ solo existe si $A$ es cuadrada. Un sistema con $m>n$ puede ser SCD sin que $A$ tenga inversa.`),
      vf('3c', 'm01', r`El producto de matrices es conmutativo.`, false, r`En general $AB\neq BA$ (y uno puede existir sin el otro).`),
      vf('3d', 'm02', r`Si $A$ es cuadrada $3\times3$ y $k$ un escalar, $|kA|=3k|A|$.`, false, r`$|kA|=k^3|A|$.`),
      vf('3e', 'm07', r`La recta $(x,y,z)=(2,3,4)+\lambda(-1,4,-5)$ es perpendicular al plano $\begin{vmatrix}x-1&y+2&z-4\\3&2&1\\4&1&0\end{vmatrix}=0$.`, true, r`La normal del plano es $(3,2,1)\times(4,1,0)=(-1,4,-5)$, igual al director de la recta. Dirección paralela a la normal: perpendicular al plano.`),
    ],
  },
  {
    id: 'f-tema-1', fecha: 'Final, tema 1', detalle: 'Sin fecha en la foto.',
    items: [
      { n: '1a', tema: 'm08', tipo: 'teoria', enunciado: r`Complete justificando: $\dfrac{(y-1)^2}{4}-\dfrac{(x-2)^2}{9}=1$ representa la ecuación de una ……… con eje focal ………`, resolucion: r`Una **hipérbola** con centro $(2,1)$ y eje focal **paralelo al eje $y$** (la recta $x=2$), porque el término positivo es el de $y$. $a=2$, $b=3$, $c=\sqrt{13}$.` },
      { n: '1b–d', tema: 'm05', tipo: 'teoria', enunciado: r`Complete: b) Si $\vec u,\vec v\in\mathbb R^3$, entonces $\vec u\times\vec v=$ ……; c) Si $\vec u\perp\vec v$, entonces ……; d) $A$ es inversible si y solo si ……`, resolucion: r`b) $\vec u\times\vec v=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}$, un vector perpendicular a ambos de módulo $|\vec u||\vec v|\operatorname{sen}\alpha$.

c) $\vec u\cdot\vec v=0$ (y $|\vec u\times\vec v|=|\vec u||\vec v|$).

d) $|A|\neq0$ (equivalentemente $r(A)=n$).` },
      vf('2a', 'm02', r`Sea $A$ de orden $n\times n$; entonces $|kA|=k|A|$.`, false, r`$|kA|=k^n|A|$: cada una de las $n$ filas aporta un factor $k$.`),
      vf('2b', 'm07', r`La recta $\vec P=\vec P_0+\lambda\vec A$ es perpendicular al plano $\vec N\cdot\vec P-D=0$ si y solo si $\vec N\times\vec A=\vec0$.`, true, r`Perpendicular al plano $\iff$ dirección paralela a la normal $\iff$ producto vectorial nulo.`),
      { n: 'P1', tema: 'm04', tipo: 'practica', lab: 'tres-planos', enunciado: r`Determine $k$ para que el sistema admita solución distinta de la trivial: $\begin{cases}(2-k)x-3y+6z=0\\4x+(1+k)y-2z=0\\2x-y+(2+k)z=0\end{cases}$`, resolucion: r`Homogéneo cuadrado: soluciones no triviales $\iff|A|=0$.

$|A|=-k^3-k^2+6k=-k(k-2)(k+3)$, que se anula en $k=0$, $k=2$ y $k=-3$.` },
      { n: 'P2', tema: 'm05', tipo: 'practica', lab: 'vectores-en-el-plano', enunciado: r`Dados $\vec u=(1,-1,1)$ y $\vec v=(2,0,3)$, calcule la proyección vectorial ortogonal y la proyección escalar de $\vec u$ sobre $\vec v$.`, resolucion: r`$\vec u\cdot\vec v=2+0+3=5$, $|\vec v|=\sqrt{13}$.

Escalar: $\dfrac{5}{\sqrt{13}}\approx1{,}39$. Vectorial: $\dfrac{5}{13}(2,0,3)=\left(\frac{10}{13},0,\frac{15}{13}\right)$.` },
    ],
  },
];

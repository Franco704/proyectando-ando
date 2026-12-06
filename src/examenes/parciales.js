// Parciales, recuperatorios e integrales de Álgebra y Geometría Analítica (UTN-FRT), transcriptos de las fotos
// de la carpeta "Parciales" y resueltos. Cada resultado numérico está verificado con src/algebra (ver tests).
// parcial: 1 | 2 | 'integral'. Las teorías que se repiten se resuelven en el módulo y acá se resumen.
const r = String.raw;
const VF = ['Verdadero', 'Falso'];
const vf = (n, tema, enunciado, verdadero, resolucion) => ({ n, tema, tipo: 'opcion', enunciado, opciones: VF, ok: verdadero ? 0 : 1, resolucion });
const ROUCHE = r`$AX=B$ es compatible si y solo si $r(A)=r(A^*)$. Si $r(A)\neq r(A^*)$, incompatible; si $r(A)=r(A^*)=n$, compatible determinado; si $r(A)=r(A^*)<n$, compatible indeterminado con $n-r$ incógnitas libres.`;

export const PARCIALES_TOMADOS = [
  // ——— Primer parcial ———
  {
    id: 'p1-2024-07-04-t4', parcial: 1, fecha: '4 de julio de 2024', detalle: 'Tema 4, turno mañana.',
    items: [
      { n: 'T1a', tema: 'm03', tipo: 'teoria', enunciado: r`Defina operaciones elementales sobre las filas de una matriz.`, resolucion: r`Permutar dos filas ($F_i\leftrightarrow F_j$); multiplicar una fila por un escalar **no nulo** ($F_i\leftarrow kF_i$); sumar a una fila otra multiplicada por un escalar ($F_i\leftarrow F_i+kF_j$). Dan matrices equivalentes (mismo orden y rango).` },
      { n: 'T1b', tema: 'm04', tipo: 'teoria', enunciado: r`Enuncie el teorema de Rouché-Frobenius y sus consecuencias.`, resolucion: ROUCHE },
      vf('T2a', 'm04', r`Si $AX=B$ es un sistema de 3 ecuaciones lineales con 4 incógnitas, entonces el sistema tiene infinitas soluciones.`, false, r`$r(A)\le3<4$, así que nunca es determinado, pero puede ser **incompatible** si $r(A)<r(A^*)$. Ejemplo: dos ecuaciones iguales con distinto término independiente.`),
      vf('T2b', 'm02', r`Si $A=\begin{pmatrix}4a&2a\\3a&5a\end{pmatrix}$, entonces $|A|=-14a$.`, false, r`$|A|=20a^2-6a^2=14a^2$. Además, cada fila aporta un factor $a$: el resultado tiene que ser de grado 2 en $a$.`),
      { n: 'P1', tema: 'm01', tipo: 'practica', lab: 'producto-de-matrices', enunciado: r`Dada $A=\begin{pmatrix}1&3&0\\0&1&3\\3&0&2\end{pmatrix}$, determine $(3I-A)^2$.`, resolucion: r`$3I-A=\begin{pmatrix}2&-3&0\\0&2&-3\\-3&0&1\end{pmatrix}$ y $(3I-A)^2=\begin{pmatrix}4&-12&9\\9&4&-9\\-9&9&1\end{pmatrix}$.` },
      { n: 'P2', tema: 'm04', tipo: 'practica', lab: 'tres-planos', enunciado: r`Clasifique y resuelva, utilizando el teorema de Rouché-Frobenius y el método de Gauss-Jordan: $\begin{cases}x+2y-z=-1\\2x+5y-2z=1\\5x+11y-5z=-2\end{cases}$`, resolucion: r`Gauss-Jordan sobre la ampliada deja $\left(\begin{array}{ccc|c}1&0&-1&-7\\0&1&0&3\\0&0&0&0\end{array}\right)$: $r(A)=r(A^*)=2<3$, **compatible indeterminado**.

$z=t$, $y=3$, $x=-7+t$: $(x,y,z)=(-7,3,0)+t(1,0,1)$.` },
      { n: 'P3', tema: 'm03', tipo: 'practica', lab: 'gauss-jordan', enunciado: r`Si $A=\begin{pmatrix}-3&-3\\2&1\end{pmatrix}$, $B=\begin{pmatrix}6\\2\end{pmatrix}$ y $C=(2\ \ -2)$, resuelva $AX=I-BC$ utilizando matriz inversa.`, resolucion: r`$I-BC=\begin{pmatrix}-11&12\\-4&5\end{pmatrix}$; $|A|=3$, $A^{-1}=\begin{pmatrix}\frac13&1\\-\frac23&-1\end{pmatrix}$.

$$X=A^{-1}(I-BC)=\begin{pmatrix}-\frac{23}3&9\\\frac{34}3&-13\end{pmatrix}$$` },
    ],
  },
  {
    id: 'p1-2019-07-04-t2', parcial: 1, fecha: '4 de julio de 2019', detalle: 'Tema 2, turno mañana.',
    items: [
      vf('Ia', 'm04', r`Si el sistema homogéneo $Ax=0$ admite únicamente la solución trivial, donde $A$ es $m\times n$, entonces $Ax=b$ es compatible determinado para cualquier $b\in\mathbb R^m$.`, false, r`Solo trivial significa $r(A)=n$. Si $m>n$, hay $b$ para los que $r(A^*)=n+1$: incompatible. Es verdadero cuando $m=n$.`),
      vf('Ib', 'm06', r`El conjunto $\{(1,2,3),(7,0,8),(4,5,6),(-2,-1,-3)\}$ de $\mathbb R^3$ es linealmente independiente.`, false, r`Cuatro vectores en un espacio de dimensión 3 son siempre linealmente dependientes.`),
      vf('Ic', 'm02', r`El cofactor $(i,j)$ de una matriz $A$ es una matriz $A_{ij}$ obtenida al eliminar la fila $i$ y la columna $j$.`, false, r`El cofactor es un **número**: $C_{ij}=(-1)^{i+j}|M_{ij}|$, donde $M_{ij}$ es esa submatriz.`),
      vf('Id', 'm01', r`Si $AC=0$, entonces $A=0$ o $C=0$.`, false, r`$\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=N$.`),
      { n: 'II', tema: 'm03', tipo: 'practica', enunciado: r`Si $A$, $B$ y $C$ son inversibles de $n\times n$, ¿tiene solución $C^{-1}(A+X^T)B^{-1}=I_n$? Si es así, encuéntrela.`, resolucion: r`Multiplicando por $C$ a izquierda y por $B$ a derecha: $A+X^T=CB$, así que $X=(CB-A)^T=B^TC^T-A^T$. Existe y es única.` },
      { n: 'III', tema: 'm02', tipo: 'practica', lab: 'determinante-area', enunciado: r`Sea $A=\begin{pmatrix}10&1&3&1&0\\9&0&-3&-1&0\\12&-2&6&-3&1\\3&0&0&0&0\\4&3&1&-2&0\end{pmatrix}$. a) Calcule $\det A$. b) ¿Es singular? c) Calcule $\det(2A)$.`, resolucion: r`Desarrollando por la fila 4 (un solo no nulo) y luego por la columna 5: $|A|=-3\cdot(-1)\cdot\begin{vmatrix}1&3&1\\0&-3&-1\\3&1&-2\end{vmatrix}=3\cdot7=21$.

b) No singular ($|A|\neq0$). c) $|2A|=2^5\cdot21=672$.` },
      { n: 'IV', tema: 'm06', tipo: 'practica', lab: 'combinacion-lineal', enunciado: r`Sea $D=\begin{pmatrix}1&-5&3\\2&-4&-5\\-3&15&k\end{pmatrix}$. a) Determine $k$ para que $Dx=0$ admita solo la trivial; ¿qué se puede decir de las columnas? b) Para ese $k$, ¿es $D$ inversible? Encuentre la segunda columna de $D^{-1}$. c) ¿Para qué $k$ las columnas son linealmente dependientes? Dé una relación de dependencia.`, resolucion: r`$|D|=54+6k$.

**a)** Solo trivial si $k\neq-9$ (por ejemplo $k=0$). Las columnas son LI.

**b)** Sí. Con $k=0$, $D^{-1}=\begin{pmatrix}\frac{25}{18}&\frac56&\frac{37}{54}\\\frac5{18}&\frac16&\frac{11}{54}\\\frac13&0&\frac19\end{pmatrix}$: la segunda columna es $\left(\frac56,\frac16,0\right)^t$.

**c)** $k=-9$. Resolviendo $Dx=0$: $x=t(37,11,6)$, es decir $37\vec c_1+11\vec c_2+6\vec c_3=\vec0$.` },
    ],
  },
  {
    id: 'p1-2018-07-05-t2', parcial: 1, fecha: '5 de julio de 2018', detalle: 'Tema 2, turno mañana. En 2018 el primer parcial incluía cónicas.',
    items: [
      { n: 'T1a', tema: 'm08', tipo: 'opcion', enunciado: r`El conjunto de puntos del plano que equidistan de un punto fijo llamado centro es:`, opciones: ['Hipérbola', 'Circunferencia', 'Elipse', 'Parábola'], ok: 1, resolucion: r`Distancia constante a un punto fijo: circunferencia. (La parábola equidista de un punto y de una **recta**.)` },
      { n: 'T1b', tema: 'm08', tipo: 'opcion', enunciado: r`La ecuación de la parábola con $V(0,0)$ y eje de simetría el eje $x$ es:`, opciones: [r`$y=2px$`, r`$y^2=2px$`, r`$x^2=2py$`, r`$x^2=2py^2$`], ok: 1, resolucion: r`Eje de simetría $x$: la variable al cuadrado es $y$. $x^2=2py$ tiene eje $y$.` },
      vf('T2a', 'm08', r`La distancia del centro de la circunferencia $x^2+y^2-4x+2y=0$ al centro de la elipse $\frac{(x-3)^2}4+\frac{(y+1)^2}9=1$ es 4.`, false, r`Circunferencia: $(x-2)^2+(y+1)^2=5$, centro $(2,-1)$. Elipse: centro $(3,-1)$. Distancia $1$.`),
      vf('T2b', 'm01', r`Si $AB=N$, entonces $A=N$ o $B=N$.`, false, r`Hay divisores de cero: $\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=N$.`),
      vf('T2c', 'm02', r`$\begin{vmatrix}5&3&-2\\8&2&-1\\4&1&0\end{vmatrix}=-\begin{vmatrix}3&5&-2\\2&8&-1\\1&4&0\end{vmatrix}$`, true, r`El segundo se obtiene intercambiando las columnas 1 y 2 del primero: cambia el signo.`),
      vf('T2d', 'm02', r`Si $A\in M^{3\times3}$ y $|A|=4$, entonces $|2A|=20$.`, false, r`$|2A|=2^3\cdot4=32$.`),
      { n: 'P1a', tema: 'm08', tipo: 'practica', lab: 'ecuacion-general', enunciado: r`Identifique la cónica $4x^2+9y^2-48x+72y+144=0$, encuentre sus elementos y grafique.`, resolucion: r`$4(x-6)^2+9(y+4)^2=144\Rightarrow\frac{(x-6)^2}{36}+\frac{(y+4)^2}{16}=1$. Elipse con $C(6,-4)$, $a=6$ (eje mayor horizontal), $b=4$, $c=2\sqrt5$. Vértices $(0,-4)$ y $(12,-4)$; covértices $(6,0)$ y $(6,-8)$; focos $(6\pm2\sqrt5,-4)$; $e=\frac{\sqrt5}3$.` },
      { n: 'P1b', tema: 'm08', tipo: 'practica', enunciado: r`Encuentre la ecuación canónica de la circunferencia cuyo centro coincide con el vértice de la parábola $y^2+6x+10y+19=0$ y que pasa por $(1,0)$.`, resolucion: r`$(y+5)^2=-6(x-1)$: vértice $(1,-5)$. Radio $d((1,-5),(1,0))=5$: $(x-1)^2+(y+5)^2=25$.` },
      { n: 'P2', tema: 'm01', tipo: 'practica', enunciado: r`a) Dada $A=\begin{pmatrix}5&2\\0&k\end{pmatrix}$, determine $k$ para que $A$ sea solución de $X^2-7X+10I=N$. b) ¿Es $M=(m_{ij})_{2\times1}$, con $m_{ij}=i^2-3j$, solución de $A+XB=N$, con $A=\begin{pmatrix}4&0&8\\-2&0&-4\end{pmatrix}$ y $B=(2\ \ 0\ \ 4)$?`, resolucion: r`a) $A^2-7A+10I=\begin{pmatrix}0&2k-4\\0&k^2-7k+10\end{pmatrix}=N\Rightarrow k=2$.

b) $M=\begin{pmatrix}-2\\1\end{pmatrix}$, $MB=\begin{pmatrix}-4&0&-8\\2&0&4\end{pmatrix}$ y $A+MB=N$: sí.` },
      { n: 'P3', tema: 'm02', tipo: 'practica', lab: 'determinante-area', enunciado: r`Calcule $\begin{vmatrix}0&5&7&-4\\1&2&3&0\\0&1&2&1\\0&0&9&-1\end{vmatrix}$.`, resolucion: r`Por la primera columna: $-\begin{vmatrix}5&7&-4\\1&2&1\\0&9&-1\end{vmatrix}=-(-84)=84$.` },
    ],
  },
  {
    id: 'p1-2018-07-05-t3', parcial: 1, fecha: '5 de julio de 2018', detalle: 'Tema 3, turno noche.',
    items: [
      { n: 'T1a', tema: 'm08', tipo: 'opcion', enunciado: r`El conjunto de puntos del plano que equidistan de un punto fijo (foco) y de una recta fija (directriz) del mismo plano es:`, opciones: ['Hipérbola', 'Circunferencia', 'Elipse', 'Parábola'], ok: 3, resolucion: r`Es la definición de parábola.` },
      { n: 'T1b', tema: 'm08', tipo: 'opcion', enunciado: r`La ecuación de la hipérbola con centro $C(0,0)$ y eje real el eje $y$ es:`, opciones: [r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$`, r`$\frac{x^2}{b^2}+\frac{y^2}{a^2}=1$`, r`$\frac{y^2}{a^2}-\frac{x^2}{b^2}=1$`, r`$\frac xa-\frac yb=1$`], ok: 2, resolucion: r`Hipérbola: un signo menos. Eje real $y$: el término positivo es el de $y$. Las dos primeras son elipses y la última es una recta.` },
      vf('T2a', 'm01', r`Las matrices $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ y $B=\begin{pmatrix}1&-3\\m-1&1\end{pmatrix}$ conmutan para todo $m\in\mathbb R$.`, false, r`$AB=\begin{pmatrix}m-1&1\\-1&3\end{pmatrix}$, $BA=\begin{pmatrix}3&1\\-1&m-1\end{pmatrix}$: solo conmutan si $m=4$.`),
      vf('T2b', 'm02', r`$\begin{vmatrix}1&1&x\\-2&x&4\\1&2-x^2&2x-1\end{vmatrix}=(2+x)(1-x)(-3-2x)$.`, true, r`Ambos lados valen $2x^3+5x^2-x-6$.`),
      vf('T2c', 'm08', r`La ecuación de una elipse con $C(0,0)$ y eje mayor sobre el eje $y$ es $\frac{x^2}{3^2}+\frac{y^2}{5^2}=1$.`, true, r`El denominador mayor ($25$) está debajo de $y^2$: eje mayor sobre el eje $y$, $a=5$, $b=3$.`),
      vf('T2d', 'm08', r`La excentricidad de la parábola es mayor que 1.`, false, r`Es exactamente $1$: la razón entre la distancia al foco y a la directriz.`),
      { n: 'P1a', tema: 'm08', tipo: 'practica', lab: 'ecuacion-general', enunciado: r`Identifique la cónica $9x^2-16y^2-18x-64y=199$, encuentre sus elementos y grafique.`, resolucion: r`$\frac{(x-1)^2}{16}-\frac{(y+2)^2}9=1$: hipérbola, $C(1,-2)$, $a=4$, $b=3$, $c=5$, vértices $(-3,-2)$ y $(5,-2)$, focos $(-4,-2)$ y $(6,-2)$, $e=\frac54$, asíntotas $y+2=\pm\frac34(x-1)$.` },
      { n: 'P1b', tema: 'm08', tipo: 'practica', enunciado: r`Determine la parábola con vértice $V(3,5)$, eje paralelo al eje $OY$, que pasa por los puntos de intersección de las circunferencias $x^2+y^2-2x-2y-2=0$ y $x^2+y^2+4x-2y+4=0$.`, resolucion: r`Restando las ecuaciones: $-6x-6=0\Rightarrow x=-1$, y entonces $y^2-2y+1=0\Rightarrow y=1$. Las circunferencias son **tangentes** en $(-1,1)$.

$(x-3)^2=2p(y-5)$ con $(-1,1)$: $16=2p(-4)\Rightarrow2p=-4$. $(x-3)^2=-4(y-5)$, abre hacia abajo.` },
      { n: 'P2', tema: 'm03', tipo: 'practica', enunciado: r`Halle $X$ tal que $AX^t+B=B^t$, con $A=\begin{pmatrix}0&2\\-1&1\end{pmatrix}$ y $B=\begin{pmatrix}3&1\\0&2\end{pmatrix}$.`, resolucion: r`$X^t=A^{-1}(B^t-B)$. $B^t-B=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $A^{-1}=\frac12\begin{pmatrix}1&-2\\1&0\end{pmatrix}$.

$X^t=\begin{pmatrix}-1&-\frac12\\0&-\frac12\end{pmatrix}\Rightarrow X=\begin{pmatrix}-1&0\\-\frac12&-\frac12\end{pmatrix}$.` },
      { n: 'P3', tema: 'm02', tipo: 'practica', enunciado: r`Resuelva aplicando propiedades: $\begin{vmatrix}1&-2&0&3\\6&3&5&0\\-1&2&2&3\\4&-5&6&7\end{vmatrix}$`, resolucion: r`Con $F_2\leftarrow F_2-6F_1$, $F_3\leftarrow F_3+F_1$, $F_4\leftarrow F_4-4F_1$ la primera columna queda $(1,0,0,0)$:

$$\begin{vmatrix}15&5&-18\\0&2&6\\3&6&-5\end{vmatrix}=15(-10-36)-5(0-18)-18(0-6)=-690+90+108=-492$$` },
    ],
  },
  {
    id: 'rp1-2022-12-01-m', parcial: 1, fecha: '1 de diciembre de 2022', detalle: 'Recuperación, tema A, turno mañana.',
    items: [
      { n: 'T1a', tema: 'm04', tipo: 'teoria', enunciado: r`i) Enuncie el teorema de Rouché-Frobenius con sus condiciones y consecuencias. ii) Defina cofactor de un elemento $a_{ij}$.`, resolucion: ROUCHE + r`

Cofactor: $C_{ij}=(-1)^{i+j}M_{ij}$, donde $M_{ij}$ es el determinante que queda al borrar la fila $i$ y la columna $j$.` },
      { n: 'T1b', tema: 'm01', tipo: 'teoria', enunciado: r`Demuestre: si $A$ es una matriz de orden $m\times n$, entonces $(AA^t)^t=AA^t$.`, resolucion: r`$(AA^t)^t=(A^t)^tA^t=AA^t$, por $(BC)^t=C^tB^t$ y $(A^t)^t=A$.` },
      vf('T2a', 'm03', r`Para calcular el rango por determinantes podemos descartar una fila o columna si no es múltiplo escalar de otra.`, false, r`Es al revés: se descarta si **es** combinación lineal de las otras (por ejemplo, múltiplo de otra), porque no aporta rango.`),
      vf('T2b', 'm01', r`El producto de matrices no es conmutativo. Ejemplifique.`, true, r`$\begin{pmatrix}1&1\\0&0\end{pmatrix}\begin{pmatrix}1&0\\1&0\end{pmatrix}=\begin{pmatrix}2&0\\0&0\end{pmatrix}$, pero en el otro orden da $\begin{pmatrix}1&1\\1&1\end{pmatrix}$.`),
      vf('T2c', 'm04', r`La solución de $\begin{pmatrix}3&-1\\2&1\end{pmatrix}X=\begin{pmatrix}3\\7\end{pmatrix}$ es $X=\begin{pmatrix}2\\-3\end{pmatrix}$.`, false, r`Comprobando: $3\cdot2-(-3)=9\neq3$. La solución es $X=(2,3)^t$.`),
      vf('T2d', 'm02', r`Si $A\in M^{2\times2}$ con $a_{ij}=2i-j$, entonces $|A|=2$.`, true, r`$A=\begin{pmatrix}1&0\\3&2\end{pmatrix}$, $|A|=2$.`),
      { n: 'P1', tema: 'm04', tipo: 'practica', enunciado: r`Dado $\begin{cases}a+b+d=3\\c-d=2\\a+b-c+2d=0\end{cases}$, decida a partir del rango su compatibilidad.`, resolucion: r`Incógnitas $a,b,c,d$. La tercera fila menos la primera es $(0,0,-1,1\,|\,-3)$, y sumándole la segunda queda $(0,0,0,0\,|\,-1)$.

$r(A)=2$, $r(A^*)=3$: **incompatible**.` },
      { n: 'P2a', tema: 'm01', tipo: 'practica', lab: 'producto-de-matrices', enunciado: r`Dadas $C=\begin{pmatrix}-1&0&1&-2\\4&-3&3&0\end{pmatrix}$ y $B=\begin{pmatrix}-2&3\\0&-1\\1&5\end{pmatrix}$, calcule $C^tB^t$.`, resolucion: r`$C^tB^t=\begin{pmatrix}14&-4&19\\-9&3&-15\\7&-3&16\\4&0&-2\end{pmatrix}$ ($4\times3$).` },
      { n: 'P2b', tema: 'm01', tipo: 'practica', enunciado: r`Halle $x$ e $y$ para que $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ satisfaga $A^2+xA+yI=N$.`, resolucion: r`$A^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$; $4+2x=0$ y $5+x+y=0$: $x=-2$, $y=-3$.` },
      { n: 'P3', tema: 'm02', tipo: 'practica', enunciado: r`Encuentre, aplicando propiedades, $|B|=\begin{vmatrix}1&2&-1\\0&3&4\\1&5&3\end{vmatrix}$.`, resolucion: r`$F_3=F_1+F_2$: el determinante es $0$.` },
    ],
  },
  {
    id: 'rp1-2022-12-01-n', parcial: 1, fecha: '1 de diciembre de 2022', detalle: 'Recuperación, tema A, turno noche.',
    items: [
      { n: 'T1a', tema: 'm01', tipo: 'teoria', enunciado: r`i) Defina producto de matrices. Dadas $A\in M^{2\times2}$ y $B\in M^{2\times3}$ con $AB=C$, escriba el elemento genérico $c_{ij}$. ii) Defina rango de una matriz y ejemplifique para una de orden $3\times2$.`, resolucion: r`i) $c_{ij}=\sum_{k=1}^2a_{ik}b_{kj}=a_{i1}b_{1j}+a_{i2}b_{2j}$, con $i=1,2$ y $j=1,2,3$.

ii) Máximo número de filas (o columnas) linealmente independientes. $\begin{pmatrix}1&2\\2&4\\0&1\end{pmatrix}$ tiene rango 2: la segunda fila es el doble de la primera, pero la tercera no es múltiplo de la primera.` },
      { n: 'T1b', tema: 'm01', tipo: 'teoria', enunciado: r`Demuestre: si $B$ es cuadrada de orden $n$, entonces $B^tB$ es simétrica.`, resolucion: r`$(B^tB)^t=B^t(B^t)^t=B^tB$.` },
      vf('T2a', 'm02', r`Si $\begin{vmatrix}p&q&f\\a&b&c\\r&s&t\end{vmatrix}=2$, entonces $\begin{vmatrix}3p&3f&-3q\\a&c&-b\\r&t&-s\end{vmatrix}=6$.`, true, r`Se saca $3$ de la fila 1 y $-1$ de la columna 3, y se permutan las columnas 2 y 3: $3\cdot(-1)\cdot(-1)\cdot2=6$.`),
      vf('T2b', 'm01', r`Si $\begin{pmatrix}2x+y&-y\\14&5\end{pmatrix}=\begin{pmatrix}7&x-2y\\14&5\end{pmatrix}$, entonces $x=y=\frac{\sqrt{49}}{\sqrt9}$.`, true, r`$-y=x-2y\Rightarrow x=y$, y $2x+y=3x=7\Rightarrow x=y=\frac73=\frac{\sqrt{49}}{\sqrt9}$.`),
      vf('T2c', 'm01', r`Si $A\in M^{n\times r}$ y $B\in M^{r\times s}$, entonces $AB=C$ con $C\in M^{n\times r}$.`, false, r`$C\in M^{n\times s}$: filas de $A$ por columnas de $B$.`),
      vf('T2d', 'm02', r`$|A|=-|A^t|$.`, false, r`$|A|=|A^t|$ para toda matriz cuadrada.`),
      { n: 'P1', tema: 'm01', tipo: 'practica', enunciado: r`Dada $B=\begin{pmatrix}0&0&1\\0&a&0\\-1&0&2\end{pmatrix}$, determine $a$ para que $B^2-2B+I=N$.`, resolucion: r`$B^2-2B+I=(B-I)^2$ (vale porque $I$ conmuta con todo). $B-I=\begin{pmatrix}-1&0&1\\0&a-1&0\\-1&0&1\end{pmatrix}$ y su cuadrado es $\begin{pmatrix}0&0&0\\0&(a-1)^2&0\\0&0&0\end{pmatrix}$. Se anula si $a=1$.` },
      { n: 'P2', tema: 'm01', tipo: 'practica', enunciado: r`Si $A=\begin{pmatrix}2&0&1\\0&2&0\\1&0&2\end{pmatrix}$ y $P(x)=x^2-2x+4$, determine i) $P(A)$; ii) $|P(A)|$.`, resolucion: r`i) $P(A)=A^2-2A+4I=\begin{pmatrix}5&0&2\\0&4&0\\2&0&5\end{pmatrix}$. ii) Desarrollando por la fila 2: $4(25-4)=84$.` },
      { n: 'P3', tema: 'm02', tipo: 'practica', enunciado: r`a) Si $\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=7$, calcule $\begin{vmatrix}g&2h&i\\a&2b&c\\d&2e&f\end{vmatrix}$. b) Halle $x$ tal que $\begin{vmatrix}4&x^2&3\\6&x&1\\5&4&2\end{vmatrix}=-28$.`, resolucion: r`a) Factor 2 de la columna 2 y permutación cíclica de filas (dos intercambios): $14$.

b) $-7x^2-7x+56=-28\Rightarrow x^2+x-12=0\Rightarrow x=3$ o $x=-4$.` },
    ],
  },

  // ——— Segundo parcial ———
  {
    id: 'p2-2023-11-16-t1', parcial: 2, fecha: '16 de noviembre de 2023', detalle: 'Tema 1, turno mañana.',
    items: [
      { n: '1', tema: 'm06', tipo: 'practica', enunciado: r`¿El conjunto $\{(2,0,0),(4,7,0),(9,0,-3)\}$ es base de $\mathbb R^3$?`, resolucion: r`El determinante de la matriz de los vectores es $2\cdot7\cdot(-3)=-42\neq0$: son LI y, por ser 3 en $\mathbb R^3$, son base.` },
      { n: '2', tema: 'm07', tipo: 'practica', lab: 'recta-y-plano', enunciado: r`Dados $\pi_1:x+y+z+1=0$ y $\pi_2:x-y-z+2=0$, fundamente por qué determinan una recta y calcule el ángulo entre los planos.`, resolucion: r`Las normales no son paralelas: $(1,1,1)\times(1,-1,-1)=(0,2,-2)\neq\vec0$, así que se cortan en una recta de esa dirección. $\vec N_1\cdot\vec N_2=1-1-1=-1$, así que $\cos\theta=\frac{1}{\sqrt3\sqrt3}=\frac13$ y $\theta\approx70{,}5^\circ$.` },
      { n: '3', tema: 'm07', tipo: 'practica', enunciado: r`Halle la ecuación del plano que pasa por $P(4,-3,2)$ y es perpendicular a la recta determinada por esos dos planos.`, resolucion: r`La normal es el director de la recta, $(0,2,-2)\sim(0,1,-1)$: $(y+3)-(z-2)=0\Rightarrow y-z+5=0$. Le falta $x$: es paralelo al eje $x$.` },
      { n: '4', tema: 'm07', tipo: 'practica', lab: 'recta-y-plano', enunciado: r`Calcule la distancia de $P(1,0,1)$ a la recta $(x,y,z)=(3,-2,2)+t(1,-1,2)$.`, resolucion: r`$\overrightarrow{P_0P}=(-2,2,-1)$; $(1,-1,2)\times(-2,2,-1)=(-3,-3,0)$. $d=\frac{\sqrt{18}}{\sqrt6}=\sqrt3$.` },
      { n: '5', tema: 'm08', tipo: 'practica', enunciado: r`Encuentre la circunferencia cuyo diámetro tiene extremos $A(2,3)$ y $B(-4,5)$.`, resolucion: r`Centro: punto medio $(-1,4)$. $r^2=(2+1)^2+(3-4)^2=10$. $(x+1)^2+(y-4)^2=10$.` },
    ],
  },
  {
    id: 'p2-2023-11-16-t2', parcial: 2, fecha: '16 de noviembre de 2023', detalle: 'Tema 2.',
    items: [
      { n: '1', tema: 'm07', tipo: 'practica', lab: 'recta-y-plano', enunciado: r`Dados $3x-2y+z+1=0$ y $2x-3y+z+1=0$, halle la dirección de su recta intersección y el ángulo entre ellos.`, resolucion: r`$(3,-2,1)\times(2,-3,1)=(1,-1,-5)$. $\cos\theta=\frac{6+6+1}{\sqrt{14}\sqrt{14}}=\frac{13}{14}$, $\theta\approx21{,}8^\circ$.` },
      { n: '2', tema: 'm07', tipo: 'practica', enunciado: r`Escriba el plano que pasa por $(1,-3,2)$ y es perpendicular a esa recta intersección.`, resolucion: r`Normal $=(1,-1,-5)$: $(x-1)-(y+3)-5(z-2)=0\Rightarrow x-y-5z+6=0$.` },
      { n: '3', tema: 'm07', tipo: 'practica', enunciado: r`La recta pasa por $P_0(-1,2,1)$ y $P_1(3,-1,0)$. ¿Pertenecen $A(7,-4,-1)$ y $B(1,1,-1)$?`, resolucion: r`Director $(4,-3,-1)$. $A$: $-1+4\lambda=7\Rightarrow\lambda=2$, y $2-6=-4$, $1-2=-1$: **sí**. $B$: $\lambda=\frac12$ por $x$, pero $2-\frac32=\frac12\neq1$: **no**.` },
      { n: '4', tema: 'm08', tipo: 'practica', enunciado: r`Posición relativa de la circunferencia $(x-2)^2+(y+3)^2=25$ y la recta $y=x$.`, resolucion: r`$d(C,r)=\frac{|2-(-3)|}{\sqrt2}=\frac5{\sqrt2}\approx3{,}54<5$: **secante**.` },
      { n: '5', tema: 'm06', tipo: 'practica', enunciado: r`¿Es $\{(1,2,0),(-1,0,3),(0,0,2)\}$ base de $\mathbb R^3$?`, resolucion: r`Determinante $=4\neq0$: sí.` },
    ],
  },
  {
    id: 'p2-2023-11-16-t1n', parcial: 2, fecha: '16 de noviembre de 2023', detalle: 'Tema 1, turno noche.',
    items: [
      { n: '1', tema: 'm07', tipo: 'teoria', enunciado: r`¿Qué condición vectorial cumplen una recta de director $\vec d$ y un plano de normal $\vec N$ si son perpendiculares?`, resolucion: r`$\vec N\times\vec d=\vec0$: la dirección es paralela a la normal.` },
      { n: '2', tema: 'm07', tipo: 'practica', enunciado: r`Halle la recta $\begin{cases}3x+4y+2z-12=0\\x+y-2=0\end{cases}$ en forma paramétrica.`, resolucion: r`Director $(3,4,2)\times(1,1,0)=(-2,2,-1)$. Con $z=0$: $3x+4y=12$, $x+y=2$, de donde $y=6$, $x=-4$. $(x,y,z)=(-4,6,0)+\lambda(-2,2,-1)$.` },
      { n: '3', tema: 'm05', tipo: 'teoria', enunciado: r`Interprete geométricamente $|\vec a\times\vec b|=|\vec a||\vec b|\operatorname{sen}\alpha$.`, resolucion: r`Es el área del paralelogramo de lados $\vec a$ y $\vec b$: base $|\vec a|$ por altura $|\vec b|\operatorname{sen}\alpha$.` },
      { n: '4', tema: 'm08', tipo: 'practica', enunciado: r`Posición de las rectas $3x+4y-6=0$, $3x+4y-31=0$ y $3x+4y-60=0$ respecto de $(x-2)^2+y^2=25$.`, resolucion: r`$d=\frac{|6+C|}5$: $0$ (secante, pasa por el centro), $5$ (tangente), $\frac{54}5$ (exterior).` },
    ],
  },
  {
    id: 'p2-2022-11-17-t1', parcial: 2, fecha: '17 de noviembre de 2022', detalle: 'Tema 1, turno mañana.',
    items: [
      { n: 'T1', tema: 'm06', tipo: 'teoria', enunciado: r`a) Defina conjunto linealmente dependiente y dé un ejemplo. b) Defina suma de vectores en $\mathbb R^n$.`, resolucion: r`a) $\{\vec v_1,\dots,\vec v_k\}$ es LD si existe una combinación lineal nula con algún coeficiente distinto de cero. Ejemplo: $\{(1,2),(2,4)\}$, porque $2(1,2)-(2,4)=\vec0$.

b) $(a_1,\dots,a_n)+(b_1,\dots,b_n)=(a_1+b_1,\dots,a_n+b_n)$.` },
      { n: 'P1', tema: 'm06', tipo: 'practica', lab: 'combinacion-lineal', enunciado: r`Demuestre que $W=\{(y-z,y,z): y,z\in\mathbb R\}$ es subespacio de $\mathbb R^3$ y encuentre una base y su dimensión.`, resolucion: r`Contiene a $\vec0$ ($y=z=0$); la suma y el producto por escalar conservan la forma $(y-z,y,z)$. Base $\{(1,1,0),(-1,0,1)\}$, $\dim W=2$.` },
      { n: 'P2', tema: 'm05', tipo: 'practica', enunciado: r`Determine $k$ para que $\vec u=(1,0,2k)$, $\vec v=(-3,0,-k)$ y $\vec w=(2k,1,-1)$ cumplan $(3\vec u-\vec v)\cdot\vec w-\vec w\cdot(\vec u\times\vec v)=5$.`, resolucion: r`$(6,0,7k)\cdot\vec w=5k$; $\vec u\times\vec v=(0,-5k,0)$ y $\vec w\cdot(\vec u\times\vec v)=-5k$. $10k=5\Rightarrow k=\frac12$.` },
      { n: 'P3', tema: 'm07', tipo: 'practica', lab: 'recta-y-plano', enunciado: r`Halle el plano $\pi$ que contiene a $r:\begin{cases}x+y-z+1=0\\x+2y+z=0\end{cases}$ y es ortogonal a $\theta:2x-y+3z+1=0$.`, resolucion: r`Director de $r$: $(3,-2,1)$; punto $(-2,1,0)$. $\vec N=(3,-2,1)\times(2,-1,3)=(-5,-7,1)$. $\pi:\ 5x+7y-z+3=0$.` },
      { n: 'P4', tema: 'm08', tipo: 'practica', enunciado: r`Encuentre la circunferencia si los extremos de su diámetro son $P(4,-3)$ y $Q(-2,7)$.`, resolucion: r`Centro $(1,2)$, $r^2=9+25=34$: $(x-1)^2+(y-2)^2=34$.` },
    ],
  },
  {
    id: 'p2-2022-11-17-t2', parcial: 2, fecha: '17 de noviembre de 2022', detalle: 'Tema 2, turno mañana.',
    items: [
      { n: 'T1', tema: 'm06', tipo: 'teoria', enunciado: r`Enuncie la condición necesaria y suficiente para que $S\subset V$ sea subespacio de $(V,+,\mathbb R,\cdot)$.`, resolucion: r`$S\neq\emptyset$, cerrado para la suma y cerrado para el producto por escalar.` },
      { n: 'P1a', tema: 'm06', tipo: 'practica', enunciado: r`Encuentre el subespacio generado por $A=\left\{\begin{pmatrix}-2&-2\\0&0\end{pmatrix},\begin{pmatrix}1&1\\2&2\end{pmatrix},\begin{pmatrix}0&0\\3&3\end{pmatrix}\right\}\subset M^{2\times2}$.`, resolucion: r`$\alpha\begin{pmatrix}-2&-2\\0&0\end{pmatrix}+\beta\begin{pmatrix}1&1\\2&2\end{pmatrix}+\gamma\begin{pmatrix}0&0\\3&3\end{pmatrix}=\begin{pmatrix}-2\alpha+\beta&-2\alpha+\beta\\2\beta+3\gamma&2\beta+3\gamma\end{pmatrix}$.

El generado es $\left\{\begin{pmatrix}p&p\\q&q\end{pmatrix}: p,q\in\mathbb R\right\}$: cada fila con sus dos elementos iguales. Tiene dimensión 2 (el conjunto es LD: la segunda matriz es combinación de las otras dos).` },
      { n: 'P1b', tema: 'm06', tipo: 'practica', enunciado: r`¿Es $\{(1,0,3),(3,1,9)\}$ linealmente independiente?`, resolucion: r`Sí: no son proporcionales (la segunda componente $0$ frente a $1$ lo impide).` },
      { n: 'P2', tema: 'm05', tipo: 'practica', lab: 'producto-vectorial', enunciado: r`Determine $x$ para que $\vec u=(-1,0,x)$, $\vec v=(2,1,3x)$ y $\vec w=(2,-x,1)$ cumplan $(\vec u+\vec v)\cdot(\vec u\times\vec w)=1$.`, resolucion: r`$(\vec u+\vec v)\cdot(\vec u\times\vec w)=[\vec u,\vec u,\vec w]+[\vec v,\vec u,\vec w]=0-[\vec u,\vec v,\vec w]$.

$[\vec u,\vec v,\vec w]=\begin{vmatrix}-1&0&x\\2&1&3x\\2&-x&1\end{vmatrix}=-5x^2-2x-1$, así que la condición es $5x^2+2x+1=1\Rightarrow x(5x+2)=0$.

$x=0$ o $x=-\frac25$.` },
      { n: 'P3', tema: 'm08', tipo: 'practica', enunciado: r`Encuentre la parábola concéntrica con $x^2+y^2+8x-4y+4=0$, de eje focal paralelo al eje $x$, que abre hacia la izquierda y cuyo lado recto mide 6.`, resolucion: r`Centro de la cónica: $(-4,2)$. $(y-2)^2=-6(x+4)$.` },
      { n: 'P4', tema: 'm07', tipo: 'practica', enunciado: r`Dados $R(1,2,3)$ y $S(3,-1,2)$, encuentre el plano que corta perpendicularmente al segmento $RS$ en su punto medio.`, resolucion: r`Normal $\overrightarrow{RS}=(2,-3,-1)$; punto medio $M\left(2,\frac12,\frac52\right)$. $2(x-2)-3\left(y-\frac12\right)-\left(z-\frac52\right)=0\Rightarrow2x-3y-z=0$. (Pasa por el origen.)` },
    ],
  },
  {
    id: 'p2-2022-11-17-t1n', parcial: 2, fecha: '17 de noviembre de 2022', detalle: 'Tema 1, turno noche (en la carpeta, "PT 1-5").',
    items: [
      { n: '1b', tema: 'm06', tipo: 'practica', enunciado: r`Sea $S=\{(a,b,c,d)\in\mathbb R^4: a-2c=0,\ 3d-2c=0\}$. Halle una base y la dimensión.`, resolucion: r`$a=2c$, $d=\frac23c$: $(2c,b,c,\frac23c)=b(0,1,0,0)+c(2,0,1,\frac23)$. Base $\{(0,1,0,0),(6,0,3,2)\}$, $\dim S=2$.` },
      { n: '2', tema: 'm05', tipo: 'practica', lab: 'producto-vectorial', enunciado: r`Dados $\vec u=(m,-2,3)$ y $\vec v=(-1,m,1)$: i) halle $m$ para que sean ortogonales; ii) calcule el área del paralelogramo que determinan.`, resolucion: r`i) $-m-2m+3=0\Rightarrow m=1$. ii) $\vec u\times\vec v=(-5,-4,-1)$, área $\sqrt{42}\approx6{,}48$.` },
      { n: '3', tema: 'm08', tipo: 'practica', lab: 'lugar-geometrico', enunciado: r`Halle la elipse cuyo eje mayor tiene extremos $(-3,5)$ y $(7,5)$, y el menor $(2,2)$ y $(2,8)$.`, resolucion: r`Centro $(2,5)$, $a=5$, $b=3$, $c=4$: $\frac{(x-2)^2}{25}+\frac{(y-5)^2}{9}=1$, focos $(-2,5)$ y $(6,5)$, $e=\frac45$.` },
      { n: '4', tema: 'm07', tipo: 'practica', enunciado: r`Halle la recta contenida en $3x-2y+z=0$, paralela al plano $3x+y+z-8=0$, que pasa por $(1,1,-1)$.`, resolucion: r`Debe ser perpendicular a las dos normales: $(3,-2,1)\times(3,1,1)=(-3,0,9)\sim(1,0,-3)$. $(1,1,-1)$ está en el primer plano. $(x,y,z)=(1,1,-1)+\lambda(1,0,-3)$.` },
    ],
  },
  {
    id: 'p2-2022-11-17-t2n', parcial: 2, fecha: '17 de noviembre de 2022', detalle: 'Tema 2, turno noche.',
    items: [
      { n: '1', tema: 'm06', tipo: 'practica', enunciado: r`Determine $b$ para que $\{(1,1,1,0),(b,1,0,0),(b^2,1,0,0)\}$ sea LI.`, resolucion: r`La tercera componente obliga a $\alpha=0$; queda $\gamma(b^2-b)=0$. LI si $b\notin\{0,1\}$.` },
      { n: '3', tema: 'm07', tipo: 'practica', lab: 'recta-y-plano', enunciado: r`Halle el plano que contiene a $L:(x,y,z)=(1,2,1)+\lambda(0,2,3)$ y al punto $P(0,0,1)$.`, resolucion: r`$\vec N=(0,2,3)\times(P-(1,2,1))=(0,2,3)\times(-1,-2,0)=(6,-3,2)$. $6x-3y+2(z-1)=0\Rightarrow6x-3y+2z-2=0$.` },
    ],
  },
  {
    id: 'p2-2018-11-22-t2', parcial: 2, fecha: '22 de noviembre de 2018', detalle: 'Tema 2, turno mañana. En 2018 el segundo parcial incluía sistemas.',
    items: [
      { n: '1.2', tema: 'm05', tipo: 'teoria', enunciado: r`Sean $\alpha$, $\beta$, $\gamma$ los ángulos directores de $\vec a=(a_1,a_2,a_3)$. Complete: $\cos\alpha=$ …, $\cos\beta=$ …, $\cos\gamma=$ …, y la identidad que los relaciona.`, resolucion: r`$\cos\alpha=\frac{a_1}{|\vec a|}$, $\cos\beta=\frac{a_2}{|\vec a|}$, $\cos\gamma=\frac{a_3}{|\vec a|}$ y $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$.` },
      { n: '2', tema: 'm03', tipo: 'opcion', enunciado: r`Sea $A\in M^{n\times n}$, $A^*$ la transpuesta de su matriz de cofactores, y $|A|\neq0$. Marque la correcta:`, opciones: [r`$A$ es singular, entonces tiene inversa`, r`El rango de $A$ es $n$`, r`$AA^*=I$`, r`$A^{-1}=|A|A^*$`], ok: 1, resolucion: r`$|A|\neq0\iff r(A)=n$. Lo demás falla: no singular (no "singular"), $AA^*=|A|I$ y $A^{-1}=\frac1{|A|}A^*$.` },
      { n: '3', tema: 'm04', tipo: 'practica', lab: 'tres-planos', enunciado: r`Dado $\begin{cases}x-ay+z=1\\x+y=1\\x+z=b\end{cases}$, determine $a$ y $b$ para que sea incompatible, compatible determinado o compatible indeterminado.`, resolucion: r`$|A|=a$. SCD si $a\neq0$. Con $a=0$ la primera y la tercera ecuación tienen los mismos coeficientes: SI si $b\neq1$, SCI si $b=1$.` },
      { n: '4', tema: 'm03', tipo: 'practica', lab: 'gauss-jordan', enunciado: r`Encuentre $A$ sabiendo que $A^{-1}=\begin{pmatrix}2&0&0\\2&2&0\\2&2&2\end{pmatrix}$.`, resolucion: r`$A=(A^{-1})^{-1}=\begin{pmatrix}\frac12&0&0\\-\frac12&\frac12&0\\0&-\frac12&\frac12\end{pmatrix}$ (Gauss-Jordan sobre $(A^{-1}\,|\,I)$).` },
      { n: '5', tema: 'm07', tipo: 'practica', lab: 'rectas-en-r2', enunciado: r`Compruebe analíticamente que $M(-1,1)$, $N(3,3)$ y $P(5,4)$ están en una misma recta.`, resolucion: r`$\overrightarrow{MN}=(4,2)$ y $\overrightarrow{MP}=(6,3)$ son proporcionales: el ángulo entre ellos es $0^\circ$. Recta: $x-2y+3=0$.` },
      { n: '6', tema: 'm07', tipo: 'practica', enunciado: r`Sea $r$ la recta intersección de $6x+4y+3z-12=0$ y $2x+y-2=0$. Represente la porción en el primer octante y escriba una ecuación paramétrica.`, resolucion: r`Director $(-3,6,-2)$; punto $(1,0,2)$. $x=1-3\lambda$, $y=6\lambda$, $z=2-2\lambda$. En el primer octante: $0\le\lambda\le\frac13$, desde $(1,0,2)$ hasta $\left(0,2,\frac43\right)$.` },
    ],
  },
  {
    id: 'rp2-2022-12-01-n', parcial: 2, fecha: '1 de diciembre de 2022', detalle: 'Recuperación, tema 1, turno noche.',
    items: [
      { n: 'T1', tema: 'm07', tipo: 'teoria', enunciado: r`Deduzca las ecuaciones paramétricas y cartesianas de una recta que pasa por $P_0(x_0,y_0,z_0)$ con dirección $\vec A=(a,b,c)$.`, resolucion: r`$P-P_0=\lambda\vec A$; por componentes $x=x_0+\lambda a$, etc.; despejando $\lambda$: $\frac{x-x_0}a=\frac{y-y_0}b=\frac{z-z_0}c$.` },
      { n: 'P1', tema: 'm06', tipo: 'practica', enunciado: r`a) Exprese $\vec v=(a,a-b)$ como combinación lineal de $\vec v_1=(1,1)$ y $\vec v_2=(0,-1)$. b) ¿$B=\{\vec v_1,\vec v_2,\vec v\}$ es LI o LD?`, resolucion: r`a) $\alpha(1,1)+\beta(0,-1)=(\alpha,\alpha-\beta)$: $\vec v=a\vec v_1+b\vec v_2$. b) LD: tres vectores en $\mathbb R^2$ (y además $\vec v$ es combinación de los otros, por a).` },
      { n: 'P2', tema: 'm05', tipo: 'practica', lab: 'producto-vectorial', enunciado: r`Determine $a$ para que $\vec u=(1,-4,-1)$, $\vec v=(0,a^2,1)$ y $\vec w=(1,a-2,0)$ estén en un mismo plano.`, resolucion: r`$[\vec u,\vec v,\vec w]=a^2-a-2=0\Rightarrow a=2$ o $a=-1$.` },
      { n: 'P3', tema: 'm07', tipo: 'practica', enunciado: r`Halle la recta perpendicular a $\vec u=(1,2,-3)$ y $\vec v=(0,-3,1)$ que pasa por $P(-1,2,5)$.`, resolucion: r`$\vec u\times\vec v=(-7,-1,-3)$. $(x,y,z)=(-1,2,5)+\lambda(7,1,3)$.` },
      { n: 'P4', tema: 'm08', tipo: 'practica', lab: 'lugar-geometrico', enunciado: r`Escriba la elipse concéntrica con $x^2+6x+y^2+5=0$, tangente al eje $y$, con eje mayor sobre el eje de las abscisas y $e=\frac{\sqrt5}3$.`, resolucion: r`Centro $(-3,0)$; $a=3$; $c=\sqrt5$; $b^2=4$. $\frac{(x+3)^2}9+\frac{y^2}4=1$.` },
    ],
  },
  {
    id: 'rp2-2018-12-06-t1', parcial: 2, fecha: '6 de diciembre de 2018', detalle: 'Recuperación, tema 1, turno mañana.',
    items: [
      { n: 'T1', tema: 'm04', tipo: 'teoria', enunciado: r`a) Enuncie Rouché-Frobenius y sus consecuencias. b) Defina rango. c) Defina producto mixto. d) Enuncie 3 propiedades del producto mixto.`, resolucion: ROUCHE + r`

Rango: máximo número de filas LI. Producto mixto: $\vec a\cdot(\vec b\times\vec c)$, el determinante de los tres vectores; no cambia por permutación cíclica, cambia de signo al intercambiar dos, se anula si son coplanares.` },
      { n: 'P1a', tema: 'm03', tipo: 'practica', enunciado: r`Sean $A=\begin{pmatrix}3&5\\1&4\end{pmatrix}$ y $B=\begin{pmatrix}4&-6\\2&1\end{pmatrix}$. Resuelva usando inversa $AX-B^{-1}=X$.`, resolucion: r`$(A-I)X=B^{-1}\Rightarrow X=(A-I)^{-1}B^{-1}=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}\cdot\frac1{16}\begin{pmatrix}1&6\\-2&4\end{pmatrix}=\frac1{16}\begin{pmatrix}13&-2\\-5&2\end{pmatrix}$.` },
      { n: 'P1b', tema: 'm04', tipo: 'practica', lab: 'tres-planos', enunciado: r`Clasifique y resuelva por Rouché-Frobenius y Gauss-Jordan: $\begin{cases}x-2y+3z=4\\2x+y-3z=5\\x+3y-6z=1\end{cases}$`, resolucion: r`La tercera fila es la segunda menos la primera (también en los términos independientes): $r(A)=r(A^*)=2<3$, **SCI**.

Con $z=t$: $x=\frac{14}5+\frac35t$, $y=-\frac35+\frac95t$. $(x,y,z)=\left(\frac{14}5,-\frac35,0\right)+t\left(\frac35,\frac95,1\right)$.` },
      { n: 'P1c', tema: 'm03', tipo: 'practica', enunciado: r`Dada $B=\begin{pmatrix}-1&2&1\\5&3&2\\10&6&m\end{pmatrix}$, determine $m$ para que su rango sea 2.`, resolucion: r`$|B|=-13m+52=0\Rightarrow m=4$ (y entonces $F_3=2F_2$).` },
      { n: 'P2a', tema: 'm07', tipo: 'practica', enunciado: r`Dados $\pi_1:2x-y+3z-2=0$, $\pi_2:2x-3y+2=0$ y $r_1:(1,0,0)+\lambda(1,0,1)$, halle la recta paralela a $\pi_2$, perpendicular a $r_1$, que pasa por el punto de $\pi_1$ de abscisa 1 y ordenada 3.`, resolucion: r`Punto $(1,3,1)$. Director $(2,-3,0)\times(1,0,1)=(-3,-2,3)$.` },
      { n: 'P2b', tema: 'm05', tipo: 'practica', enunciado: r`Dados $\vec u=(-x^2,y,3y-2)$ y $\vec v=(x-2,x,y^2)$: i) halle $x$ e $y$ para que sean iguales; ii) si $x=0$ e $y=-1$, calcule $\vec u\cdot\vec v$ y el versor de $\vec u$.`, resolucion: r`i) $-x^2=x-2$ da $x=1$ o $x=-2$; $y=x$; $3y-2=y^2$ da $y=1$ o $y=2$. Lo común: $x=y=1$.

ii) $\vec u=(0,-1,-5)$, $\vec v=(-2,0,1)$: $\vec u\cdot\vec v=-5$; $\hat u=\frac1{\sqrt{26}}(0,-1,-5)$.` },
    ],
  },
  {
    id: 'rp2-2016-t2', parcial: 2, fecha: '2016', detalle: 'Recuperación, tema 2 (la foto no tiene día).',
    items: [
      { n: '1a', tema: 'm03', tipo: 'practica', enunciado: r`Sean $A=\begin{pmatrix}-2&3\\-1&2\end{pmatrix}$, $C=\begin{pmatrix}2&0\\4&-2\end{pmatrix}$ y $B=\begin{pmatrix}-1&-2\\1&1\end{pmatrix}$. Usando inversa, obtenga $X$ tal que $XA=\frac12C+B$.`, resolucion: r`$X=\left(\frac12C+B\right)A^{-1}$ (inversa por derecha). $\frac12C+B=\begin{pmatrix}0&-2\\3&0\end{pmatrix}$; $A^{-1}=A$ (porque $A^2=I$).

$X=\begin{pmatrix}2&-4\\-6&9\end{pmatrix}$.` },
      { n: '1b', tema: 'm04', tipo: 'practica', enunciado: r`Determine $k$ para que $\begin{cases}k^3x+y=0\\x+2y+z=0\\-x+y+z=0\end{cases}$ sea compatible determinado.`, resolucion: r`$|A|=k^3-2\neq0\iff k\neq\sqrt[3]2$.` },
      { n: '1c', tema: 'm04', tipo: 'practica', enunciado: r`Si $x=\dfrac{\begin{vmatrix}0&1&2\\-2&2&-1\\5&3&1\end{vmatrix}}{\begin{vmatrix}1&1&2\\1&2&-1\\0&3&1\end{vmatrix}}$, reconstruya el sistema, clasifíquelo y calcule la solución.`, resolucion: r`Cambió la primera columna: $B=(0,-2,5)$. $\begin{cases}x+y+2z=0\\x+2y-z=-2\\3y+z=5\end{cases}$, $|A|=10$: SCD.

$x=-\frac{35}{10}=-\frac72$, $y=\frac{13}{10}$, $z=\frac{11}{10}$.` },
      { n: '1d', tema: 'm04', tipo: 'practica', lab: 'tres-planos', enunciado: r`Clasifique y resuelva por Gauss-Jordan: $\begin{cases}x+2z=1\\3x-y+3z=2\\-2x+y-z=-1\end{cases}$`, resolucion: r`La tercera fila es $-1$ por (segunda menos primera): $r(A)=r(A^*)=2$, **SCI**. $(x,y,z)=(1,1,0)+t(-2,-3,1)$.` },
      { n: '2a', tema: 'm05', tipo: 'practica', lab: 'vectores-en-el-plano', enunciado: r`Dados $\vec u=(-1,2,-2)$ y $\vec v=(-4,0,-2)$: i) $\vec w$ perpendicular a ambos; ii) $|\vec w|$; iii) $\vec u\cdot\vec v$; iv) el ángulo entre $\vec u$ y $\vec v$; v) el versor de $\vec u$.`, resolucion: r`$\vec w=(-4,6,8)$, $|\vec w|=2\sqrt{29}$, $\vec u\cdot\vec v=8$, $\alpha\approx53{,}4^\circ$, $\hat u=\frac13(-1,2,-2)$.` },
      { n: '2b', tema: 'm07', tipo: 'practica', enunciado: r`Halle la recta que pasa por $P_0(3,4,-2)$ y es paralela a los planos $2x+4y-z=5$ y $x-3y+2z=-1$.`, resolucion: r`$(2,4,-1)\times(1,-3,2)=(5,-5,-10)\sim(1,-1,-2)$. $(x,y,z)=(3,4,-2)+\lambda(1,-1,-2)$.` },
      { n: '2c', tema: 'm07', tipo: 'practica', enunciado: r`Halle el plano por $P_0(4,-3,2)$ perpendicular a $\begin{cases}x-y+2z-3=0\\2x-y-3z=0\end{cases}$.`, resolucion: r`Normal = director de la recta $=(5,7,1)$: $5x+7y+z-1=0$.` },
      { n: '3', tema: 'm06', tipo: 'practica', enunciado: r`¿Es $W=\{(x,y): x=y\}$ subespacio de $\mathbb R^2$?`, resolucion: r`Sí: es la recta $y=x$ por el origen. $(a,a)+(b,b)=(a+b,a+b)$ y $k(a,a)=(ka,ka)$.` },
    ],
  },

  // ——— Integrales ———
  {
    id: 'in-2023-02-28-t2', parcial: 'integral', fecha: '28 de febrero de 2023', detalle: 'Tema 2, turnos mañana y tarde.',
    items: [
      { n: '1', tema: 'm05', tipo: 'practica', lab: 'producto-vectorial', enunciado: r`Sean $\vec u=(x,0,1)$ y $\vec v=(-1,1,2x+5)$ tales que $\vec u\cdot\vec v=2$. Calcule el área del paralelogramo de lados $\vec u$ y $\vec v$.`, resolucion: r`$-x+2x+5=2\Rightarrow x=-3$: $\vec u=(-3,0,1)$, $\vec v=(-1,1,-1)$. $\vec u\times\vec v=(-1,-4,-3)$, área $\sqrt{26}\approx5{,}10$.` },
      { n: '2', tema: 'm07', tipo: 'practica', lab: 'recta-y-plano', enunciado: r`Dadas $r_1:(3,2,5)+\lambda(-1,2,1)$ y $r_2:\frac{x-3}2=\frac y3=z+2$, encuentre el plano paralelo a ambas que contiene a $P_0(-1,0,2)$.`, resolucion: r`$\vec N=(-1,2,1)\times(2,3,1)=(-1,3,-7)$. $x-3y+7z-13=0$.` },
      { n: '3', tema: 'm04', tipo: 'practica', enunciado: r`Determine $m$ y $p$ para que $\begin{cases}3x+4y+z=m\\x+y+2z=1\\2x+y+pz=-1\end{cases}$ admita infinitas soluciones.`, resolucion: r`$|A|=9-p=0\Rightarrow p=9$. Entonces $F_1=5F_2-F_3$ en los coeficientes; para que valga también en los términos independientes, $m=5+1=6$.` },
      { n: '4', tema: 'm06', tipo: 'practica', enunciado: r`Halle $a$ para que $\left\{\begin{pmatrix}1&1\\1&0\end{pmatrix},\begin{pmatrix}a&1\\0&0\end{pmatrix},\begin{pmatrix}a^2&1\\0&0\end{pmatrix}\right\}$ sea LI en $M^{2\times2}$.`, resolucion: r`El elemento $(2,1)$ obliga a que el primer coeficiente sea $0$; queda $\gamma(a^2-a)=0$ con $\beta=-\gamma$. LI si $a\notin\{0,1\}$.` },
      { n: '5', tema: 'm03', tipo: 'practica', enunciado: r`Dadas $A=\begin{pmatrix}1&2\\3&6\end{pmatrix}$ y $C=\begin{pmatrix}0&12\\3&0\end{pmatrix}$, con $r(C)$ el rango de $C$, encuentre $X$ tal que $r(C)A+X=C^{-1}$.`, resolucion: r`$r(C)=2$. $C^{-1}=\begin{pmatrix}0&\frac13\\\frac1{12}&0\end{pmatrix}$. $X=C^{-1}-2A=\begin{pmatrix}-2&-\frac{11}3\\-\frac{71}{12}&-12\end{pmatrix}$.` },
      { n: '6', tema: 'm08', tipo: 'practica', lab: 'ecuacion-general', enunciado: r`Si $9x^2-4y^2-18x-16y+29=0$ es una cónica: a) identifíquela; b) determine todos sus elementos; c) grafíquela.`, resolucion: r`$\frac{(y+2)^2}9-\frac{(x-1)^2}4=1$: hipérbola de eje focal vertical. $C(1,-2)$, $a=3$, $b=2$, $c=\sqrt{13}$, vértices $(1,-5)$ y $(1,1)$, focos $(1,-2\pm\sqrt{13})$, $e=\frac{\sqrt{13}}3$, asíntotas $y+2=\pm\frac32(x-1)$.` },
    ],
  },
  {
    id: 'rin-2023-02-28-t1', parcial: 'integral', fecha: '28 de febrero de 2023', detalle: 'Recuperación integral, tema 1, turno noche.',
    items: [
      { n: '1', tema: 'm03', tipo: 'practica', enunciado: r`Sean $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ y $D=\begin{pmatrix}-3&0\\1&2\end{pmatrix}$. Resuelva usando inversa $X=AX+D$.`, resolucion: r`$(I-A)X=D$. $I-A=\begin{pmatrix}-1&-1\\0&-2\end{pmatrix}$, $(I-A)^{-1}=\begin{pmatrix}-1&\frac12\\0&-\frac12\end{pmatrix}$. $X=\begin{pmatrix}\frac72&1\\-\frac12&-1\end{pmatrix}$.` },
      { n: '2', tema: 'm08', tipo: 'practica', lab: 'ecuacion-general', enunciado: r`a) Identifique $x^2-6x-3y+12=0$, encuentre sus elementos y grafique. b) ¿Cuáles son sus intersecciones con los ejes?`, resolucion: r`$(x-3)^2=3(y-1)$: parábola de vértice $(3,1)$, abre hacia arriba, $2p=3$, foco $\left(3,\frac74\right)$, directriz $y=\frac14$.

b) Eje $y$ ($x=0$): $9=3(y-1)\Rightarrow(0,4)$. Eje $x$ ($y=0$): $(x-3)^2=-3$, sin solución: no lo corta.` },
      { n: '3', tema: 'm05', tipo: 'practica', enunciado: r`Dados $\vec A=2\hat\imath-\hat\jmath+2\hat k$ y $\vec B=3\hat\imath+4\hat\jmath-\hat k$, encuentre $\vec C$ tal que $\vec A\times\vec C=\vec B$ y $\vec A\cdot\vec C=1$.`, resolucion: r`Es posible porque $\vec A\cdot\vec B=0$. Con $\vec C=(x,y,z)$: $x-z=2$, $x+2y=-1$ y $2x-y+2z=1$. $\vec C=(1,-1,-1)$.` },
      { n: '4', tema: 'm04', tipo: 'practica', lab: 'tres-planos', enunciado: r`Establezca, si existe, la intersección de $\pi_1:x-2y+2z-2=0$, $\pi_2:x+z-3=0$ y $\pi_3:x+2z-2=0$.`, resolucion: r`De $\pi_2$ y $\pi_3$: $z=-1$, $x=4$; en $\pi_1$: $y=0$. Los tres planos se cortan en el punto $(4,0,-1)$ ($|A|\neq0$).` },
      { n: '5', tema: 'm06', tipo: 'practica', enunciado: r`Sea $W=\{(x,y,z)\in\mathbb R^3: x=2y-z\}$. ¿Cómo se determina una base? ¿Cuál es su dimensión?`, resolucion: r`Se despeja la variable dependiente y se separan las libres: $(2y-z,y,z)=y(2,1,0)+z(-1,0,1)$. Base $\{(2,1,0),(-1,0,1)\}$, $\dim W=2$.` },
    ],
  },
  {
    id: 'rin-2023-02-28-t2', parcial: 'integral', fecha: '28 de febrero de 2023', detalle: 'Recuperación integral, tema 2, turno noche.',
    items: [
      { n: '1', tema: 'm03', tipo: 'practica', enunciado: r`Usando inversa, determine $X$ tal que $\begin{pmatrix}6&-1\\2&1\end{pmatrix}+\begin{pmatrix}1&3\\1&2\end{pmatrix}X=\begin{pmatrix}4\\1\end{pmatrix}\begin{pmatrix}2\\0\end{pmatrix}^t$.`, resolucion: r`El segundo miembro es $\begin{pmatrix}8&0\\2&0\end{pmatrix}$. $X=\begin{pmatrix}1&3\\1&2\end{pmatrix}^{-1}\begin{pmatrix}2&1\\0&-1\end{pmatrix}=\begin{pmatrix}-2&3\\1&-1\end{pmatrix}\begin{pmatrix}2&1\\0&-1\end{pmatrix}=\begin{pmatrix}-4&-5\\2&2\end{pmatrix}$.` },
      { n: '2', tema: 'm08', tipo: 'practica', enunciado: r`a) Encuentre la parábola cuyo vértice es el punto común de $y-x=0$ y $2x+6y=8$, con foco $(-1,1)$. b) Encuentre sus intersecciones con el eje $x$.`, resolucion: r`Vértice $(1,1)$. El foco está a la izquierda, a distancia $\frac p2=2$: $p=4$ y $(y-1)^2=-8(x-1)$.

b) $y=0$: $1=-8(x-1)\Rightarrow x=\frac78$. Punto $\left(\frac78,0\right)$.` },
      { n: '3', tema: 'm03', tipo: 'practica', enunciado: r`Calcule $a$ para que $A=\begin{pmatrix}a&0&4\\1&0&2\\1&1&a\end{pmatrix}$ tenga rango 1, 2 o 3.`, resolucion: r`$|A|=4-2a$. Rango 3 si $a\neq2$; rango 2 si $a=2$; rango 1 nunca.` },
      { n: '4', tema: 'm07', tipo: 'practica', enunciado: r`a) Determine el plano que pasa por $T(2,-1,-3)$ y es paralelo al plano $YZ$. b) Calcule la distancia del plano al origen.`, resolucion: r`a) $x=2$ (normal $\hat\imath$). b) $d=\frac{|0-2|}1=2$.` },
      { n: '5', tema: 'm06', tipo: 'practica', lab: 'combinacion-lineal', enunciado: r`a) Encuentre el subespacio generado por $\vec v_1=(5,1,4)$, $\vec v_2=(2,0,2)$, $\vec v_3=(4,-2,6)$. b) Dé una base y su dimensión.`, resolucion: r`El rango es 2: $\vec v_3=-2\vec v_1+7\vec v_2$. El generado es el plano $x-y-z=0$, con normal $\vec v_1\times\vec v_2\sim(1,-1,-1)$.

b) Base $\{(5,1,4),(2,0,2)\}$, dimensión 2.` },
    ],
  },
];

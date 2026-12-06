const r = String.raw;

export default {
  intro: r`Una matriz es una tabla de números con **orden** $m\times n$ ($m$ filas, $n$ columnas). Casi todo lo que viene después (determinantes, sistemas, transformaciones) es hacer cuentas con tablas. Lo que más se toma: el **producto**, las **ecuaciones matriciales** y las preguntas de verdadero o falso que juegan con que el producto **no conmuta**.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Definición y matrices particulares',
      texto: r`$$A=(a_{ij})_{m\times n}=\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix}$$

$a_{ij}$ es el **elemento genérico**: el subíndice $i$ dice la fila y $j$ la columna. Dos matrices son **iguales** si tienen el mismo orden y los mismos elementos en las mismas posiciones (así se plantean los ejercicios de "hallar $x$ e $y$ para que sean iguales").

- **Fila** ($1\times n$) y **columna** ($m\times1$). **Nula** $N$: todos ceros.
- **Cuadrada** de orden $n$: $m=n$. Su **diagonal principal** son los $a_{ii}$; la **traza** es su suma.
- **Triangular superior** (ceros debajo de la diagonal) o **inferior** (ceros arriba).
- **Diagonal**: $a_{ij}=0$ si $i\neq j$. **Escalar**: diagonal con todos los $a_{ii}=k$, o sea $kI$. **Identidad** $I_n$: escalar con $k=1$.
- **Transpuesta** $A^t$: se cambian filas por columnas, $(a^t)_{ij}=a_{ji}$. Si $A$ es $m\times n$, $A^t$ es $n\times m$.
- **Simétrica**: $A^t=A$. **Antisimétrica**: $A^t=-A$ (obliga a que la diagonal sea nula).

> Una matriz puede darse por su **ley de formación**: $A=(a_{ij})_{2\times3}$ con $a_{ij}=2i-j$ es $\begin{pmatrix}1&0&-1\\3&2&1\end{pmatrix}$. Se reemplaza $i$ y $j$ posición por posición.`,
    },
    {
      id: 'suma', titulo: 'Suma y producto por un escalar',
      texto: r`Solo se suman matrices **del mismo orden**, elemento a elemento: $A+B=(a_{ij}+b_{ij})$. El producto por un escalar multiplica **todos** los elementos: $kA=(k\,a_{ij})$.

Con estas dos operaciones las matrices $m\times n$ cumplen las mismas propiedades que los vectores: conmutativa y asociativa de la suma, neutro $N$, opuesto $-A$, distributivas $k(A+B)=kA+kB$ y $(k+h)A=kA+hA$, asociativa $k(hA)=(kh)A$, y $1\cdot A=A$. Por eso $(M_{m\times n},+,\mathbb R,\cdot)$ es un **espacio vectorial** (unidad 4).

**Transpuesta**: $(A+B)^t=A^t+B^t$, $(kA)^t=kA^t$, $(A^t)^t=A$ y $(AB)^t=B^tA^t$ (¡se invierte el orden!).`,
    },
    {
      id: 'producto', titulo: 'Producto de matrices',
      texto: r`Si $A$ es $m\times p$ y $B$ es $p\times n$ (las columnas de $A$ coinciden con las filas de $B$), el producto $C=AB$ es $m\times n$ con

$$c_{ij}=\sum_{k=1}^{p}a_{ik}\,b_{kj}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{ip}b_{pj}$$

Es decir: **fila $i$ de $A$ por columna $j$ de $B$**. Un truco para no equivocarse con el orden: se escribe $A_{m\times\boxed{p}}\cdot B_{\boxed{p}\times n}$; los del medio se "cancelan" y quedan los de afuera.

**Propiedades que sí valen**: asociativa $A(BC)=(AB)C$, distributivas $A(B+C)=AB+AC$ y $(A+B)C=AC+BC$, $k(AB)=(kA)B=A(kB)$, y $AI=IA=A$.

**Lo que NO vale** (y se toma en los verdadero o falso):

- **No es conmutativo**: en general $AB\neq BA$; puede que uno exista y el otro no. Si $AB=BA$ se dice que **conmutan**.
- $AB=N$ **no implica** que $A=N$ o $B=N$: $\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=N$.
- No se puede **simplificar**: $AB=AC$ no implica $B=C$ (salvo que $A$ sea inversible).
- $(A+B)^2=A^2+AB+BA+B^2$, que es $A^2+2AB+B^2$ **solo si conmutan**.`,
    },
    {
      id: 'ecuaciones', titulo: 'Ecuaciones matriciales',
      texto: r`Se despeja como en los números **pero respetando el lado** de cada factor, porque el producto no conmuta. Antes de saber invertir (TP 3) se resuelven planteando la incógnita con letras.

### Con incógnita en una suma
$2X-A=B^t\ \Rightarrow\ X=\tfrac12(A+B^t)$. Se suma y se multiplica por escalares sin problema.

### Con incógnita en un producto (sin inversa)
$AX=B$ con $A$ de $2\times2$: se escribe $X=\begin{pmatrix}x&y\\z&w\end{pmatrix}$, se hace el producto y se igualan elementos: queda un sistema.

### Polinomio de una matriz
Si $P(x)=x^2-2x+4$, entonces $P(A)=A^2-2A+4I$: el término independiente se multiplica por $I$ (no se puede sumar un número a una matriz). "A es raíz de $P$" significa $P(A)=N$.

> Error clásico: escribir $X=\frac{B}{A}$. No existe la división de matrices; existe multiplicar por la inversa, del lado correcto: $AX=B\Rightarrow X=A^{-1}B$, pero $XA=B\Rightarrow X=BA^{-1}$.`,
    },
    {
      id: 'particion', titulo: 'Partición de matrices y cadenas de Márkov',
      texto: r`**Partición**: una matriz se puede cortar en bloques con líneas horizontales y verticales, y multiplicar por bloques como si fueran números, siempre que los cortes sean compatibles: $\begin{pmatrix}A_{11}&A_{12}\end{pmatrix}\begin{pmatrix}B_{11}\\B_{21}\end{pmatrix}=A_{11}B_{11}+A_{12}B_{21}$. Sirve para matrices grandes con bloques de ceros o identidades.

**Cadenas de Márkov** (aplicación del producto). Un sistema pasa entre estados con probabilidades fijas. La **matriz de transición** $T$ tiene en $t_{ij}$ la probabilidad de pasar del estado $j$ al $i$; cada **columna suma 1**. Si $X_0$ es el vector de estado inicial (proporciones que suman 1):

$$X_1=TX_0,\qquad X_2=TX_1=T^2X_0,\qquad X_k=T^kX_0$$

Si alguna potencia de $T$ tiene todos sus elementos positivos (matriz **regular**), $X_k$ converge a un **vector estacionario** $\bar X$ que cumple $T\bar X=\bar X$, sin importar de dónde se arranque.`,
    },
  ],
  ejercicios: [
    {
      fuente: '1.er parcial, 4/07/2024, tema 4, práctica 1',
      enunciado: r`Dada $A=\begin{pmatrix}1&3&0\\0&1&3\\3&0&2\end{pmatrix}$, determine $(3I-A)^2$.`,
      pasos: [
        r`$3I-A=\begin{pmatrix}3&0&0\\0&3&0\\0&0&3\end{pmatrix}-A=\begin{pmatrix}2&-3&0\\0&2&-3\\-3&0&1\end{pmatrix}$`,
        r`$(3I-A)^2=(3I-A)(3I-A)$. Fila 1 por columnas: $2\cdot2+(-3)\cdot0+0\cdot(-3)=4$; $2(-3)+(-3)2+0=-12$; $0+(-3)(-3)+0=9$.`,
        r`Repitiendo con las filas 2 y 3: $\begin{pmatrix}4&-12&9\\9&4&-9\\-9&9&1\end{pmatrix}$`,
      ],
      respuesta: r`$(3I-A)^2=\begin{pmatrix}4&-12&9\\9&4&-9\\-9&9&1\end{pmatrix}$. No se puede hacer $9I-6A+A^2$ "porque sí": acá vale porque $I$ conmuta con todo.`,
      lab: 'producto-de-matrices',
    },
    {
      fuente: 'Recuperatorio del 1.er parcial, 1/12/2022, práctica 2 b',
      enunciado: r`Halle $x$ e $y$ para que $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ satisfaga $A^2+xA+yI=N$.`,
      pasos: [
        r`$A^2=\begin{pmatrix}1\cdot1+2\cdot2&1\cdot2+2\cdot1\\2\cdot1+1\cdot2&2\cdot2+1\cdot1\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix}$`,
        r`$A^2+xA+yI=\begin{pmatrix}5+x+y&4+2x\\4+2x&5+x+y\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$`,
        r`De $4+2x=0$ sale $x=-2$; de $5+x+y=0$, $y=-3$.`,
      ],
      respuesta: r`$x=-2$, $y=-3$: $A$ es raíz de $t^2-2t-3$.`,
    },
    {
      fuente: '1.er parcial, 5/07/2018, tema 2, práctica 2',
      enunciado: r`a) Dada $A=\begin{pmatrix}5&2\\0&k\end{pmatrix}$, determine $k$ para que $A$ sea solución de $X^2-7X+10I=N$. b) ¿Es $M=(m_{ij})_{2\times1}$, con $m_{ij}=i^2-3j$, solución de $A+X\cdot B=N$, siendo $A=\begin{pmatrix}4&0&8\\-2&0&-4\end{pmatrix}$ y $B=(2\ \ 0\ \ 4)$?`,
      pasos: [
        r`**a)** $A^2=\begin{pmatrix}25&10+2k\\0&k^2\end{pmatrix}$, así que $A^2-7A+10I=\begin{pmatrix}0&2k-4\\0&k^2-7k+10\end{pmatrix}$.`,
        r`Ambos elementos deben anularse: $2k-4=0\Rightarrow k=2$, y $k=2$ también cumple $k^2-7k+10=4-14+10=0$.`,
        r`**b)** $m_{11}=1-3=-2$, $m_{21}=4-3=1$: $M=\begin{pmatrix}-2\\1\end{pmatrix}$. Es $2\times1$ y $B$ es $1\times3$: $MB$ es $2\times3$, como $A$.`,
        r`$MB=\begin{pmatrix}-4&0&-8\\2&0&4\end{pmatrix}$ y $A+MB=N$. Sí es solución.`,
      ],
      respuesta: r`a) $k=2$ (la otra raíz de $k^2-7k+10$, $k=5$, no anula $2k-4$). b) Sí.`,
    },
    {
      fuente: 'Recuperatorio del 1.er parcial, 1/12/2022, práctica 2 a',
      enunciado: r`Dadas $C=\begin{pmatrix}-1&0&1&-2\\4&-3&3&0\end{pmatrix}$ y $B=\begin{pmatrix}-2&3\\0&-1\\1&5\end{pmatrix}$, calcule $C^t\cdot B^t$.`,
      pasos: [
        r`Órdenes: $C^t$ es $4\times2$ y $B^t$ es $2\times3$: el producto existe y es $4\times3$.`,
        r`Atajo: $C^tB^t=(BC)^t$. Pero hacerlo directo es igual de largo: fila 1 de $C^t$ es $(-1,4)$, columnas de $B^t$ son $(-2,3)$, $(0,-1)$, $(1,5)$: $2+12=14$, $0-4=-4$, $-1+20=19$.`,
      ],
      respuesta: r`$C^tB^t=\begin{pmatrix}14&-4&19\\-9&3&-15\\7&-3&16\\4&0&-2\end{pmatrix}$`,
      lab: 'producto-de-matrices',
    },
    {
      fuente: 'Recuperatorio del 1.er parcial, 1/12/2022 (noche), práctica 2',
      enunciado: r`Si $A=\begin{pmatrix}2&0&1\\0&2&0\\1&0&2\end{pmatrix}$ y $P(x)=x^2-2x+4$, calcule $P(A)$.`,
      pasos: [
        r`$A^2=\begin{pmatrix}5&0&4\\0&4&0\\4&0&5\end{pmatrix}$`,
        r`$P(A)=A^2-2A+4I=\begin{pmatrix}5-4+4&0&4-2\\0&4-4+4&0\\4-2&0&5-4+4\end{pmatrix}$ (el 4 va multiplicado por $I$).`,
      ],
      respuesta: r`$P(A)=\begin{pmatrix}5&0&2\\0&4&0\\2&0&5\end{pmatrix}$ y, para la parte ii), $|P(A)|=84$.`,
    },
    {
      fuente: '1.er parcial, 5/07/2018 (noche), teoría 2 a',
      enunciado: r`Verdadero o falso: las matrices $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ y $B=\begin{pmatrix}1&-3\\m-1&1\end{pmatrix}$ conmutan para todo $m\in\mathbb R$.`,
      pasos: [
        r`$AB=\begin{pmatrix}m-1&1\\-1&3\end{pmatrix}$ y $BA=\begin{pmatrix}3&1\\-1&m-1\end{pmatrix}$.`,
        r`Son iguales solo si $m-1=3$, o sea $m=4$.`,
      ],
      respuesta: r`**Falso**: conmutan únicamente para $m=4$.`,
    },
  ],
  preguntas: [
    { id: 'm01-q1', p: r`$A$ es $3\times2$ y $B$ es $2\times3$. ¿Cuál de estas afirmaciones es correcta?`, opciones: [r`$AB$ y $BA$ existen y son del mismo orden`, r`$AB$ es $3\times3$ y $BA$ es $2\times2$`, r`Solo existe $AB$`, r`$AB=BA$ porque ambos existen`], ok: 1, por: r`$A_{3\times\boxed2}B_{\boxed2\times3}$ da $3\times3$; $B_{2\times\boxed3}A_{\boxed3\times2}$ da $2\times2$. Existen los dos y ni siquiera tienen el mismo tamaño.` },
    { id: 'm01-q2', p: r`Si $AB=N$ con $A\neq N$, ¿qué se puede asegurar?`, opciones: [r`Que $B=N$, por cancelación`, r`Nada sobre $B$: puede ser no nula`, r`Que también $BA=N$`, r`Que $A$ no es inversible y $B$ sí`], ok: 1, por: r`Las matrices tienen **divisores de cero**: $\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=N$. Tampoco se puede asegurar $BA=N$.` },
    { id: 'm01-q3', p: r`¿Cuál es el desarrollo correcto de $(A+B)^2$ para matrices cuadradas cualesquiera?`, opciones: [r`$A^2+2AB+B^2$`, r`$A^2+B^2$`, r`$A^2+AB+BA+B^2$`, r`$A^2+2BA+B^2$`], ok: 2, por: r`$(A+B)(A+B)=A^2+AB+BA+B^2$. Solo si conmutan se juntan en $2AB$.` },
    { id: 'm01-q4', p: r`$A$ es antisimétrica de orden 3. ¿Cuánto vale su traza?`, opciones: [r`Depende de $A$`, r`$0$`, r`$3$`, r`No está definida`], ok: 1, por: r`$A^t=-A$ obliga a $a_{ii}=-a_{ii}$, o sea $a_{ii}=0$: la diagonal es nula y la traza también.` },
    { id: 'm01-q5', p: r`Para cualquier matriz $A$ de orden $m\times n$, el producto $A\cdot A^t$ es:`, opciones: [r`Siempre simétrica de orden $m$`, r`Siempre la identidad`, r`Simétrica solo si $A$ es cuadrada`, r`De orden $n\times n$`], ok: 0, por: r`$(AA^t)^t=(A^t)^tA^t=AA^t$. Es simétrica siempre, y de orden $m\times m$. Es la demostración que pidieron en el final del 3/12/2026.` },
    { id: 'm01-q6', p: r`$X$ cumple $XA=B$ y $A$ es inversible. ¿Cuál es $X$?`, opciones: [r`$A^{-1}B$`, r`$BA^{-1}$`, r`$B/A$`, r`$A^{-1}B^{-1}$`], ok: 1, por: r`Se multiplica a la **derecha** por $A^{-1}$ en ambos miembros: $XAA^{-1}=BA^{-1}$. Del lado izquierdo sería $A^{-1}XA$, que no despeja nada.` },
    { id: 'm01-q7', p: r`En una matriz de transición de Márkov (con la convención de la cátedra, $X_{k+1}=TX_k$), ¿qué suma 1?`, opciones: [r`Cada fila`, r`La diagonal`, r`Cada columna`, r`Todos los elementos juntos`], ok: 2, por: r`La columna $j$ reparte el estado $j$ entre todos los destinos: sus probabilidades suman 1. Si la convención fuera $X_{k+1}=X_kT$ con vectores fila, serían las filas.` },
    { id: 'm01-q8', p: r`$A=(a_{ij})_{2\times2}$ con $a_{ij}=2i-j$. ¿Cuál es $A$?`, opciones: [r`$\begin{pmatrix}1&0\\3&2\end{pmatrix}$`, r`$\begin{pmatrix}1&3\\0&2\end{pmatrix}$`, r`$\begin{pmatrix}1&2\\3&4\end{pmatrix}$`, r`$\begin{pmatrix}0&-1\\2&1\end{pmatrix}$`], ok: 0, por: r`$a_{11}=1$, $a_{12}=2-2=0$, $a_{21}=4-1=3$, $a_{22}=2$. La segunda opción es la transpuesta: pasa por confundir $i$ con $j$.` },
  ],
};

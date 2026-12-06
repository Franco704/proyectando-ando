const r = String.raw;

export default {
  intro: r`Las **operaciones elementales** sobre filas permiten simplificar una matriz sin perder información. Con ellas se calcula el **rango** (cuánta información independiente tiene la matriz) y la **inversa** (por Gauss-Jordan). Las ecuaciones matriciales "usando matriz inversa" están en todos los parciales.`,
  teoria: [
    {
      id: 'operaciones', titulo: 'Operaciones elementales y matrices equivalentes',
      texto: r`Sobre las filas de $A\in M_{m\times n}$ se definen tres operaciones elementales:

1. **Permutar** dos filas: $F_i\leftrightarrow F_j$.
2. **Multiplicar** una fila por un escalar $k\neq0$: $F_i\leftarrow kF_i$.
3. **Sumar** a una fila otra multiplicada por un escalar: $F_i\leftarrow F_i+kF_j$.

$B$ es **equivalente por filas** a $A$ ($B\sim A$) si se obtiene de $A$ con un número finito de operaciones elementales. Matrices equivalentes tienen **el mismo orden y el mismo rango** (pero en general distinto determinante).

> En el $k\neq0$ está la trampa: multiplicar una fila por $0$ borra información y no se puede deshacer, por eso no es elemental.`,
    },
    {
      id: 'rango', titulo: 'Rango de una matriz',
      texto: r`**Definición de la cátedra**: el rango $r(A)$ es el **máximo número de vectores canónicos columna distintos** que pueden obtenerse aplicando operaciones elementales sobre las filas de $A$. Equivale a:

- la cantidad de **filas no nulas** de una forma escalonada de $A$;
- el máximo número de filas (o de columnas) **linealmente independientes**;
- el orden del mayor **menor no nulo** (rango por determinantes).

**Propiedades** (piden dos en los finales):

- $r(A)\le\min(m,n)$. Una matriz $3\times2$ tiene rango $2$ como mucho.
- $r(A)=r(A^t)$.
- $r(A)=0$ si y solo si $A=N$.
- Si $A\sim B$, entonces $r(A)=r(B)$.
- Si $A$ es cuadrada de orden $n$: $r(A)=n\iff|A|\neq0\iff A$ es inversible $\iff A\sim I_n$.
- $r(AB)\le\min(r(A),r(B))$.

**Rango por determinantes**: se busca el menor de mayor orden con determinante no nulo. Se puede **descartar** una fila si es **combinación lineal** de las otras (por ejemplo, múltiplo de otra), porque no aporta al rango. Lo contrario es falso: no se descarta una fila por **no** ser múltiplo.`,
    },
    {
      id: 'inversa', titulo: 'Matriz inversa',
      texto: r`$A$ cuadrada de orden $n$ es **inversible** si existe $B$ del mismo orden con $AB=BA=I$. Esa $B$ se escribe $A^{-1}$. Si no existe, $A$ es **singular**.

**Teorema de unicidad** (piden enunciarlo y demostrarlo): *si $A$ es inversible, su inversa es única*.

> Demostración. Supongamos que $B$ y $C$ son inversas de $A$: $AB=BA=I$ y $AC=CA=I$. Entonces $B=BI=B(AC)=(BA)C=IC=C$. Se usó solo la asociatividad del producto y el neutro $I$.

**Condición de existencia**: $A$ es inversible $\iff|A|\neq0\iff r(A)=n$.

**Propiedades** (sean $A$ y $B$ inversibles de orden $n$ y $k\neq0$):

1. $(A^{-1})^{-1}=A$
2. $(AB)^{-1}=B^{-1}A^{-1}$ (se invierte el orden, como en la transpuesta)
3. $(A^t)^{-1}=(A^{-1})^t$
4. $(kA)^{-1}=\frac1kA^{-1}$
5. $|A^{-1}|=\frac1{|A|}$`,
    },
    {
      id: 'calculo', titulo: 'Cómo calcular la inversa',
      texto: r`### Por Gauss-Jordan
Se escribe la matriz ampliada $(A\,|\,I)$ y con operaciones elementales sobre filas se lleva la parte izquierda a la identidad. Lo que queda a la derecha es $A^{-1}$:

$$(A\,|\,I)\ \longrightarrow\ (I\,|\,A^{-1})$$

Si en el camino aparece una fila nula a la izquierda, $r(A)<n$ y $A$ no tiene inversa.

### Por la adjunta
$$A^{-1}=\frac{1}{|A|}\,\operatorname{adj}(A)=\frac{1}{|A|}\,(C_{ij})^t$$

donde $(C_{ij})$ es la matriz de cofactores. En $2\times2$ queda la fórmula para memorizar:

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$

(se **intercambian** los de la diagonal y se **cambia el signo** de los otros dos).

> Para recordar: $A\cdot\operatorname{adj}(A)=|A|\,I$, no $I$. Un parcial de 2018 daba como opción "$A\cdot A^*=I$" para tentar.`,
    },
    {
      id: 'ecuaciones', titulo: 'Ecuaciones matriciales con inversa',
      texto: r`La receta: **agrupar** los términos con $X$ en un miembro, **sacar factor común** respetando el lado y **multiplicar por la inversa** del mismo lado.

- $AX=B\Rightarrow X=A^{-1}B$ (inversa por izquierda).
- $XA=B\Rightarrow X=BA^{-1}$ (inversa por derecha).
- $AX=B+X\Rightarrow AX-X=B\Rightarrow(A-I)X=B\Rightarrow X=(A-I)^{-1}B$. El factor común de $X$ es $I$, no $1$: escribir $(A-1)X$ es un error.
- $X=BX-A^t\Rightarrow(I-B)X=-A^t\Rightarrow X=-(I-B)^{-1}A^t$.
- Con transpuestas: $AX^t+B=B^t\Rightarrow X^t=A^{-1}(B^t-B)\Rightarrow X=\left[A^{-1}(B^t-B)\right]^t$.

Antes de invertir hay que **verificar que el determinante no es cero** y, al terminar, conviene comprobar con el producto.`,
    },
  ],
  ejercicios: [
    {
      fuente: '1.er parcial, 4/07/2024, tema 4, práctica 3',
      enunciado: r`Si $A=\begin{pmatrix}-3&-3\\2&1\end{pmatrix}$, $B=\begin{pmatrix}6\\2\end{pmatrix}$ y $C=(2\ \ -2)$, resuelva $AX=I-BC$ utilizando matriz inversa.`,
      pasos: [
        r`$BC$ es $2\times1$ por $1\times2$: da $2\times2$. $BC=\begin{pmatrix}12&-12\\4&-4\end{pmatrix}$ e $I-BC=\begin{pmatrix}-11&12\\-4&5\end{pmatrix}$.`,
        r`$|A|=-3-(-6)=3\neq0$: existe la inversa. $A^{-1}=\frac13\begin{pmatrix}1&3\\-2&-3\end{pmatrix}=\begin{pmatrix}\frac13&1\\-\frac23&-1\end{pmatrix}$.`,
        r`$X=A^{-1}(I-BC)=\begin{pmatrix}\frac13&1\\-\frac23&-1\end{pmatrix}\begin{pmatrix}-11&12\\-4&5\end{pmatrix}$`,
      ],
      respuesta: r`$X=\begin{pmatrix}-\frac{23}3&9\\\frac{34}3&-13\end{pmatrix}$`,
      lab: 'gauss-jordan',
    },
    {
      fuente: 'Recuperación del 2.º parcial, 6/12/2018, práctica 1 a',
      enunciado: r`Sean $A=\begin{pmatrix}3&5\\1&4\end{pmatrix}$ y $B=\begin{pmatrix}4&-6\\2&1\end{pmatrix}$. Resuelva usando inversa $AX-B^{-1}=X$.`,
      pasos: [
        r`$AX-X=B^{-1}\Rightarrow(A-I)X=B^{-1}\Rightarrow X=(A-I)^{-1}B^{-1}$.`,
        r`$A-I=\begin{pmatrix}2&5\\1&3\end{pmatrix}$, $|A-I|=1$, $(A-I)^{-1}=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}$.`,
        r`$|B|=4+12=16$, $B^{-1}=\frac1{16}\begin{pmatrix}1&6\\-2&4\end{pmatrix}$.`,
        r`$X=\frac1{16}\begin{pmatrix}3&-5\\-1&2\end{pmatrix}\begin{pmatrix}1&6\\-2&4\end{pmatrix}=\frac1{16}\begin{pmatrix}13&-2\\-5&2\end{pmatrix}$`,
      ],
      respuesta: r`$X=\frac1{16}\begin{pmatrix}13&-2\\-5&2\end{pmatrix}$`,
    },
    {
      fuente: 'Integral, 23/02/2017, tema 2, ejercicio 2 b',
      enunciado: r`Dada $A=\begin{pmatrix}1&0&2\\0&2&1\\1&1&0\end{pmatrix}$, calcule la inversa de $(A-2I)$ por Gauss-Jordan.`,
      pasos: [
        r`$A-2I=\begin{pmatrix}-1&0&2\\0&0&1\\1&1&-2\end{pmatrix}$. Se arma $(A-2I\,|\,I)$.`,
        r`$F_3\leftarrow F_3+F_1$: $(0,1,0\,|\,1,0,1)$. $F_2\leftrightarrow F_3$ para tener pivote en la diagonal.`,
        r`$F_1\leftarrow F_1-2F_3$ (la fila 3 ahora es $(0,0,1\,|\,0,1,0)$): $(-1,0,0\,|\,1,-2,0)$, y $F_1\leftarrow-F_1$.`,
      ],
      respuesta: r`$(A-2I)^{-1}=\begin{pmatrix}-1&2&0\\1&0&1\\0&1&0\end{pmatrix}$. Comprobación: $(A-2I)(A-2I)^{-1}=I$.`,
      lab: 'gauss-jordan',
    },
    {
      fuente: 'Recuperación del 2.º parcial, 6/12/2018, práctica 1 c',
      enunciado: r`Dada $B=\begin{pmatrix}-1&2&1\\5&3&2\\10&6&m\end{pmatrix}$, determine $m$ para que su rango sea 2.`,
      pasos: [
        r`Las dos primeras filas no son proporcionales, así que $r(B)\ge2$. Para que no sea 3, $|B|=0$.`,
        r`$|B|=-1(3m-12)-2(5m-20)+1(30-30)=-13m+52$.`,
        r`$-13m+52=0\Rightarrow m=4$. Se ve también que con $m=4$, $F_3=2F_2$.`,
      ],
      respuesta: r`$m=4$.`,
    },
    {
      fuente: 'Recuperación integral, 28/02/2023 (noche), tema 2, ejercicio 3',
      enunciado: r`Calcule el valor de $a$ para que $A=\begin{pmatrix}a&0&4\\1&0&2\\1&1&a\end{pmatrix}$ tenga rango 1, 2 o 3.`,
      pasos: [
        r`$|A|$ desarrollando por la columna 2 (un solo no nulo, $a_{32}=1$): $|A|=1\cdot(-1)^{3+2}\begin{vmatrix}a&4\\1&2\end{vmatrix}=-(2a-4)=4-2a$.`,
        r`Si $a\neq2$: $|A|\neq0$ y $r(A)=3$.`,
        r`Si $a=2$: las filas $(1,0,2)$ y $(1,1,2)$ no son proporcionales, así que $r(A)=2$.`,
        r`Rango 1 es **imposible** para cualquier $a$: esas dos filas nunca son proporcionales.`,
      ],
      respuesta: r`$r=3$ si $a\neq2$; $r=2$ si $a=2$; nunca $r=1$.`,
    },
    {
      fuente: '1.er parcial, 4/07/2019, tema 2, ejercicio II',
      enunciado: r`Si $A$, $B$ y $C$ son inversibles de $n\times n$, ¿tiene solución $C^{-1}(A+X^T)B^{-1}=I_n$? Si es así, encuéntrela.`,
      pasos: [
        r`Se multiplica a izquierda por $C$ y a derecha por $B$: $A+X^T=CB$.`,
        r`$X^T=CB-A\Rightarrow X=(CB-A)^T=B^TC^T-A^T$.`,
      ],
      respuesta: r`Sí, y es única: $X=B^TC^T-A^T$.`,
    },
  ],
  preguntas: [
    { id: 'm03-q1', p: r`$A$ es $4\times6$. ¿Cuál es el máximo rango posible?`, opciones: [r`$6$`, r`$4$`, r`$24$`, r`$10$`], ok: 1, por: r`$r(A)\le\min(4,6)=4$: no puede haber más filas independientes que filas.` },
    { id: 'm03-q2', p: r`Si $A\sim I_n$ (equivalente a la identidad), entonces:`, opciones: [r`$A=I_n$, por ser equivalentes`, r`$|A|=1$, como el de $I_n$`, r`$r(A)=n$ y $A$ es inversible`, r`$A$ es simétrica y diagonal`], ok: 2, por: r`Equivalencia conserva el rango, no el determinante: $\begin{pmatrix}2&0\\0&3\end{pmatrix}\sim I$ y tiene determinante $6$.` },
    { id: 'm03-q3', p: r`¿Cuál es $(AB)^{-1}$ si $A$ y $B$ son inversibles?`, opciones: [r`$A^{-1}B^{-1}$`, r`$B^{-1}A^{-1}$`, r`$\frac1{AB}$`, r`$A^{-1}+B^{-1}$`], ok: 1, por: r`$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I$. Con $A=\begin{pmatrix}2&2\\3&4\end{pmatrix}$ y $B=\begin{pmatrix}2&0\\3&4\end{pmatrix}$ se ve que $A^{-1}B^{-1}$ da otra cosa.` },
    { id: 'm03-q4', p: r`$A\in M_{2\times1}$ y $B\in M_{1\times2}$. La matriz $AB$:`, opciones: [r`Es inversible siempre que $A$ y $B$ no sean nulas`, r`Nunca es inversible`, r`Es inversible si $BA\neq0$`, r`No existe`], ok: 1, por: r`$AB$ es $2\times2$ pero $r(AB)\le r(A)\le1<2$. Sus filas son proporcionales y $|AB|=0$ siempre. Pregunta de final repetida.` },
    { id: 'm03-q5', p: r`Para despejar $X$ de $AX=B+X$, el paso correcto es:`, opciones: [r`$(A-1)X=B$`, r`$X(A-I)=B$`, r`$(A-I)X=B$`, r`$X=B/(A-1)$`], ok: 2, por: r`$AX-X=AX-IX=(A-I)X$. El factor común va a la izquierda porque $X$ estaba a la derecha de $A$, y lo que se resta es $I$, no el número 1.` },
    { id: 'm03-q6', p: r`$A$ es inversible de orden $m$. ¿Cuánto vale $r(A\cdot A^{-1})$?`, opciones: [r`$1$`, r`$m$`, r`Menos que $m$`, r`Depende de $A$`], ok: 1, por: r`$AA^{-1}=I_m$, que tiene rango $m$. Varios finales lo dan como verdadero o falso disfrazado: "$r(AA^{-1})<n$" es falso.` },
    { id: 'm03-q7', p: r`Al aplicar Gauss-Jordan a $(A\,|\,I)$ aparece una fila $(0\ 0\ 0\,|\,1\ {-2}\ 1)$. Eso significa que:`, opciones: [r`Hay un error de cuentas, porque la derecha no puede tener números`, r`$A$ no es inversible`, r`$A^{-1}$ tiene esa fila`, r`$r(A)=3$`], ok: 1, por: r`La parte izquierda nunca va a llegar a $I$: $r(A)<n$. La parte derecha no se anula porque $I$ tiene rango completo; no es un error.` },
    { id: 'm03-q8', p: r`Para calcular el rango por determinantes, ¿cuándo se puede descartar una fila?`, opciones: [r`Cuando no es múltiplo de ninguna otra`, r`Cuando es combinación lineal de las demás`, r`Cuando tiene algún cero`, r`Nunca`], ok: 1, por: r`Una fila combinación lineal de otras no aporta rango. El recuperatorio de 2022 lo daba al revés ("si no es múltiplo") para que lo marquen como verdadero.` },
  ],
};

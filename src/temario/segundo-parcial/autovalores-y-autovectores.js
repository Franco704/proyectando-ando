const r = String.raw;

// shortcut: igual que la unidad 8, escrita sin material de la cátedra. Reemplazar ejercicios si aparece el TP.
export default {
  aviso: 'Esta unidad está en el programa 2026, pero en el material recopilado no hay apuntes, práctico ni ejercicios de examen. Está escrita con la bibliografía general de la materia.',
  intro: r`Casi todos los vectores cambian de dirección cuando se les aplica una matriz. Los **autovectores** son los que no: la matriz solo los **estira o encoge** por un factor, el **autovalor**. Encontrarlos permite escribir la matriz en su forma más simple (**diagonal**), calcular potencias $A^n$ sin multiplicar $n$ veces y entender a largo plazo una cadena de Márkov.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Definición',
      texto: r`Sea $A$ cuadrada de orden $n$. Un número $\lambda$ es un **autovalor** (valor propio, valor característico) de $A$ si existe un vector $\vec v\neq\vec0$ tal que

$$A\vec v=\lambda\vec v$$

Ese $\vec v$ es un **autovector** (vector propio) asociado a $\lambda$. **El vector nulo nunca es autovector** (cumpliría $A\vec0=\lambda\vec0$ para todo $\lambda$), pero el autovalor **sí puede ser 0**.

**Geometría**: $\vec v$ y $A\vec v$ están sobre la misma recta por el origen. Si $\lambda>1$ la estira, si $0<\lambda<1$ la encoge, si $\lambda<0$ además invierte el sentido, y si $\lambda=0$ la aplasta en $\vec0$.

Si $\vec v$ es autovector, también lo es $k\vec v$ ($k\neq0$): los autovectores de un mismo $\lambda$, junto con $\vec0$, forman un subespacio, el **autoespacio** $E_\lambda$.`,
    },
    {
      id: 'calculo', titulo: 'Polinomio característico y procedimiento',
      texto: r`$A\vec v=\lambda\vec v\iff(A-\lambda I)\vec v=\vec0$. Es un sistema **homogéneo**, y para que tenga soluciones no triviales tiene que ser $|A-\lambda I|=0$ (Rouché).

- **Polinomio característico**: $p(\lambda)=|A-\lambda I|$, de grado $n$.
- **Ecuación característica**: $|A-\lambda I|=0$. Sus raíces son los autovalores.

**Procedimiento**:

1. Calcular $|A-\lambda I|$ y resolver la ecuación característica.
2. Para cada autovalor $\lambda_i$, resolver $(A-\lambda_iI)\vec v=\vec0$ (es SCI por construcción) y dar una base del autoespacio.

**Ejemplo**: $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. $|A-\lambda I|=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)$.

- $\lambda=5$: $\begin{pmatrix}-1&1\\2&-2\end{pmatrix}\vec v=\vec0\Rightarrow\vec v=(1,1)$.
- $\lambda=2$: $\begin{pmatrix}2&1\\2&1\end{pmatrix}\vec v=\vec0\Rightarrow\vec v=(1,-2)$.

Control: $A(1,1)^t=(5,5)^t$ y $A(1,-2)^t=(2,-4)^t$. ✓

**Propiedades útiles para controlar**:

- La **suma** de los autovalores es la **traza**; el **producto** es el **determinante**. ($2+5=7=4+3$; $2\cdot5=10=|A|$.)
- $A$ es singular $\iff0$ es autovalor.
- En una matriz **triangular** (o diagonal), los autovalores son los elementos de la diagonal.
- $A$ y $A^t$ tienen los mismos autovalores. Si $\lambda$ es autovalor de $A$ inversible, $\frac1\lambda$ lo es de $A^{-1}$, y $\lambda^k$ lo es de $A^k$.
- Autovectores de autovalores **distintos** son LI.
- Si $A$ es **simétrica**, sus autovalores son reales y los autovectores de autovalores distintos son **ortogonales**.`,
    },
    {
      id: 'diagonalizacion', titulo: 'Matrices semejantes y diagonalización',
      texto: r`$A$ y $B$ son **semejantes** si existe $P$ inversible con $B=P^{-1}AP$. Las matrices semejantes tienen el mismo polinomio característico (y por eso los mismos autovalores, traza, determinante y rango): representan la misma transformación lineal en otra base.

$A$ es **diagonalizable** si es semejante a una matriz diagonal $D$:

$$P^{-1}AP=D\qquad\Longleftrightarrow\qquad A=PDP^{-1}$$

**Cómo**: las columnas de $P$ son autovectores LI y la diagonal de $D$ tiene los autovalores **en el mismo orden**. En el ejemplo, $P=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$, $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$.

**Criterio**: $A$ de orden $n$ es diagonalizable $\iff$ tiene $n$ autovectores LI. En particular:

- Si tiene **$n$ autovalores distintos**, es diagonalizable (condición suficiente, no necesaria).
- Si un autovalor es raíz **múltiple**, hay que verificar que su autoespacio tenga dimensión igual a la multiplicidad. $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ tiene $\lambda=2$ doble, pero $E_2$ tiene dimensión 1: **no** es diagonalizable.
- Toda matriz **simétrica** real es diagonalizable.

**Aplicación: potencias**. $A^k=PD^kP^{-1}$, y $D^k$ es elevar cada elemento de la diagonal. **Márkov**: el vector estacionario es el autovector de autovalor $1$ de la matriz de transición, normalizado para que sume 1.`,
    },
  ],
  ejercicios: [
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`Halle autovalores y autovectores de $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ y diagonalícela.`,
      pasos: [
        r`$|A-\lambda I|=(2-\lambda)^2-1=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)$.`,
        r`$\lambda=3$: $\begin{pmatrix}-1&1\\1&-1\end{pmatrix}\vec v=\vec0\Rightarrow\vec v=(1,1)$. $\lambda=1$: $\begin{pmatrix}1&1\\1&1\end{pmatrix}\vec v=\vec0\Rightarrow\vec v=(1,-1)$.`,
        r`Como $A$ es simétrica, los autovectores son ortogonales: $(1,1)\cdot(1,-1)=0$.`,
      ],
      respuesta: r`$P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.`,
      lab: 'autovectores',
    },
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`¿Es diagonalizable $A=\begin{pmatrix}1&0&0\\0&2&1\\0&0&3\end{pmatrix}$?`,
      pasos: [
        r`Es triangular superior: los autovalores son $1$, $2$ y $3$, la diagonal.`,
        r`Tres autovalores distintos en una matriz de orden 3: hay tres autovectores LI.`,
      ],
      respuesta: r`Sí. No hace falta calcular los autovectores para saberlo.`,
    },
    {
      fuente: 'Ejercicio de la bibliografía',
      enunciado: r`Muestre que $A=\begin{pmatrix}3&1\\0&3\end{pmatrix}$ no es diagonalizable.`,
      pasos: [
        r`$\lambda=3$ con multiplicidad 2.`,
        r`$(A-3I)\vec v=\begin{pmatrix}0&1\\0&0\end{pmatrix}\vec v=\vec0\Rightarrow v_2=0$. $E_3=\{t(1,0)\}$ tiene dimensión 1.`,
      ],
      respuesta: r`Solo hay un autovector LI y harían falta 2. No es diagonalizable.`,
      lab: 'autovectores',
    },
    {
      fuente: 'Ejercicio de la bibliografía (aplicación a Márkov)',
      enunciado: r`Un estudiante que hoy estudia mañana estudia con probabilidad $0{,}8$; uno que hoy no estudia, mañana estudia con probabilidad $0{,}3$. ¿Qué proporción de días estudia a largo plazo?`,
      pasos: [
        r`$T=\begin{pmatrix}0{,}8&0{,}3\\0{,}2&0{,}7\end{pmatrix}$ (columnas: estado de hoy; cada una suma 1).`,
        r`Autovector de $\lambda=1$: $(T-I)\vec v=\begin{pmatrix}-0{,}2&0{,}3\\0{,}2&-0{,}3\end{pmatrix}\vec v=\vec0\Rightarrow0{,}2v_1=0{,}3v_2\Rightarrow\vec v=(3,2)$.`,
        r`Normalizado para que sume 1: $\bar X=(0{,}6;\ 0{,}4)$.`,
      ],
      respuesta: r`El 60 % de los días, sin importar cómo empiece. El otro autovalor es $0{,}5$ (traza $1{,}5$ menos $1$): su efecto se va apagando como $0{,}5^k$.`,
      lab: 'markov',
    },
    {
      fuente: 'Ejercicio de la bibliografía (potencias)',
      enunciado: r`Calcule $A^5$ para $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ sin multiplicar cinco veces.`,
      pasos: [
        r`De la teoría: $A=PDP^{-1}$ con $P=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$, $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$ y $P^{-1}=\frac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}$.`,
        r`$A^5=PD^5P^{-1}$, con $D^5=\begin{pmatrix}3125&0\\0&32\end{pmatrix}$: $PD^5=\begin{pmatrix}3125&32\\3125&-64\end{pmatrix}$.`,
        r`Multiplicando por $P^{-1}$: $A^5=\begin{pmatrix}2094&1031\\2062&1063\end{pmatrix}$.`,
      ],
      respuesta: r`$A^5=\begin{pmatrix}2094&1031\\2062&1063\end{pmatrix}$. Control: traza $3157=5^5+2^5$ y determinante $100000=10^5$.`,
      lab: 'autovectores',
    },
  ],
  preguntas: [
    { id: 'm11-q1', p: r`¿Cuál de estas afirmaciones es correcta?`, opciones: [r`El vector nulo es autovector de toda matriz`, r`Un autovalor puede ser 0`, r`Un autovalor nunca es negativo`, r`Cada autovalor tiene un único autovector`], ok: 1, por: r`$\lambda=0$ es autovalor exactamente cuando $A$ es singular. El vector nulo está excluido por definición, y cada autovalor tiene infinitos autovectores (todos los múltiplos).` },
    { id: 'm11-q2', p: r`$A$ es $2\times2$ con traza 5 y determinante 6. Sus autovalores son:`, opciones: [r`$1$ y $6$`, r`$2$ y $3$`, r`$5$ y $6$`, r`$-2$ y $-3$`], ok: 1, por: r`Suma 5 y producto 6: $\lambda^2-5\lambda+6=0$. No hace falta conocer la matriz.` },
    { id: 'm11-q3', p: r`La rotación de $90^\circ$ del plano, $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, tiene autovalores reales?`, opciones: [r`Sí, $1$ y $-1$, como toda matriz ortogonal`, r`No: ningún vector no nulo queda en su recta`, r`Sí, $\lambda=0$ doble, porque la traza es 0`, r`Sí, $\lambda=90$, el ángulo de giro`], ok: 1, por: r`$\lambda^2+1=0$ no tiene raíces reales. Geométricamente es obvio: rotar $90^\circ$ saca a todos los vectores de su dirección.` },
    { id: 'm11-q4', p: r`$A$ es $3\times3$ y tiene un autovalor doble. Entonces $A$:`, opciones: [r`No es diagonalizable, nunca`, r`Puede serlo o no`, r`Es diagonalizable, siempre`, r`Es singular: su determinante es 0`], ok: 1, por: r`Depende de la dimensión del autoespacio. $I_3$ tiene $\lambda=1$ triple y es diagonal; $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ (en $2\times2$) no es diagonalizable.` },
    { id: 'm11-q5', p: r`Si $\lambda=2$ es autovalor de $A$ inversible, ¿qué es autovalor de $A^{-1}$?`, opciones: [r`$-2$`, r`$\frac12$`, r`$2$`, r`$4$`], ok: 1, por: r`$A\vec v=2\vec v\Rightarrow\vec v=2A^{-1}\vec v\Rightarrow A^{-1}\vec v=\frac12\vec v$. Con el mismo autovector.` },
    { id: 'm11-q6', p: r`En $A=PDP^{-1}$, ¿qué hay en las columnas de $P$?`, opciones: [r`Los autovalores de $A$, repetidos según su multiplicidad`, r`Las filas de $A$ escalonadas por Gauss-Jordan`, r`Autovectores, en el orden de los autovalores de $D$`, r`Las columnas de $D^{-1}$ multiplicadas por $A$`], ok: 2, por: r`$AP=PD$ dice columna por columna que $A\vec p_i=\lambda_i\vec p_i$. Si se cambia el orden de las columnas de $P$, hay que cambiar el de $D$.` },
  ],
};

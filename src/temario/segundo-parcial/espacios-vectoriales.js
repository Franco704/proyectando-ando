const r = String.raw;

export default {
  intro: r`Un **espacio vectorial** es cualquier conjunto donde se puede sumar y multiplicar por números "como con flechas": vectores de $\mathbb R^n$, matrices, polinomios. Las preguntas del parcial son siempre las mismas cuatro: ¿es subespacio?, ¿son linealmente independientes?, ¿generan?, ¿cuál es una base y la dimensión?`,
  teoria: [
    {
      id: 'definicion', titulo: 'Definición y axiomas',
      texto: r`Un conjunto $V\neq\emptyset$ con una suma $+$ y un producto por escalares reales es un **espacio vectorial real** $(V,+,\mathbb R,\cdot)$ si, para todos $\vec u,\vec v,\vec w\in V$ y $\alpha,\beta\in\mathbb R$:

**Suma** (grupo abeliano):
1. Ley de cierre: $\vec u+\vec v\in V$.
2. Asociativa: $(\vec u+\vec v)+\vec w=\vec u+(\vec v+\vec w)$.
3. Neutro: existe $\vec0\in V$ con $\vec u+\vec0=\vec u$.
4. Opuesto: para cada $\vec u$ existe $-\vec u$ con $\vec u+(-\vec u)=\vec0$.
5. Conmutativa: $\vec u+\vec v=\vec v+\vec u$.

**Producto por escalar**:
6. Ley de cierre: $\alpha\vec u\in V$.
7. Distributiva respecto de la suma de vectores: $\alpha(\vec u+\vec v)=\alpha\vec u+\alpha\vec v$.
8. Distributiva respecto de la suma de escalares: $(\alpha+\beta)\vec u=\alpha\vec u+\beta\vec u$.
9. Asociativa mixta: $\alpha(\beta\vec u)=(\alpha\beta)\vec u$.
10. Neutro: $1\cdot\vec u=\vec u$.

**Ejemplos**: $\mathbb R^n$; $M_{m\times n}$ (matrices); $P_n$ (polinomios de grado $\le n$); las funciones continuas en $[a,b]$.

> Contraejemplo de final: $\mathbb R^2$ con la suma habitual y $\alpha\odot(x,y)=(\alpha x,0)$ **no** es espacio vectorial, porque $1\odot(x,y)=(x,0)\neq(x,y)$: falla el axioma 10.`,
    },
    {
      id: 'subespacio', titulo: 'Subespacios',
      texto: r`$W\subseteq V$ es **subespacio** de $V$ si es espacio vectorial con las mismas operaciones. No hace falta verificar los 10 axiomas: alcanza con la **condición necesaria y suficiente**:

1. $W\neq\emptyset$ (en la práctica: $\vec0\in W$).
2. **Cerrado para la suma**: $\vec u,\vec v\in W\Rightarrow\vec u+\vec v\in W$.
3. **Cerrado para el producto por escalar**: $\vec u\in W,\ \alpha\in\mathbb R\Rightarrow\alpha\vec u\in W$.

(2 y 3 juntas: $\alpha\vec u+\beta\vec v\in W$.)

**Atajo para descartar**: si $\vec0\notin W$, no es subespacio. $W=\{(x,y): y=2x+1\}$ es una recta que no pasa por el origen: no es subespacio.

**Subespacios de $\mathbb R^3$**: $\{\vec0\}$, las **rectas por el origen**, los **planos por el origen** y $\mathbb R^3$. Nada más. Un conjunto definido por **ecuaciones lineales homogéneas** (igualadas a cero) siempre es subespacio: es el conjunto solución de un sistema $AX=N$.

> Cuidado con condiciones no lineales: $\{(x,y): xy=0\}$ (los dos ejes) contiene a $\vec0$ y es cerrado por escalares, pero $(1,0)+(0,1)=(1,1)\notin W$.`,
    },
    {
      id: 'combinacion', titulo: 'Combinación lineal y conjunto generador',
      texto: r`$\vec v$ es **combinación lineal** de $\vec v_1,\dots,\vec v_k$ si existen escalares con

$$\vec v=\alpha_1\vec v_1+\alpha_2\vec v_2+\cdots+\alpha_k\vec v_k$$

Averiguarlo es **resolver un sistema** cuyas columnas son los $\vec v_i$ y cuyo término independiente es $\vec v$: es combinación lineal si y solo si el sistema es compatible.

El **subespacio generado** (o espacio generado) $\operatorname{gen}\{\vec v_1,\dots,\vec v_k\}$ es el conjunto de **todas** sus combinaciones lineales. Siempre es un subespacio. Se dice que el conjunto **genera** $V$ si $\operatorname{gen}\{\dots\}=V$.

Para ver si $\{\vec v_1,\dots,\vec v_k\}$ genera $\mathbb R^n$: la matriz con esos vectores tiene que tener **rango $n$**. Con menos de $n$ vectores es imposible.`,
    },
    {
      id: 'independencia', titulo: 'Independencia lineal',
      texto: r`$\{\vec v_1,\dots,\vec v_k\}$ es **linealmente independiente** (LI) si la única combinación lineal que da el vector nulo es la trivial:

$$\alpha_1\vec v_1+\cdots+\alpha_k\vec v_k=\vec0\ \Rightarrow\ \alpha_1=\cdots=\alpha_k=0$$

Si hay otra solución, es **linealmente dependiente** (LD): alguno de los vectores es combinación lineal de los otros.

**Cómo se verifica**: es un sistema homogéneo. LI $\iff$ solo la solución trivial $\iff$ el rango de la matriz de los vectores es $k$. Si la matriz es cuadrada: LI $\iff$ determinante $\neq0$.

**Resultados útiles**:

- Un conjunto que contiene a $\vec0$ es LD.
- Dos vectores son LD $\iff$ son proporcionales (paralelos).
- En $\mathbb R^n$, **más de $n$ vectores son siempre LD**. Cuatro vectores de $\mathbb R^3$ son LD sin hacer cuentas.
- Tres vectores de $\mathbb R^3$ son LD $\iff$ son coplanares $\iff$ su producto mixto es $0$.`,
    },
    {
      id: 'base', titulo: 'Base, dimensión y coordenadas',
      texto: r`Una **base** de $V$ es un conjunto que es **LI y genera** $V$. La **dimensión** $\dim V$ es la cantidad de vectores de cualquier base (todas tienen la misma cantidad).

- $\dim\mathbb R^n=n$, base canónica $\{\hat e_1,\dots,\hat e_n\}$.
- $\dim M_{m\times n}=mn$; $\dim P_n=n+1$; $\dim\{\vec0\}=0$.

Si $\dim V=n$: $n$ vectores LI **ya son base** (generan solos), y $n$ vectores que generan también son LI. Basta verificar una de las dos.

**Base de un subespacio dado por ecuaciones**: se despejan las variables dependientes, se escribe el vector genérico con las libres y se separa:

$$W=\{(x,y,z): x=y-z\}=\{(y-z,y,z)\}=\{y(1,1,0)+z(-1,0,1)\}$$

Base $\{(1,1,0),(-1,0,1)\}$ y $\dim W=2$. La dimensión es la **cantidad de variables libres** (número de incógnitas menos rango de las ecuaciones).

**Coordenadas**: si $B=\{\vec v_1,\dots,\vec v_n\}$ es base, cada $\vec v$ se escribe de **una única** manera como $\vec v=\alpha_1\vec v_1+\cdots+\alpha_n\vec v_n$. El vector $(\alpha_1,\dots,\alpha_n)$ son sus **coordenadas en la base $B$**, $[\vec v]_B$. Cambian si cambia la base; el vector no.`,
    },
  ],
  ejercicios: [
    {
      fuente: '2.º parcial, 17/11/2022, tema 1, práctica 1',
      enunciado: r`Sea $W=\{(x,y,z)\in\mathbb R^3: x=y-z\}$. Pruebe que es subespacio y halle una base y su dimensión.`,
      pasos: [
        r`$\vec0=(0,0,0)$ cumple $0=0-0$: $W\neq\emptyset$.`,
        r`Suma: si $x_1=y_1-z_1$ y $x_2=y_2-z_2$, entonces $x_1+x_2=(y_1+y_2)-(z_1+z_2)$. Cerrado.`,
        r`Escalar: $\alpha x_1=\alpha y_1-\alpha z_1$. Cerrado. Es subespacio.`,
        r`$W=\{(y-z,y,z)\}=\{y(1,1,0)+z(-1,0,1)\}$. Los dos vectores generan $W$ y no son proporcionales (LI).`,
      ],
      respuesta: r`Base $\{(1,1,0),(-1,0,1)\}$, $\dim W=2$: es un plano por el origen.`,
      lab: 'combinacion-lineal',
    },
    {
      fuente: '2.º parcial, 16/11/2023, tema 1 (mañana)',
      enunciado: r`¿El conjunto $\{(2,0,0),(4,7,0),(9,0,-3)\}$ es base de $\mathbb R^3$?`,
      pasos: [
        r`Tres vectores en un espacio de dimensión 3: basta ver que son LI.`,
        r`$\begin{vmatrix}2&0&0\\4&7&0\\9&0&-3\end{vmatrix}=2\cdot7\cdot(-3)=-42\neq0$ (desarrollando por la primera fila).`,
      ],
      respuesta: r`Sí: son LI y, por ser 3 en $\mathbb R^3$, generan. Es base.`,
    },
    {
      fuente: 'Ejercicio tipo del 2.º parcial',
      enunciado: r`Escriba $\vec v=(3,1,4)$ como combinación lineal de $\vec v_1=(-1,0,0)$, $\vec v_2=(0,-1,1)$ y $\vec v_3=(1,1,0)$.`,
      pasos: [
        r`$\alpha(-1,0,0)+\beta(0,-1,1)+\gamma(1,1,0)=(3,1,4)$ da $\begin{cases}-\alpha+\gamma=3\\-\beta+\gamma=1\\\beta=4\end{cases}$`,
        r`$\beta=4$, $\gamma=1+\beta=5$, $\alpha=\gamma-3=2$. Verificación: $2(-1,0,0)+4(0,-1,1)+5(1,1,0)=(3,1,4)$.`,
      ],
      respuesta: r`$\vec v=2\vec v_1+4\vec v_2+5\vec v_3$. Es la única forma, porque $\{\vec v_1,\vec v_2,\vec v_3\}$ es base.`,
      lab: 'combinacion-lineal',
    },
    {
      fuente: '2.º parcial, 17/11/2022 (noche), tema 2, práctica 1',
      enunciado: r`Determine los valores de $b$ para los cuales $A=\{(1,1,1,0),(b,1,0,0),(b^2,1,0,0)\}$ es LI.`,
      pasos: [
        r`Planteo $\alpha(1,1,1,0)+\beta(b,1,0,0)+\gamma(b^2,1,0,0)=\vec0$. La tercera componente da $\alpha=0$.`,
        r`Quedan $\beta b+\gamma b^2=0$ y $\beta+\gamma=0$. Con $\beta=-\gamma$: $\gamma(b^2-b)=0$.`,
        r`Si $b^2-b\neq0$, $\gamma=0$ y $\beta=0$: LI. Si $b=0$ o $b=1$, $\gamma$ es libre: LD.`,
      ],
      respuesta: r`LI para $b\notin\{0,1\}$.`,
    },
    {
      fuente: '2.º parcial, 17/11/2022 (noche), práctica 1 b',
      enunciado: r`Sea $S=\{(a,b,c,d)\in\mathbb R^4: a-2c=0,\ 3d-2c=0\}$. Halle una base y la dimensión.`,
      pasos: [
        r`$a=2c$, $d=\frac23c$; $b$ y $c$ libres.`,
        r`$(2c,b,c,\tfrac23c)=b(0,1,0,0)+c(2,0,1,\tfrac23)$.`,
      ],
      respuesta: r`Base $\{(0,1,0,0),(6,0,3,2)\}$ (se puede multiplicar por 3 para sacar fracciones) y $\dim S=2$: 4 incógnitas menos 2 ecuaciones independientes.`,
    },
    {
      fuente: 'Ejercicio tipo de final (teoría)',
      enunciado: r`¿Es $W=\{(x,y)\in\mathbb R^2: x\ge0\}$ un subespacio de $\mathbb R^2$?`,
      pasos: [
        r`$\vec0\in W$ y la suma de dos vectores con $x\ge0$ tiene $x\ge0$: esas dos condiciones se cumplen.`,
        r`Pero $(1,0)\in W$ y $(-1)(1,0)=(-1,0)\notin W$: no es cerrado para el producto por escalar.`,
      ],
      respuesta: r`No. Un semiplano no es subespacio: los subespacios de $\mathbb R^2$ son $\{\vec0\}$, las rectas por el origen y $\mathbb R^2$.`,
    },
  ],
  preguntas: [
    { id: 'm06-q1', p: r`¿Cuál de estos conjuntos **es** subespacio de $\mathbb R^3$?`, opciones: [r`$\{(x,y,z): x+y+z=1\}$`, r`$\{(x,y,z): x=2y,\ z=0\}$`, r`$\{(x,y,z): x^2=y\}$`, r`$\{(x,y,z): xyz=0\}$`], ok: 1, por: r`Son dos ecuaciones lineales homogéneas: una recta por el origen. La primera no contiene a $\vec0$; la tercera y la cuarta no son cerradas para la suma.` },
    { id: 'm06-q2', p: r`Cuatro vectores de $\mathbb R^3$:`, opciones: [r`Siempre son base`, r`Siempre son LD`, r`Son LI si ninguno es nulo`, r`Generan siempre $\mathbb R^3$`], ok: 1, por: r`En un espacio de dimensión 3 no hay 4 vectores LI. Que generen o no depende de ellos: $(1,0,0)$ y sus múltiplos no generan.` },
    { id: 'm06-q3', p: r`$\{\vec u,\vec v,\vec w\}$ en $\mathbb R^3$ cumple $[\vec u,\vec v,\vec w]=0$. Entonces:`, opciones: [r`Son LI`, r`Alguno es nulo`, r`Son coplanares y LD`, r`Son ortogonales`], ok: 2, por: r`Producto mixto nulo: determinante nulo, rango menor que 3. Están en un mismo plano por el origen.` },
    { id: 'm06-q4', p: r`¿Qué dimensión tiene el subespacio de las matrices $2\times2$ simétricas?`, opciones: [r`$4$`, r`$2$`, r`$3$`, r`$1$`], ok: 2, por: r`$\begin{pmatrix}a&b\\b&d\end{pmatrix}=a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+d\begin{pmatrix}0&0\\0&1\end{pmatrix}$: tres parámetros libres.` },
    { id: 'm06-q5', p: r`Si $\vec0$ pertenece a un conjunto $W\subseteq V$, entonces:`, opciones: [r`$W$ es subespacio`, r`$W$ puede no ser subespacio`, r`$W$ no es subespacio`, r`$W=\{\vec0\}$`], ok: 1, por: r`Es una condición **necesaria**, no suficiente. Los ejes de $\mathbb R^2$ contienen a $\vec0$ y no son cerrados para la suma.` },
    { id: 'm06-q6', p: r`$\{\vec v_1,\vec v_2\}$ es LI en $\mathbb R^3$. ¿Qué es $\operatorname{gen}\{\vec v_1,\vec v_2\}$?`, opciones: [r`$\mathbb R^3$`, r`Un plano por el origen`, r`Una recta por el origen`, r`Un plano cualquiera`], ok: 1, por: r`Dos vectores LI generan un subespacio de dimensión 2. Pasa por el origen porque contiene a $0\vec v_1+0\vec v_2$.` },
    { id: 'm06-q7', p: r`En la base $B=\{(1,1),(1,-1)\}$, las coordenadas de $(3,1)$ son:`, opciones: [r`$(3,1)$`, r`$(2,1)$`, r`$(1,2)$`, r`$(4,2)$`], ok: 1, por: r`$2(1,1)+1(1,-1)=(3,1)$. Las coordenadas cambian con la base; $(3,1)$ son las coordenadas en la canónica.` },
    { id: 'm06-q8', p: r`$\{(1,k),(k,4)\}$ **no** es base de $\mathbb R^2$ cuando:`, opciones: [r`$k=0$`, r`$k=\pm2$`, r`$k=4$`, r`Nunca`], ok: 1, por: r`$\begin{vmatrix}1&k\\k&4\end{vmatrix}=4-k^2=0\iff k=\pm2$. Con $k=2$: $(1,2)$ y $(2,4)$ son proporcionales.` },
  ],
};

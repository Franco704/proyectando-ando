const r = String.raw;

export default {
  intro: r`Una recta queda determinada por **un punto y una dirección**; un plano, por **un punto y una normal**. Con eso y los productos de la unidad 3 se resuelve todo: ángulos (con productos escalares), paralelismo y perpendicularidad (con proporcionalidad o producto escalar nulo), distancias (con módulos de productos vectoriales) e intersecciones (con sistemas de ecuaciones).`,
  teoria: [
    {
      id: 'recta-r2', titulo: 'La recta en el plano',
      texto: r`Todas las formas describen la misma recta; se pasa de una a otra despejando:

| Forma | Ecuación | Qué se lee |
|---|---|---|
| Vectorial | $(x,y)=(x_0,y_0)+\lambda(a_1,a_2)$ | un punto y un vector director |
| Paramétrica | $x=x_0+\lambda a_1,\ y=y_0+\lambda a_2$ | lo mismo, por componente |
| Simétrica | $\dfrac{x-x_0}{a_1}=\dfrac{y-y_0}{a_2}$ | se elimina $\lambda$ |
| General | $Ax+By+C=0$ | normal $\vec N=(A,B)$ |
| Explícita | $y=mx+b$ | pendiente $m=-\frac AB$ y ordenada al origen |
| Segmentaria | $\dfrac xa+\dfrac yb=1$ | corta los ejes en $(a,0)$ y $(0,b)$ |

**Dirección y normal**: en la general, $\vec N=(A,B)$ es perpendicular a la recta y $\vec d=(B,-A)$ (o $(-B,A)$) es un director. En los parciales se completa: "si $\vec N=(a_1,a_2)$, el director es $(a_2,-a_1)$".

**Posiciones relativas** de $y=m_1x+b_1$ e $y=m_2x+b_2$: paralelas si $m_1=m_2$; perpendiculares si $m_1m_2=-1$; si no, se cortan en un punto.

**Distancia de un punto a una recta**: $d(P_0,r)=\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.

**Ángulo entre rectas**: el agudo entre sus vectores directores (o entre sus normales).`,
    },
    {
      id: 'recta-r3', titulo: 'La recta en el espacio',
      texto: r`Por $P_0=(x_0,y_0,z_0)$ con vector director $\vec A=(a,b,c)$:

- **Vectorial**: $P=P_0+\lambda\vec A$, $\lambda\in\mathbb R$.
- **Paramétricas**: $x=x_0+\lambda a,\quad y=y_0+\lambda b,\quad z=z_0+\lambda c$.
- **Simétricas (continua)**: $\dfrac{x-x_0}{a}=\dfrac{y-y_0}{b}=\dfrac{z-z_0}{c}$ (si alguna componente es $0$, esa coordenada queda fija: $x=x_0$).
- **Como intersección de dos planos**: $\begin{cases}A_1x+B_1y+C_1z+D_1=0\\A_2x+B_2y+C_2z+D_2=0\end{cases}$. El director es $\vec N_1\times\vec N_2$ y un punto se obtiene fijando una variable (por ejemplo, $z=0$) y resolviendo.

**Deducción** (la piden en teoría): $P$ está en la recta si y solo si $\overrightarrow{P_0P}$ es paralelo a $\vec A$, o sea $P-P_0=\lambda\vec A$. Despejando, $P=P_0+\lambda\vec A$; igualando componentes salen las paramétricas, y despejando $\lambda$ en cada una e igualando, las simétricas.

**Recta por dos puntos**: director $\vec A=\overrightarrow{P_0P_1}$. Para ver si un punto $Q$ pertenece, se busca un único $\lambda$ que cumpla las tres paramétricas.

**Posiciones relativas de dos rectas**: paralelas ($\vec A_1\parallel\vec A_2$), que se cortan (coplanares y no paralelas) o **alabeadas** (no paralelas y no se cortan). Son coplanares $\iff[\overrightarrow{P_1P_2},\vec A_1,\vec A_2]=0$.`,
    },
    {
      id: 'plano', titulo: 'El plano',
      texto: r`Por $P_0$ con vector normal $\vec N=(A,B,C)$: $P$ está en el plano si $\overrightarrow{P_0P}\perp\vec N$:

$$\vec N\cdot(P-P_0)=0\ \Longrightarrow\ A(x-x_0)+B(y-y_0)+C(z-z_0)=0\ \Longrightarrow\ Ax+By+Cz+D=0$$

con $D=-\vec N\cdot P_0$. Esa es la **ecuación general (cartesiana)**. Los coeficientes de $x,y,z$ **son** la normal.

> En un final pidieron: "a partir de $\vec N$ y $P_0$, encuentre la ecuación vectorial del plano". Es $\vec N\cdot(P-P_0)=0$. Y en un verdadero o falso: "$\vec N\cdot(P-P_0)=0$ es una recta" es **falso** en $\mathbb R^3$ (en $\mathbb R^2$ sí sería una recta).

**Otras formas**:

- **Por tres puntos** no alineados $P_0,P_1,P_2$: $\vec N=\overrightarrow{P_0P_1}\times\overrightarrow{P_0P_2}$, o directamente $\begin{vmatrix}x-x_0&y-y_0&z-z_0\\x_1-x_0&y_1-y_0&z_1-z_0\\x_2-x_0&y_2-y_0&z_2-z_0\end{vmatrix}=0$.
- **Vectorial paramétrica**: $P=P_0+\lambda\vec u+\mu\vec v$, con $\vec u,\vec v$ no paralelos contenidos en el plano.
- **Segmentaria**: $\dfrac xa+\dfrac yb+\dfrac zc=1$ (corta los ejes en $a$, $b$, $c$).

**Planos particulares**: si falta una variable, el plano es **paralelo a ese eje** ($x+y=1$ es paralelo al eje $z$). $x=k$ es paralelo al plano $yz$. Si $D=0$, pasa por el origen.

**Posiciones de dos planos**: paralelos ($\vec N_1\parallel\vec N_2$; coincidentes si además las ecuaciones son proporcionales), perpendiculares ($\vec N_1\cdot\vec N_2=0$) o se cortan en una recta.`,
    },
    {
      id: 'angulos', titulo: 'Ángulos y paralelismo',
      texto: r`Siempre se toma el ángulo **agudo** (con valor absoluto en el coseno):

- **Entre dos rectas**: $\cos\theta=\dfrac{|\vec A_1\cdot\vec A_2|}{|\vec A_1|\,|\vec A_2|}$.
- **Entre dos planos**: el de sus normales, $\cos\theta=\dfrac{|\vec N_1\cdot\vec N_2|}{|\vec N_1|\,|\vec N_2|}$.
- **Entre recta y plano**: es el **complemento** del ángulo entre $\vec A$ y $\vec N$: $\operatorname{sen}\theta=\dfrac{|\vec A\cdot\vec N|}{|\vec A|\,|\vec N|}$.

**Cuadro de condiciones** (el más útil de la unidad):

| | Paralelos | Perpendiculares |
|---|---|---|
| Recta y recta | $\vec A_1\times\vec A_2=\vec0$ | $\vec A_1\cdot\vec A_2=0$ |
| Plano y plano | $\vec N_1\times\vec N_2=\vec0$ | $\vec N_1\cdot\vec N_2=0$ |
| Recta y plano | $\vec A\cdot\vec N=0$ | $\vec A\times\vec N=\vec0$ |

La fila de recta y plano está **cruzada**: la recta es paralela al plano cuando su dirección es **perpendicular** a la normal, y perpendicular al plano cuando su dirección es **paralela** a la normal. Un parcial de 2023 lo pedía como "recta perpendicular a un plano: $\vec N\times\vec d=\vec0$".`,
    },
    {
      id: 'distancias', titulo: 'Distancias e intersecciones',
      texto: r`- **Punto a plano**: $d(P_1,\pi)=\dfrac{|Ax_1+By_1+Cz_1+D|}{\sqrt{A^2+B^2+C^2}}$. Si da $0$, el punto está en el plano.
- **Entre planos paralelos** $Ax+By+Cz+D_1=0$ y $Ax+By+Cz+D_2=0$ (misma normal): $\dfrac{|D_1-D_2|}{|\vec N|}$.
- **Punto a recta**: $d(P_1,r)=\dfrac{|\vec A\times\overrightarrow{P_0P_1}|}{|\vec A|}$. Es la altura del paralelogramo de lados $\vec A$ y $\overrightarrow{P_0P_1}$: área sobre base.
- **Entre rectas alabeadas**: $d=\dfrac{|\overrightarrow{P_1P_2}\cdot(\vec A_1\times\vec A_2)|}{|\vec A_1\times\vec A_2|}$ (volumen del paralelepípedo sobre área de la base).

**Intersecciones**:

- Recta y plano: se reemplazan las paramétricas en la ecuación del plano y se despeja $\lambda$. Si queda $0=0$, la recta está contenida; si queda $0=c\neq0$, es paralela.
- Dos planos: sistema de 2 ecuaciones con 3 incógnitas (SCI con un parámetro: la recta).
- Tres planos: sistema $3\times3$; ver la interpretación geométrica de Rouché en el TP 4.`,
    },
  ],
  ejercicios: [
    {
      fuente: '2.º parcial, 17/11/2022, tema 1, práctica 3',
      enunciado: r`Determine la ecuación del plano que contiene a la recta $r:\begin{cases}x+y-z+1=0\\x+2y+z=0\end{cases}$ y es perpendicular al plano $2x-y+3z+1=0$.`,
      pasos: [
        r`Director de $r$: $(1,1,-1)\times(1,2,1)=(1\cdot1-(-1)2,\ (-1)1-1\cdot1,\ 1\cdot2-1\cdot1)=(3,-2,1)$.`,
        r`Un punto de $r$: con $z=0$, $x+y=-1$ y $x+2y=0$: $y=1$, $x=-2$. $P_0=(-2,1,0)$.`,
        r`El plano buscado contiene a $\vec A=(3,-2,1)$ y, por ser perpendicular al dado, también contiene a su normal $(2,-1,3)$. Su normal es $\vec N=(3,-2,1)\times(2,-1,3)=(-5,-7,1)$.`,
        r`$-5(x+2)-7(y-1)+z=0\Rightarrow-5x-7y+z-3=0$.`,
      ],
      respuesta: r`$5x+7y-z+3=0$. Control: $P_0$ la cumple ($-10+7+3=0$) y $(5,7,-1)\cdot(2,-1,3)=0$.`,
      lab: 'recta-y-plano',
    },
    {
      fuente: 'Integral, 28/02/2023, tema 2, ejercicio 2',
      enunciado: r`Dadas $r_1:(x,y,z)=(3,2,5)+\lambda(-1,2,1)$ y $r_2:\dfrac{x-3}{2}=\dfrac y3=z+2$, encuentre la ecuación cartesiana del plano paralelo a $r_1$ y $r_2$ que contiene a $P_0(-1,0,2)$.`,
      pasos: [
        r`Directores: $\vec A_1=(-1,2,1)$ y, de la simétrica de $r_2$ (el denominador de $z$ es 1), $\vec A_2=(2,3,1)$.`,
        r`El plano es paralelo a ambos: $\vec N=\vec A_1\times\vec A_2=(2\cdot1-1\cdot3,\ 1\cdot2-(-1)1,\ (-1)3-2\cdot2)=(-1,3,-7)$.`,
        r`$-(x+1)+3y-7(z-2)=0\Rightarrow-x+3y-7z+13=0$.`,
      ],
      respuesta: r`$x-3y+7z-13=0$.`,
      lab: 'recta-y-plano',
    },
    {
      fuente: 'Recuperación del 2.º parcial (2016), tema 2, 2 c',
      enunciado: r`Halle el plano que pasa por $P_0(4,-3,2)$ y es perpendicular a la recta $\begin{cases}x-y+2z-3=0\\2x-y-3z=0\end{cases}$.`,
      pasos: [
        r`Plano perpendicular a una recta: la normal del plano **es** el director de la recta.`,
        r`$\vec A=(1,-1,2)\times(2,-1,-3)=((-1)(-3)-2(-1),\ 2\cdot2-1(-3),\ 1(-1)-(-1)2)=(5,7,1)$.`,
        r`$5(x-4)+7(y+3)+(z-2)=0$.`,
      ],
      respuesta: r`$5x+7y+z-1=0$.`,
    },
    {
      fuente: 'Recuperación del 2.º parcial, 6/12/2018, práctica 2 a',
      enunciado: r`Dados $\pi_1:2x-y+3z-2=0$, $\pi_2:2x-3y+2=0$ y $r_1:(x,y,z)=(1,0,0)+\lambda(1,0,1)$, determine la recta paralela a $\pi_2$, perpendicular a $r_1$, que pasa por el punto de $\pi_1$ de abscisa 1 y ordenada 3.`,
      pasos: [
        r`El punto: $x=1$, $y=3$ en $\pi_1$: $2-3+3z-2=0\Rightarrow z=1$. $P_0=(1,3,1)$.`,
        r`Paralela a $\pi_2$: $\vec A\perp\vec N_2=(2,-3,0)$. Perpendicular a $r_1$: $\vec A\perp(1,0,1)$. Las dos a la vez: $\vec A=(2,-3,0)\times(1,0,1)=(-3,-2,3)$.`,
      ],
      respuesta: r`$(x,y,z)=(1,3,1)+\lambda(-3,-2,3)$.`,
    },
    {
      fuente: '2.º parcial, 16/11/2023, tema 1 (mañana)',
      enunciado: r`Calcule la distancia del punto $P(1,0,1)$ a la recta $(x,y,z)=(3,-2,2)+t(1,-1,2)$.`,
      pasos: [
        r`$\overrightarrow{P_0P}=(1,0,1)-(3,-2,2)=(-2,2,-1)$.`,
        r`$\vec A\times\overrightarrow{P_0P}=(1,-1,2)\times(-2,2,-1)=((-1)(-1)-2\cdot2,\ 2(-2)-1(-1),\ 1\cdot2-(-1)(-2))=(-3,-3,0)$.`,
        r`$d=\dfrac{|(-3,-3,0)|}{|(1,-1,2)|}=\dfrac{\sqrt{18}}{\sqrt6}=\sqrt3$.`,
      ],
      respuesta: r`$d=\sqrt3\approx1{,}73$.`,
      lab: 'recta-y-plano',
    },
    {
      fuente: '2.º parcial, 22/11/2018, tema 2, práctica 5 y 6',
      enunciado: r`a) Compruebe que $M(-1,1)$, $N(3,3)$ y $P(5,4)$ están alineados. b) Escriba una ecuación paramétrica de la recta intersección de $6x+4y+3z-12=0$ y $2x+y-2=0$.`,
      pasos: [
        r`a) $\overrightarrow{MN}=(4,2)$ y $\overrightarrow{MP}=(6,3)$ son proporcionales ($\frac46=\frac23$): forman ángulo de $0^\circ$. La recta es $x-2y+3=0$, y los tres puntos la cumplen.`,
        r`b) Director: $(6,4,3)\times(2,1,0)=(4\cdot0-3\cdot1,\ 3\cdot2-6\cdot0,\ 6\cdot1-4\cdot2)=(-3,6,-2)$.`,
        r`Un punto: con $y=0$, $x=1$ y $6+3z=12\Rightarrow z=2$. $P_0=(1,0,2)$.`,
      ],
      respuesta: r`a) Alineados sobre $x-2y+3=0$. b) $x=1-3\lambda,\ y=6\lambda,\ z=2-2\lambda$.`,
    },
  ],
  preguntas: [
    { id: 'm07-q1', p: r`La recta $P=(1,2,0)+\lambda(2,-1,3)$ y el plano $x+5y+z=4$:`, opciones: [r`Son perpendiculares, porque $\vec N$ y $\vec A$ son LI`, r`La recta es paralela o está contenida`, r`Se cortan en un único punto del plano`, r`No se puede saber sin calcular el punto`], ok: 1, por: r`$\vec A\cdot\vec N=2-5+3=0$: la dirección es perpendicular a la normal. Además $1+10+0=11\neq4$: es paralela, no contenida.` },
    { id: 'm07-q2', p: r`¿Qué representa $y=3$ en $\mathbb R^3$?`, opciones: [r`Una recta paralela al eje $x$`, r`Un plano paralelo al plano $xz$`, r`Un punto`, r`Un plano paralelo al eje $y$`], ok: 1, por: r`En el espacio, una ecuación lineal es un plano. Su normal es $(0,1,0)$, así que es paralelo al plano $xz$. En $\mathbb R^2$ sí sería una recta.` },
    { id: 'm07-q3', p: r`Los planos $2x-y+z=3$ y $-4x+2y-2z=-6$ son:`, opciones: [r`Paralelos distintos`, r`Coincidentes`, r`Perpendiculares`, r`Se cortan en una recta`], ok: 1, por: r`La segunda ecuación es la primera multiplicada por $-2$, incluido el término independiente. Si fuera $=6$, serían paralelos distintos.` },
    { id: 'm07-q4', p: r`El ángulo entre una recta y un plano es $0^\circ$. Entonces el ángulo entre $\vec A$ y $\vec N$ es:`, opciones: [r`$0^\circ$`, r`$90^\circ$`, r`$180^\circ$`, r`No está definido`], ok: 1, por: r`El ángulo recta-plano es el complemento del ángulo entre $\vec A$ y $\vec N$. Recta paralela al plano: dirección perpendicular a la normal.` },
    { id: 'm07-q5', p: r`La normal del plano $3x-2z+5=0$ es:`, opciones: [r`$(3,-2,5)$`, r`$(3,0,-2)$`, r`$(3,-2,0)$`, r`$(0,3,-2)$`], ok: 1, por: r`Los coeficientes en orden $x,y,z$: falta $y$, así que su componente es $0$. El término independiente no es parte de la normal.` },
    { id: 'm07-q6', p: r`Dos rectas de $\mathbb R^3$ no son paralelas y no se cortan. Entonces:`, opciones: [r`Es imposible en $\mathbb R^3$, como pasa en el plano`, r`Son alabeadas: $[\overrightarrow{P_1P_2},\vec A_1,\vec A_2]\neq0$`, r`Son perpendiculares, porque $\vec A_1\cdot\vec A_2=0$`, r`Están en un mismo plano y su distancia es 0`], ok: 1, por: r`En el espacio existen rectas que se cruzan sin tocarse. No son coplanares: el producto mixto no se anula.` },
    { id: 'm07-q7', p: r`En $\mathbb R^2$, la recta $2x-3y+6=0$ tiene vector director:`, opciones: [r`$(2,-3)$`, r`$(3,2)$`, r`$(-3,2)$`, r`$(2,3)$`], ok: 1, por: r`$(A,B)=(2,-3)$ es la **normal**. Un director es $(B,-A)=(-3,-2)$, o su opuesto $(3,2)$. Comprobación: $(2,-3)\cdot(3,2)=0$.` },
    { id: 'm07-q8', p: r`La distancia entre $x+2y-2z=1$ y $2x+4y-4z=14$ es:`, opciones: [r`$\frac{13}3$`, r`$2$`, r`$\frac{13}6$`, r`$0$`], ok: 1, por: r`Hay que igualar las normales primero: el segundo es $x+2y-2z=7$. $d=\frac{|7-1|}{\sqrt{1+4+4}}=\frac63=2$. Restar los $D$ sin dividir da $13$, que no sirve.` },
  ],
};

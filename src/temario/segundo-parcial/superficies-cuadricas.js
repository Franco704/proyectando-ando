const r = String.raw;

export default {
  intro: r`Una **superficie cuádrica** es la versión en tres dimensiones de una cónica: el conjunto de puntos de $\mathbb R^3$ que cumplen una ecuación de **segundo grado** en $x$, $y$, $z$. Se reconocen igual que las cónicas: completando cuadrados y mirando **los signos** y **qué variable no está al cuadrado**. Para dibujarlas se usan las **trazas**: los cortes con planos paralelos a los coordenados, que siempre son cónicas.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Definición, trazas y simetrías',
      texto: r`La ecuación general (sin términos cruzados $xy$, $xz$, $yz$, que es el caso de la materia) es

$$Ax^2+By^2+Cz^2+Dx+Ey+Fz+G=0$$

**Trazas**: la intersección de la superficie con un plano. Con $z=k$ se reemplaza y queda una cónica en $x,y$; con $x=k$, una cónica en $y,z$, y así. Las trazas con los planos coordenados ($z=0$, $y=0$, $x=0$) dan el "esqueleto" del dibujo.

**Simetrías**: si al cambiar $x$ por $-x$ la ecuación no cambia, la superficie es simétrica respecto del plano $yz$. Las cuádricas centradas en el origen sin términos lineales son simétricas respecto de los tres planos coordenados.

**Superficie de revolución**: si dos de los coeficientes de los cuadrados son iguales (por ejemplo $a=b$), las trazas perpendiculares al otro eje son **circunferencias** y la superficie se obtiene girando una curva (la **generatriz**) alrededor de ese eje.

**Desplazadas**: si el centro (o vértice) es $(\alpha,\beta,\gamma)$, se reemplaza $x$ por $x-\alpha$, $y$ por $y-\beta$, $z$ por $z-\gamma$.`,
    },
    {
      id: 'centro', titulo: 'Cuádricas con centro',
      texto: r`**Esfera**: lugar geométrico de los puntos a distancia $r$ de un centro $C=(\alpha,\beta,\gamma)$.

$$(x-\alpha)^2+(y-\beta)^2+(z-\gamma)^2=r^2$$

Forma general $x^2+y^2+z^2+Dx+Ey+Fz+G=0$ (los tres coeficientes iguales); se completa cuadrados para hallar centro y radio. Todas sus trazas son circunferencias.

**Elipsoide**: $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$. Las tres trazas son elipses. Corta a los ejes en $\pm a$, $\pm b$, $\pm c$. Si $a=b=c$ es una esfera; si dos son iguales, es **de revolución**.

**Hiperboloide de una hoja**: $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=1$. **Un signo menos.** Su eje es el de la variable con signo **negativo** (acá, $z$). Trazas: elipses perpendiculares al eje (nunca vacías, por eso es "una hoja" conectada) e hipérbolas en los otros planos.

**Hiperboloide de dos hojas**: $-\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$. **Dos signos menos.** Su eje es el de la variable **positiva** ($z$). Las trazas $z=k$ son vacías si $|k|<c$: hay un hueco entre las dos hojas.

**Cono elíptico**: $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{z^2}{c^2}=0$. **Igualado a cero.** Eje: la variable negativa. Traza $z=0$: un punto (el vértice); trazas $x=0$ e $y=0$: dos rectas que se cortan.

> Regla para no confundir los hiperboloides: **contar los signos menos** con la ecuación igualada a $+1$. Uno: una hoja. Dos: dos hojas.`,
    },
    {
      id: 'sin-centro', titulo: 'Paraboloides y cilindros',
      texto: r`**Paraboloide elíptico**: $\dfrac zc=\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}$. Una variable **sin cuadrado**: esa es el **eje**. Trazas $z=k$: elipses (si $k/c>0$), un punto o nada; trazas $x=0$ e $y=0$: parábolas. Tiene forma de copa.

**Paraboloide hiperbólico** ("silla de montar"): $\dfrac zc=\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}$. Trazas $z=k$: hipérbolas (dos rectas si $k=0$); trazas $x=0$ e $y=0$: parábolas que abren en sentidos opuestos. **No** es de revolución.

**Cilindros**: falta una variable por completo. La superficie está formada por rectas paralelas al eje de la **variable que falta**, que se apoyan en la cónica de las otras dos:

- $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$: cilindro elíptico (circular si $a=b$), eje $z$.
- $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$: cilindro hiperbólico.
- $z=ax^2$: cilindro parabólico, generatrices paralelas al eje $y$.

> Atención: en $\mathbb R^3$, $x^2+y^2=4$ **no** es una circunferencia: es un cilindro. La circunferencia es la intersección con un plano, como $\{x^2+y^2=4,\ z=0\}$.

**Cuadro para identificar** (con la ecuación ya en forma canónica):

| Lo que se ve | Es |
|---|---|
| Tres cuadrados, todos $+$, $=1$ | elipsoide (esfera si iguales) |
| Tres cuadrados, un $-$, $=1$ | hiperboloide de una hoja |
| Tres cuadrados, dos $-$, $=1$ | hiperboloide de dos hojas |
| Tres cuadrados, $=0$ | cono |
| Dos cuadrados y una variable lineal | paraboloide (elíptico si igual signo, hiperbólico si no) |
| Falta una variable | cilindro |`,
    },
  ],
  ejercicios: [
    {
      fuente: 'TP 9, ejercicio 1 e',
      enunciado: r`Encuentre la ecuación de la esfera cuyo diámetro tiene extremos $(2,-3,5)$ y $(4,1,-3)$.`,
      pasos: [
        r`Centro = punto medio: $\left(\frac{2+4}2,\frac{-3+1}2,\frac{5-3}2\right)=(3,-1,1)$.`,
        r`Radio = distancia del centro a un extremo: $r^2=(2-3)^2+(-3+1)^2+(5-1)^2=1+4+16=21$.`,
      ],
      respuesta: r`$(x-3)^2+(y+1)^2+(z-1)^2=21$.`,
      lab: 'cuadricas',
    },
    {
      fuente: 'TP 9, ejercicio 3 g (resuelto por la cátedra)',
      enunciado: r`Indique la naturaleza y los elementos de $x^2+4y^2+2z^2-2x+32y+8z-27=0$.`,
      pasos: [
        r`$(x^2-2x+1)+4(y^2+8y+16)+2(z^2+4z+4)=27+1+64+8$.`,
        r`$(x-1)^2+4(y+4)^2+2(z+2)^2=100$. Dividiendo por 100: $\dfrac{(x-1)^2}{100}+\dfrac{(y+4)^2}{25}+\dfrac{(z+2)^2}{50}=1$.`,
      ],
      respuesta: r`Elipsoide con centro $(1,-4,-2)$, $a=10$, $b=5$, $c=\sqrt{50}=5\sqrt2$.`,
      lab: 'cuadricas',
    },
    {
      fuente: 'TP 9, ejercicio 3 e',
      enunciado: r`Identifique $16y^2-9x^2+4z^2-36x-64y-24z=80$.`,
      pasos: [
        r`$-9(x^2+4x)+16(y^2-4y)+4(z^2-6z)=80$.`,
        r`Completando: $-9(x+2)^2+36+16(y-2)^2-64+4(z-3)^2-36=80\Rightarrow-9(x+2)^2+16(y-2)^2+4(z-3)^2=144$.`,
        r`$-\dfrac{(x+2)^2}{16}+\dfrac{(y-2)^2}{9}+\dfrac{(z-3)^2}{36}=1$: un solo signo menos, igualado a 1.`,
      ],
      respuesta: r`Hiperboloide de una hoja con centro $(-2,2,3)$ y eje paralelo al eje $x$ (la variable negativa).`,
    },
    {
      fuente: 'TP 9, ejercicio 4',
      enunciado: r`¿Qué cuádrica forman los puntos cuya suma de distancias a $(2,3,4)$ y $(2,-3,4)$ es 8?`,
      pasos: [
        r`Es la definición de elipse llevada al espacio: un **elipsoide de revolución** alrededor de la recta que une los focos.`,
        r`Centro: punto medio $(2,0,4)$. Focos sobre una paralela al eje $y$, a distancia $c=3$. $2a=8\Rightarrow a=4$, y $b^2=a^2-c^2=7$.`,
      ],
      respuesta: r`$\dfrac{(x-2)^2}{7}+\dfrac{y^2}{16}+\dfrac{(z-4)^2}{7}=1$.`,
    },
    {
      fuente: 'TP 9, ejercicio 5',
      enunciado: r`¿Qué cuádrica forman los puntos cuya distancia al eje $y$ es el triple de su distancia al eje $z$?`,
      pasos: [
        r`Distancia de $(x,y,z)$ al eje $y$: $\sqrt{x^2+z^2}$. Al eje $z$: $\sqrt{x^2+y^2}$.`,
        r`$x^2+z^2=9(x^2+y^2)\Rightarrow8x^2+9y^2-z^2=0$.`,
      ],
      respuesta: r`Un **cono elíptico** con vértice en el origen y eje $z$ (igualado a cero, la variable negativa es $z$).`,
    },
    {
      fuente: 'Final, verdadero o falso',
      enunciado: r`¿Es cierto que la traza del paraboloide $x^2+4z^2-12y=0$ con el plano $y=3$ es una elipse con eje mayor sobre el eje $z$?`,
      pasos: [
        r`Con $y=3$: $x^2+4z^2=36\Rightarrow\dfrac{x^2}{36}+\dfrac{z^2}{9}=1$.`,
        r`Es una elipse, pero el denominador mayor (36) está debajo de $x^2$.`,
      ],
      respuesta: r`**Falso**: la elipse tiene el eje mayor paralelo al eje $x$ ($a=6$, $b=3$).`,
    },
  ],
  preguntas: [
    { id: 'm09-q1', p: r`¿Qué superficie es $x^2+y^2=9$ en $\mathbb R^3$?`, opciones: [r`Una circunferencia de radio 3`, r`Un cilindro circular de eje $z$`, r`Una esfera`, r`Un cono`], ok: 1, por: r`Falta $z$: cualquier $z$ sirve. Cada traza $z=k$ es la misma circunferencia: un cilindro.` },
    { id: 'm09-q2', p: r`$x^2-y^2-z^2=1$ es:`, opciones: [r`Hiperboloide de una hoja de eje $x$`, r`Hiperboloide de dos hojas de eje $x$`, r`Cono elíptico de eje $x$`, r`Paraboloide hiperbólico (una silla)`], ok: 1, por: r`Dos signos menos e igualado a 1: dos hojas. El eje es la variable positiva, $x$. Para $|x|<1$ no hay puntos.` },
    { id: 'm09-q3', p: r`¿Cuál es el eje del hiperboloide de una hoja $\frac{x^2}{4}-\frac{y^2}{9}+z^2=1$?`, opciones: [r`El eje $x$`, r`El eje $y$`, r`El eje $z$`, r`No tiene eje`], ok: 1, por: r`En el de una hoja, el eje es la variable con signo negativo. En el de dos hojas sería al revés.` },
    { id: 'm09-q4', p: r`$z=x^2-y^2$ cortado por el plano $z=0$ da:`, opciones: [r`Un punto: el origen`, r`Dos rectas que se cortan`, r`Una hipérbola de eje $x$`, r`Una parábola que abre hacia arriba`], ok: 1, por: r`$x^2-y^2=0\Rightarrow y=\pm x$. Las trazas $z=k\neq0$ sí son hipérbolas; $k=0$ es el caso degenerado.` },
    { id: 'm09-q5', p: r`En $4x^2+4y^2+z^2=16$, las trazas con planos $z=k$ ($|k|<4$) son:`, opciones: [r`Elipses`, r`Circunferencias`, r`Hipérbolas`, r`Parábolas`], ok: 1, por: r`$4x^2+4y^2=16-k^2$: los coeficientes de $x$ e $y$ son iguales. Es un elipsoide de revolución alrededor del eje $z$.` },
    { id: 'm09-q6', p: r`¿Cuál de estas ecuaciones es un **paraboloide elíptico**?`, opciones: [r`$x^2+y^2=z^2$`, r`$2y^2+3z^2-x=0$`, r`$x^2+y^2=4$`, r`$x^2-y^2=z$`], ok: 1, por: r`Dos cuadrados del mismo signo y una variable lineal ($x$, que es el eje). La primera es un cono, la tercera un cilindro y la última un paraboloide hiperbólico.` },
    { id: 'm09-q7', p: r`$x^2+y^2+z^2-2x+4y-6z+14=0$ es:`, opciones: [r`Una esfera de radio $\sqrt{14}$`, r`Un punto`, r`Una esfera de radio 1`, r`El conjunto vacío`], ok: 1, por: r`$(x-1)^2+(y+2)^2+(z-3)^2=-14+1+4+9=0$: solo el punto $(1,-2,3)$. Con $+8$ en vez de $+14$ (TP 9, 3 c) sería radio $\sqrt6$.` },
    { id: 'm09-q8', p: r`¿Qué cuádrica tiene trazas vacías para algunos planos perpendiculares a su eje?`, opciones: [r`El hiperboloide de una hoja`, r`El hiperboloide de dos hojas`, r`El cono`, r`El cilindro elíptico`], ok: 1, por: r`Entre las dos hojas hay un hueco: para $|k|<c$ el plano no toca la superficie. El de una hoja tiene trazas elípticas para todo $k$.` },
  ],
};

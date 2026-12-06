const r = String.raw;

export default {
  intro: r`Las cónicas son las curvas que se obtienen al **cortar un cono con un plano**: circunferencia, elipse, parábola e hipérbola. Cada una se define como un **lugar geométrico** (una propiedad de distancias) y de esa definición sale su ecuación. En los parciales se pide **definir** una cónica, escribir su ecuación desplazada con todos sus elementos y, en la práctica, **completar cuadrados** para identificarla y graficarla.`,
  teoria: [
    {
      id: 'circunferencia', titulo: 'Circunferencia',
      texto: r`**Definición**: lugar geométrico de los puntos del plano que están a **distancia constante** $r$ (radio) de un punto fijo $C=(h,k)$ (centro).

$$d(P,C)=r\ \Longrightarrow\ (x-h)^2+(y-k)^2=r^2\qquad\text{(ecuación ordinaria)}$$

Desarrollando se llega a la **ecuación general** $x^2+y^2+Dx+Ey+F=0$, con $D=-2h$, $E=-2k$, $F=h^2+k^2-r^2$. Al revés:

$$C=\left(-\tfrac D2,-\tfrac E2\right),\qquad r=\tfrac12\sqrt{D^2+E^2-4F}$$

Para que sea circunferencia hacen falta: coeficientes de $x^2$ e $y^2$ **iguales**, **sin término $xy$** y $D^2+E^2-4F>0$. Si es $0$ es un punto; si es negativo, no hay lugar geométrico real.

**Posición de una recta respecto de la circunferencia**: se compara $d(C,\text{recta})$ con $r$. Menor: **secante** (2 puntos); igual: **tangente**; mayor: **exterior**.

**Tangente a la circunferencia**: es perpendicular al radio en el punto de tangencia. Una circunferencia tangente al eje $x$ tiene $r=|k|$; tangente al eje $y$, $r=|h|$.`,
    },
    {
      id: 'parabola', titulo: 'Parábola',
      texto: r`**Definición**: lugar geométrico de los puntos del plano que **equidistan** de un punto fijo $F$ (foco) y de una recta fija $d$ (directriz) que no pasa por $F$.

$$d(P,F)=d(P,d)$$

Con la notación de la cátedra, $p$ es la **distancia del foco a la directriz** (el **parámetro**). Con vértice en el origen y eje focal el eje $x$: $F=\left(\frac p2,0\right)$, directriz $x=-\frac p2$, y la definición da

$$y^2=2px$$

**Elementos**: vértice $V$ (punto medio entre foco y directriz), foco $F$, directriz, eje focal (eje de simetría), **lado recto** (cuerda por el foco perpendicular al eje) de longitud $|2p|$, excentricidad $e=1$.

**Las cuatro orientaciones**, con vértice $V=(h,k)$:

| Ecuación | Eje focal | Abre hacia | Foco | Directriz |
|---|---|---|---|---|
| $(y-k)^2=2p(x-h)$, $p>0$ | $\parallel x$ | derecha | $(h+\frac p2,k)$ | $x=h-\frac p2$ |
| $(y-k)^2=-2p(x-h)$, $p>0$ | $\parallel x$ | izquierda | $(h-\frac p2,k)$ | $x=h+\frac p2$ |
| $(x-h)^2=2p(y-k)$, $p>0$ | $\parallel y$ | arriba | $(h,k+\frac p2)$ | $y=k-\frac p2$ |
| $(x-h)^2=-2p(y-k)$, $p>0$ | $\parallel y$ | abajo | $(h,k-\frac p2)$ | $y=k+\frac p2$ |

La variable que va **al cuadrado** es la que **no** es el eje: si está $y^2$, el eje focal es horizontal. El signo dice hacia dónde abre.

> Otros libros escriben $y^2=4px$ con $p$ = distancia del vértice al foco. Es la misma curva con otro nombre para $p$: en esta materia, $2p$ es el **lado recto**.`,
    },
    {
      id: 'elipse', titulo: 'Elipse',
      texto: r`**Definición**: lugar geométrico de los puntos del plano cuya **suma de distancias** a dos puntos fijos $F_1$ y $F_2$ (focos) es **constante** e igual a $2a$, con $2a>d(F_1,F_2)$.

$$d(P,F_1)+d(P,F_2)=2a$$

Con centro en el origen y focos en el eje $x$, $F_{1,2}=(\pm c,0)$, y llamando $b^2=a^2-c^2$:

$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\qquad(a>b)$$

**Elementos**: centro $C$; **vértices** $(\pm a,0)$ (extremos del **eje mayor**, de longitud $2a$); **covértices** $(0,\pm b)$ (extremos del **eje menor**, $2b$); focos $(\pm c,0)$ con $c^2=a^2-b^2$ (**distancia focal** $2c$); **excentricidad** $e=\frac ca$, con $0<e<1$ (cuanto más cerca de 0, más redonda); lado recto $\frac{2b^2}a$.

**Desplazada** con centro $(h,k)$:

$$\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1\ \ (\text{eje mayor}\parallel x)\qquad\frac{(x-h)^2}{b^2}+\frac{(y-k)^2}{a^2}=1\ \ (\text{eje mayor}\parallel y)$$

**El denominador mayor es siempre $a^2$** y está debajo de la variable del eje mayor. $\frac{x^2}{9}+\frac{y^2}{25}=1$ tiene el eje mayor sobre el eje $y$, con $a=5$.

Si $a=b$, $c=0$: los focos coinciden y la elipse es una **circunferencia** ($e=0$).`,
    },
    {
      id: 'hiperbola', titulo: 'Hipérbola',
      texto: r`**Definición**: lugar geométrico de los puntos del plano cuya **diferencia de distancias**, en valor absoluto, a dos puntos fijos (focos) es **constante** e igual a $2a$, con $2a<d(F_1,F_2)$.

$$|d(P,F_1)-d(P,F_2)|=2a$$

Con centro en el origen y focos $(\pm c,0)$, llamando $b^2=c^2-a^2$:

$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$$

**Elementos**: centro; **vértices** $(\pm a,0)$ (extremos del **eje real** o transverso, $2a$); extremos del **eje imaginario** o conjugado $(0,\pm b)$; focos $(\pm c,0)$ con $c^2=a^2+b^2$; excentricidad $e=\frac ca>1$; lado recto $\frac{2b^2}a$; **asíntotas** $y=\pm\frac bax$.

**Desplazada** con centro $(h,k)$:

$$\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1\ \ (\text{eje focal}\parallel x)\qquad\frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1\ \ (\text{eje focal}\parallel y)$$

con asíntotas $y-k=\pm\frac ba(x-h)$ o $y-k=\pm\frac ab(x-h)$ respectivamente.

**Acá $a$ no tiene por qué ser mayor que $b$**: $a^2$ es el denominador del término **positivo**. Eso decide hacia dónde abren las ramas. Si $a=b$, la hipérbola es **equilátera** y sus asíntotas son perpendiculares.

| | Elipse | Hipérbola |
|---|---|---|
| Relación | $c^2=a^2-b^2$ | $c^2=a^2+b^2$ |
| Cómo se sabe el eje | denominador mayor | término positivo |
| Excentricidad | $0<e<1$ | $e>1$ |`,
    },
    {
      id: 'general', titulo: 'Ecuación general y completar cuadrados',
      texto: r`Toda cónica con ejes paralelos a los ejes coordenados se escribe

$$Ax^2+Cy^2+Dx+Ey+F=0$$

**Clasificación por los coeficientes** (puede salir degenerada, siempre se confirma completando cuadrados):

- $A=C\neq0$: circunferencia (o un punto, o nada).
- $A$ y $C$ con el **mismo signo** y distintos: elipse (o un punto, o nada).
- $A$ y $C$ con **signos opuestos**: hipérbola (o dos rectas que se cortan).
- $A=0$ o $C=0$ (no ambos): parábola (o rectas paralelas, o nada).

**Completar cuadrados**, paso a paso con $4x^2+9y^2-48x+72y+144=0$:

1. Agrupar y sacar factor común el coeficiente del cuadrado: $4(x^2-12x)+9(y^2+8y)=-144$.
2. Sumar adentro el cuadrado de la mitad del coeficiente lineal, y compensar afuera multiplicado por el factor: $4(x^2-12x+36)+9(y^2+8y+16)=-144+144+144$.
3. Escribir los cuadrados: $4(x-6)^2+9(y+4)^2=144$.
4. Dividir por el término independiente: $\dfrac{(x-6)^2}{36}+\dfrac{(y+4)^2}{16}=1$.

Es una elipse con $C(6,-4)$, $a=6$ (eje mayor horizontal), $b=4$, $c=\sqrt{20}=2\sqrt5$, $e=\frac{\sqrt5}3$.

> El error más común es olvidarse de multiplicar por el factor al compensar: se sumó $4\cdot36$, no $36$.`,
    },
  ],
  ejercicios: [
    {
      fuente: '1.er parcial, 5/07/2018 (noche), práctica 1',
      enunciado: r`Identifique la cónica $9x^2-16y^2-18x-64y=199$, encuentre sus elementos y grafique.`,
      pasos: [
        r`$9(x^2-2x)-16(y^2+4y)=199$. Se completa: $9(x^2-2x+1)-16(y^2+4y+4)=199+9-64=144$.`,
        r`$9(x-1)^2-16(y+2)^2=144\Rightarrow\dfrac{(x-1)^2}{16}-\dfrac{(y+2)^2}{9}=1$.`,
        r`Hipérbola con eje focal $\parallel x$ (el positivo es el de $x$). $C(1,-2)$, $a=4$, $b=3$, $c=\sqrt{16+9}=5$.`,
        r`Vértices $(1\pm4,-2)$: $(-3,-2)$ y $(5,-2)$. Focos $(1\pm5,-2)$: $(-4,-2)$ y $(6,-2)$. $e=\frac54$. Asíntotas: $y+2=\pm\frac34(x-1)$.`,
      ],
      respuesta: r`Hipérbola $\frac{(x-1)^2}{16}-\frac{(y+2)^2}{9}=1$, con $C(1,-2)$, $V(-3,-2)$ y $(5,-2)$, $F(-4,-2)$ y $(6,-2)$, $e=\frac54$.`,
      lab: 'ecuacion-general',
    },
    {
      fuente: 'Integral, 28/02/2023, tema 2, ejercicio 6',
      enunciado: r`Si $9x^2-4y^2-18x-16y+29=0$ es la ecuación de una cónica, identifíquela y determine todos sus elementos.`,
      pasos: [
        r`$9(x^2-2x+1)-4(y^2+4y+4)=-29+9-16=-36$.`,
        r`$9(x-1)^2-4(y+2)^2=-36$. Dividiendo por $-36$: $\dfrac{(y+2)^2}{9}-\dfrac{(x-1)^2}{4}=1$.`,
        r`El signo cambió: ahora el término positivo es el de $y$. Hipérbola con eje focal **vertical**, $a=3$, $b=2$, $c=\sqrt{13}$.`,
      ],
      respuesta: r`$C(1,-2)$, $V(1,-5)$ y $(1,1)$, $F(1,-2\pm\sqrt{13})$, $e=\frac{\sqrt{13}}3$, asíntotas $y+2=\pm\frac32(x-1)$. Trampa: los coeficientes parecen de la hipérbola anterior, pero el término independiente da vuelta el eje.`,
      lab: 'ecuacion-general',
    },
    {
      fuente: '1.er parcial, 5/07/2018, tema 2, práctica 1 b',
      enunciado: r`Encuentre la ecuación de la circunferencia con centro en el vértice de la parábola $y^2+6x+10y+19=0$ que pasa por $(1,0)$.`,
      pasos: [
        r`$y^2+10y+25=-6x-19+25\Rightarrow(y+5)^2=-6x+6=-6(x-1)$.`,
        r`Parábola con $V(1,-5)$, eje $\parallel x$, abre a la izquierda, $2p=6$.`,
        r`Radio: $d((1,-5),(1,0))=5$.`,
      ],
      respuesta: r`$(x-1)^2+(y+5)^2=25$.`,
    },
    {
      fuente: 'Recuperación del 2.º parcial, 1/12/2022 (noche), práctica 4',
      enunciado: r`Escriba la ecuación de la elipse concéntrica con $x^2+6x+y^2+5=0$, tangente al eje $y$, con eje mayor sobre el eje de las abscisas y excentricidad $\frac{\sqrt5}3$.`,
      pasos: [
        r`$(x+3)^2+y^2=4$: el centro común es $C(-3,0)$.`,
        r`Eje mayor horizontal y tangente al eje $y$: el vértice está en $(0,0)$, así que $a=3$.`,
        r`$e=\frac ca=\frac{\sqrt5}3\Rightarrow c=\sqrt5$, y $b^2=a^2-c^2=9-5=4$.`,
      ],
      respuesta: r`$\dfrac{(x+3)^2}{9}+\dfrac{y^2}{4}=1$.`,
      lab: 'lugar-geometrico',
    },
    {
      fuente: '2.º parcial, 17/11/2022, tema 2, práctica 3',
      enunciado: r`Encuentre la parábola concéntrica con $x^2+y^2+8x-4y+4=0$, con eje focal paralelo al eje $x$, que abre hacia la izquierda y cuyo lado recto mide 6.`,
      pasos: [
        r`$(x+4)^2+(y-2)^2=16$: el "centro" de la parábola es su vértice, $V(-4,2)$.`,
        r`Eje $\parallel x$ y abre a la izquierda: $(y-k)^2=-2p(x-h)$. Lado recto $2p=6$.`,
      ],
      respuesta: r`$(y-2)^2=-6(x+4)$, con foco $\left(-\frac{11}2,2\right)$ y directriz $x=-\frac52$.`,
    },
    {
      fuente: '2.º parcial, 16/11/2023 (noche)',
      enunciado: r`Determine la posición de las rectas $3x+4y-6=0$, $3x+4y-31=0$ y $3x+4y-60=0$ respecto de la circunferencia $(x-2)^2+y^2=25$.`,
      pasos: [
        r`Centro $(2,0)$, radio $5$. $d=\frac{|3\cdot2+4\cdot0+C|}{5}=\frac{|6+C|}5$.`,
        r`$C=-6$: $d=0<5$, secante (pasa por el centro: es un diámetro).`,
        r`$C=-31$: $d=5$, tangente. $C=-60$: $d=\frac{54}5>5$, exterior.`,
      ],
      respuesta: r`Secante, tangente y exterior, en ese orden.`,
    },
  ],
  preguntas: [
    { id: 'm08-q1', p: r`¿Qué cónica es $\frac{x^2}{9}+\frac{y^2}{25}=1$?`, opciones: [r`Elipse con eje mayor sobre el eje $x$`, r`Elipse con eje mayor sobre el eje $y$, $a=5$`, r`Hipérbola`, r`Circunferencia de radio 3`], ok: 1, por: r`El denominador mayor ($25$) está debajo de $y^2$. Un final daba "$\frac{x^2}{3^2}+\frac{y^2}{5^2}=1$ es una elipse" como verdadero, y lo es.` },
    { id: 'm08-q2', p: r`En la hipérbola $\frac{y^2}{4}-\frac{x^2}{16}=1$, el eje focal es:`, opciones: [r`Horizontal, porque el denominador de $x^2$ es mayor`, r`Vertical: el término positivo es el de $y$`, r`No tiene: las hipérbolas solo tienen asíntotas`, r`Horizontal, porque el $x^2$ tiene el signo menos`], ok: 1, por: r`En la hipérbola no manda el denominador mayor sino el signo. Acá $a=2$ y $b=4$: $a<b$ está permitido.` },
    { id: 'm08-q3', p: r`$(y-1)^2=-8(x+2)$. ¿Dónde está el foco?`, opciones: [r`$(-4,1)$`, r`$(0,1)$`, r`$(-2,-1)$`, r`$(-6,1)$`], ok: 0, por: r`$V(-2,1)$, $2p=8\Rightarrow\frac p2=2$, abre a la izquierda: $F=(-2-2,1)$. La directriz es $x=0$.` },
    { id: 'm08-q4', p: r`$x^2+y^2-ay+4=0$ es una circunferencia real si y solo si:`, opciones: [r`$a>4$`, r`$|a|>4$`, r`$a\neq0$`, r`$a>2$`], ok: 1, por: r`$r^2=\frac{a^2}4-4>0\iff a^2>16$. Con $a=-5$ también funciona. Es de un final.` },
    { id: 'm08-q5', p: r`$4x^2+9y^2+8x+4=0$, después de completar cuadrados, es:`, opciones: [r`Una elipse`, r`Un punto`, r`El conjunto vacío`, r`Una hipérbola`], ok: 1, por: r`$4(x+1)^2+9y^2=0$: solo $(-1,0)$ la cumple. Los signos "dicen elipse", pero es una elipse **degenerada**.` },
    { id: 'm08-q6', p: r`Una elipse tiene focos a distancia 8 y 18 de uno de sus vértices del eje mayor. ¿Cuánto valen $a$ y $b$?`, opciones: [r`$a=13$, $b=12$`, r`$a=18$, $b=8$`, r`$a=13$, $b=5$`, r`$a=26$, $b=10$`], ok: 0, por: r`$a-c=8$ y $a+c=18$: $a=13$, $c=5$, $b=\sqrt{169-25}=12$. Salió en un 2.º parcial.` },
    { id: 'm08-q7', p: r`¿Qué pasa con la elipse cuando $e\to0$?`, opciones: [r`Se va convirtiendo en una parábola`, r`Se parece cada vez más a una circunferencia`, r`Se aplasta sobre el segmento del eje mayor`, r`Se abre en dos ramas, como una hipérbola`], ok: 1, por: r`$e=\frac ca\to0$ significa focos que se juntan en el centro: $b\to a$. Cuando $e\to1$ sí se aplasta.` },
    { id: 'm08-q8', p: r`¿Cuál es la excentricidad de cualquier parábola?`, opciones: [r`$0$`, r`$1$`, r`Depende de $p$`, r`Mayor que 1`], ok: 1, por: r`De la definición: $\frac{d(P,F)}{d(P,\text{directriz})}=1$. Un parcial lo daba como falso para ver si dudabas.` },
  ],
};

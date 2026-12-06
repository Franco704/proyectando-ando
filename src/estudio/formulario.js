// Hoja de fórmulas por módulo: [nombre, LaTeX], con la notación de la cátedra.
const r = String.raw;

export const FORMULARIO = [
  { modulo: 'm01', formulas: [
    ['Producto', r`c_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj},\qquad A_{m\times n}B_{n\times p}=C_{m\times p}`],
    ['Traspuesta', r`(A+B)^t=A^t+B^t,\quad(AB)^t=B^tA^t,\quad(A^t)^t=A`],
    ['Simétrica y antisimétrica', r`A^t=A,\qquad A^t=-A,\qquad A=\tfrac12(A+A^t)+\tfrac12(A-A^t)`],
    ['Márkov', r`X_{k+1}=TX_k,\qquad T\bar X=\bar X`],
  ] },
  { modulo: 'm02', formulas: [
    ['Orden 2', r`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`],
    ['Cofactor y Laplace', r`C_{ij}=(-1)^{i+j}M_{ij},\qquad|A|=\sum_{j}a_{ij}C_{ij}`],
    ['Propiedades', r`|A^t|=|A|,\quad|AB|=|A||B|,\quad|kA|=k^n|A|,\quad|A^{-1}|=\frac1{|A|}`],
  ] },
  { modulo: 'm03', formulas: [
    ['Inversa por adjunta', r`A^{-1}=\frac{1}{|A|}\operatorname{adj}A,\qquad\operatorname{adj}A=(C_{ij})^t`],
    ['Gauss-Jordan', r`(A\,|\,I)\ \longrightarrow\ (I\,|\,A^{-1})`],
    ['Propiedades', r`(AB)^{-1}=B^{-1}A^{-1},\quad(A^t)^{-1}=(A^{-1})^t`],
    ['Ecuaciones', r`AX=B\Rightarrow X=A^{-1}B,\qquad XA=B\Rightarrow X=BA^{-1}`],
  ] },
  { modulo: 'm04', formulas: [
    ['Rouché-Frobenius', r`r(A)=r(A^*)=n\ \text{SCD};\quad r(A)=r(A^*)<n\ \text{SCI};\quad r(A)\neq r(A^*)\ \text{SI}`],
    ['Cramer', r`x_j=\frac{|A_j|}{|A|},\quad|A|\neq0`],
    ['Mínimos cuadrados', r`A^tA\,\hat X=A^tB\ \Rightarrow\ \hat X=(A^tA)^{-1}A^tB`],
  ] },
  { modulo: 'm05', formulas: [
    ['Módulo y versor', r`|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2},\qquad\hat a=\frac{\vec a}{|\vec a|}`],
    ['Producto escalar', r`\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3=|\vec a||\vec b|\cos\alpha`],
    ['Cosenos directores', r`\cos\alpha=\frac{a_1}{|\vec a|},\ \cos\beta=\frac{a_2}{|\vec a|},\ \cos\gamma=\frac{a_3}{|\vec a|},\quad\textstyle\sum\cos^2=1`],
    ['Proyección', r`\operatorname{proy}_{\vec b}\vec a=\frac{\vec a\cdot\vec b}{|\vec b|^2}\,\vec b`],
    ['Producto vectorial', r`\vec a\times\vec b=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix},\quad|\vec a\times\vec b|=|\vec a||\vec b|\operatorname{sen}\alpha`],
    ['Producto mixto', r`[\vec a,\vec b,\vec c]=\vec a\cdot(\vec b\times\vec c)=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}`],
  ] },
  { modulo: 'm06', formulas: [
    ['Subespacio', r`W\neq\emptyset,\quad\vec u,\vec v\in W\Rightarrow\vec u+\vec v\in W,\quad k\vec u\in W`],
    ['Independencia lineal', r`\alpha_1\vec v_1+\dots+\alpha_k\vec v_k=\vec0\ \Rightarrow\ \alpha_1=\dots=\alpha_k=0`],
    ['Base y dimensión', r`B\ \text{LI y genera }V,\qquad\dim V=\#B`],
  ] },
  { modulo: 'm07', formulas: [
    ['Plano', r`\vec N\cdot(P-P_0)=0\ \Rightarrow\ Ax+By+Cz+D=0`],
    ['Recta en R³', r`P=P_0+\lambda\vec A,\qquad\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}`],
    ['Recta en R²', r`Ax+By+C=0,\qquad y=mx+b,\qquad m_1m_2=-1\ (\perp)`],
    ['Distancia punto-plano', r`d(P_1,\pi)=\frac{|Ax_1+By_1+Cz_1+D|}{\sqrt{A^2+B^2+C^2}}`],
    ['Distancia punto-recta', r`d(P_1,r)=\frac{|\vec A\times\overrightarrow{P_0P_1}|}{|\vec A|}`],
    ['Ángulos', r`\cos\theta_{\pi_1\pi_2}=\frac{|\vec N_1\cdot\vec N_2|}{|\vec N_1||\vec N_2|},\qquad\operatorname{sen}\theta_{r\pi}=\frac{|\vec A\cdot\vec N|}{|\vec A||\vec N|}`],
  ] },
  { modulo: 'm08', formulas: [
    ['Circunferencia', r`(x-h)^2+(y-k)^2=r^2,\qquad x^2+y^2+Dx+Ey+F=0`],
    ['Parábola', r`(y-k)^2=2p(x-h),\quad F\left(h+\tfrac p2,k\right),\quad\text{directriz }x=h-\tfrac p2`],
    ['Elipse', r`\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1,\quad a^2=b^2+c^2,\quad e=\frac ca<1`],
    ['Hipérbola', r`\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,\quad c^2=a^2+b^2,\quad e=\frac ca>1`],
    ['Asíntotas', r`y-k=\pm\frac ba(x-h)`],
    ['Lado recto', r`\text{parábola: }2p,\qquad\text{elipse e hipérbola: }\frac{2b^2}{a}`],
  ] },
  { modulo: 'm09', formulas: [
    ['Elipsoide', r`\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1`],
    ['Hiperboloides', r`\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1\ (\text{una hoja}),\qquad-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1\ (\text{dos hojas})`],
    ['Cono', r`\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=0`],
    ['Paraboloides', r`\frac{x^2}{a^2}+\frac{y^2}{b^2}=\frac zc\ (\text{elíptico}),\qquad\frac{x^2}{a^2}-\frac{y^2}{b^2}=\frac zc\ (\text{hiperbólico})`],
  ] },
  { modulo: 'm10', formulas: [
    ['Linealidad', r`T(\vec u+\vec v)=T(\vec u)+T(\vec v),\qquad T(k\vec u)=kT(\vec u)`],
    ['Matriz asociada', r`A=\big(T(\vec e_1)\ \cdots\ T(\vec e_n)\big),\qquad T(\vec x)=A\vec x`],
    ['Dimensiones', r`\dim\operatorname{Nu}T+\dim\operatorname{Im}T=\dim V`],
  ] },
  { modulo: 'm11', formulas: [
    ['Definición', r`A\vec v=\lambda\vec v,\quad\vec v\neq\vec0`],
    ['Ecuación característica', r`|A-\lambda I|=0`],
    ['Controles', r`\textstyle\sum\lambda_i=\operatorname{tr}A,\qquad\prod\lambda_i=|A|`],
    ['Diagonalización', r`A=PDP^{-1},\qquad A^k=PD^kP^{-1}`],
  ] },
];

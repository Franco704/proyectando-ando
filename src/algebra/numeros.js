// Números como los escribe la cátedra: fracciones exactas cuando el valor es racional "chico",
// coma decimal en lo demás. Las cuentas se hacen en punto flotante; acá solo se decide cómo mostrarlas.

export const EPS = 1e-9;
export const esCero = (x) => Math.abs(x) < EPS;
export const limpiar = (x) => (esCero(x) ? 0 : x);

// Aproximación racional por fracciones continuas: 0.3333333 -> [1, 3]. null si no hay una con denominador ≤ max.
export function racional(x, max = 1000) {
  if (!Number.isFinite(x)) return null;
  const s = Math.sign(x) || 1;
  let v = Math.abs(x), h0 = 0, h1 = 1, k0 = 1, k1 = 0;
  for (let i = 0; i < 40; i++) {
    const a = Math.floor(v);
    [h0, h1] = [h1, a * h1 + h0];
    [k0, k1] = [k1, a * k1 + k0];
    if (k1 > max) return null;
    if (Math.abs(h1 / k1 - Math.abs(x)) < 1e-9 * Math.max(1, Math.abs(x))) return [s * h1, k1];
    const resto = v - a;
    if (resto < 1e-12) break;
    v = 1 / resto;
  }
  return Math.abs(h1 / k1 - Math.abs(x)) < 1e-7 ? [s * h1, k1] : null;
}

const decimal = (x, d = 3) => String(+limpiar(x).toFixed(d)).replace('.', ',');

// Texto plano: "−3/4", "2", "1,414"
export function fr(x, d = 3) {
  x = limpiar(x);
  const q = racional(x);
  if (!q) return decimal(x, d).replace('-', '−');
  const [p, k] = q;
  return (k === 1 ? String(p) : `${p}/${k}`).replace('-', '−');
}

// LaTeX: "-\frac{3}{4}"
export function texFr(x, d = 3) {
  x = limpiar(x);
  const q = racional(x);
  if (!q) return decimal(x, d).replace(',', '{,}');
  const [p, k] = q;
  if (k === 1) return String(p);
  return `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${k}}`;
}

// Matriz en LaTeX con paréntesis (pmatrix), como en los prácticos.
export const texMatriz = (M, entorno = 'pmatrix') =>
  `\\begin{${entorno}}${M.map((f) => f.map((x) => texFr(x)).join('&')).join('\\\\')}\\end{${entorno}}`;

export const texVector = (v) => `(${v.map((x) => texFr(x)).join(',\\ ')})`;

// Raíz "linda": √8 -> 2√2. Devuelve texto LaTeX.
export function texRaiz(n) {
  if (esCero(n)) return '0';
  const entero = Math.round(n);
  if (Math.abs(n - entero) > EPS || entero < 0) return texFr(Math.sqrt(n));
  let fuera = 1, dentro = entero;
  for (let k = Math.floor(Math.sqrt(entero)); k > 1; k--) if (dentro % (k * k) === 0) { fuera = k; dentro /= k * k; break; }
  if (dentro === 1) return String(fuera);
  return `${fuera === 1 ? '' : fuera}\\sqrt{${dentro}}`;
}

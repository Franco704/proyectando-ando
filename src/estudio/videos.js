// Videos de YouTube de la cátedra por unidad (los links están en la carpeta de la materia). No tienen título propio:
// se numeran en el orden en que aparecen. shortcut: sin títulos, si alguien los mira y los rotula, agregarlos acá.
const V = (teoricos, practicos) => ({ teoricos: teoricos.split(' '), practicos: practicos.split(' ') });
export const VIDEOS = {
  1: V('2RJ5mBAEX_8 mMbkYuoTypA hUykTRqVkiU 4kl93_VQZ-8 w0NgXLXyYRg oJiZmj_9M68 NleGix4pPLo ocR-NKblHVs 6k2vY144ImY XiL70fzK9z0', 'cmbaqa2T9HI YHSl5Xmd1tE v894WpRGLkQ wfhxt0ccByM IyK6rrnEusI c4q1mN3K0g4 2kJ_1OoqhtQ zCDOJG9fgSc BribD6i7vpQ'),
  2: V('-lZkL6p1ZI8 QwcafvEAOyw Al_WbyKFpdI lLPcHVAqY80 k54ASqdBwKI', 'zo1pSDXqrmo IW90DfygZC4 em0ZWErimyU TONT2jMiZ1Q aBfJohxq1Xs T-iilAZV6bI 3SSWcOYeAns'),
  3: V('OwXHTmnWLFY 9vfv7hwCko8', '3DBxHVUEoPM T76ocnMRge4'),
  4: V('WHEg5ARfMT8 q3th_iTzRiA oxHUt7g9_FI UIsQir8CXas VJpuC000YeI smVGjdcMoYk v_8cxaXIU7s ekEfVWn2TKI', 'Izlbj39gmVA Pt2Xw66Vd6k YJ31Ee-xWnE 5l5UNGqoM-k dJWsUXruSbE 4zSMbzM6i7Q'),
  5: V('8bhelXiPWew mAUVQN6zemA Ig-_XN1pTWg', 'FRkRWHTxk9k SZesRnFIc3o'),
  6: V('-3Ts-GWZR-c kp9NVAHXmek 73UNQP17P5k 4jbfZMXeErA LIEmHsa00II P-PhOy9F7Sg', 'CnvE3tuU9KA 0v2Ax-jBFSA WOaj1_yQDxg'),
};
export const urlVideo = (id) => `https://www.youtube.com/watch?v=${id}`;

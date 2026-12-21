// Coordenadas del abanico de Hojas-PS-v3, con el lomo en (1337, 465).
type Edge = [number, number, number, number, number, number];
const edges: Edge[] = [
  [1520,389,1755,363,1860,237],
  [1490,400,1575,278,1626,134],
  [1453,365,1426,214,1400,155],
  [1404,363,1353,231,1307,190],
  [1366,353,1300,263,1230,226],
  [1322,342,1240,266,1160,262],
  [1282,331,1148,245,1044,342],
  [1240,357,1095,305,978,408],
  [1210,416,1083,361,956,418],
];
const clamp = (x: number) => Math.max(0, Math.min(1, x));

function mix(start: string, end: string, amount: number) {
  return '#' + [0,2,4].map(i => {
    const a = parseInt(start.slice(i,i+2),16);
    const b = parseInt(end.slice(i,i+2),16);
    return Math.round(a + (b-a)*amount).toString(16).padStart(2,'0');
  }).join('');
}

// Interpolación cúbica con tangentes compartidas entre posiciones consecutivas.
function edge(t: number): Edge {
  const k = Math.min(7, Math.floor(t));
  const u = t-k;
  return edges[k]!.map((a,i) => {
    const b = edges[k+1]![i]!;
    const left = k ? (b-edges[k-1]![i]!)/2 : 0;
    const right = k === 7 ? 0 : (edges[k+2]![i]!-a)/2;
    return a + (left + (3*(b-a)-2*left-right + (2*(a-b)+left+right)*u)*u)*u;
  }) as Edge;
}

export function sheet(z: number) {
  const [a,b,c,d,x,y] = edge(Math.min(8,z));
  const [e,f,g,h,X,Y] = edge(Math.max(0,z-1));
  // El borde posterior se acorta al curvarse la hoja.
  const u = 1-.215*Math.sin(Math.PI*clamp((z-1)/5.8));
  const v = 1-u;
  const px = 1337*v**3+3*e*v*v*u+3*g*v*u*u+X*u**3;
  const py = 465*v**3+3*f*v*v*u+3*h*v*u*u+Y*u**3;
  const curve = [
    a,b,c,d,x,y,(x+px)/2,(y+py)/2-Math.min(12,Math.hypot(x-px,y-py)*.18),px,py,
    1337*v*v+2*e*u*v+g*u*u,465*v*v+2*f*u*v+h*u*u,1337*v+e*u,465*v+f*u,
  ].map(value => Math.round(value*1000)/1000);
  const path = 'M1337 465 C'+curve.slice(0,6).join(' ')+' Q'+curve.slice(6,10).join(' ')+' C'+curve.slice(10).join(' ')+' 1337 465Z';
  const violet = clamp(1-Math.abs(z-1)*.84);
  const light = clamp((z-5)/2);
  const colors = [
    '#fffaff',mix('f4eeff','d492ff',violet),
    light ? mix('e4d6fc','fcfaff',light) : mix('e4d6fc','c783fa',violet),
    light ? mix('aa92da','c9b9ea',light) : mix('aa92da','883ccc',violet),
    '#58417d',
  ];
  const intensity = .45+.55*clamp((z-.6)/1.8)*clamp((8.9-z)/1.6);
  const center = .4+.155*Math.sin(z*1.85-1.3);
  const shine = [0,.17,.44,.17,0].map((alpha,i) => ({
    offset: center+(i-2)*.12, opacity: alpha*intensity,
  }));
  return {path, x, y, px, py, lightY:y-65*light, colors, shine};
}

export function folds(phase: number) {
  const wave = 10*Math.sin(phase*Math.PI/2);
  return [
    'M462 595 C760 '+(540+wave)+' 844 328 1088 400 C1026 449 991 600 777 623Z',
    'M301 617 C740 '+(351+wave)+' 793 '+(560-wave)+' 1007 415 Q860 561 660 607Z',
    'M1337 465 C1210 416 1083 361 956 418 S690 '+(560+wave)+' 392 597 L772 614 C1029 496 992 330 1337 465',
  ] as const;
}

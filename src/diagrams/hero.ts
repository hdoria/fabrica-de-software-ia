// Diagrams for the top of the page: the order of trust and the four rungs.
import { Sketch, type Hue } from '../lib/sketch';
import type { Diagram } from './steps';

export interface Layer {
  name: string;
  line: string;
  steps: [number, number];
  hue: Hue;
}

export const trustLayers: Layer[] = [
  { name: 'Seu código', line: 'Código limpo é a maior entrada do agente. Ele copia o que vê.', steps: [2, 3], hue: 'stone' },
  { name: 'Checagens', line: 'Regras de lint, tipos e testes barram o mesmo erro na segunda vez.', steps: [6, 7], hue: 'sky' },
  { name: 'Prova', line: 'O agente roda o app e mostra um screenshot.', steps: [6, 8], hue: 'sage' },
  { name: 'Um pouco de texto', line: 'Regras e skills, só para o que pede julgamento.', steps: [3, 7], hue: 'indigo' },
  { name: 'A fábrica', line: 'Tarefas entram, pull requests saem aprovados.', steps: [9, 10], hue: 'amber' },
];

/** Five stacked layers, the base widest, like a building you raise from the ground. */
export function trustStack(): Diagram {
  const s = new Sketch(21);
  const W = 640;
  const H = 400;
  const h = 56;
  const gap = 12;
  trustLayers.forEach((l, i) => {
    const w = 520 - i * 70;
    const x = (W - w) / 2;
    const y = H - 40 - (i + 1) * (h + gap) + gap;
    s.box(x, y, w, h, { fill: l.hue, sw: 2 });
    s.text(W / 2, y + h / 2 + 7, l.name, { size: 21, weight: 700 });
  });
  s.line(30, H - 34, W - 30, H - 32, { sw: 2.4 });
  s.text(W / 2, H - 6, 'comece por baixo', { size: 17, tone: 'soft' });
  return { sketch: s, width: W, height: H, title: 'Ordem de confiança: seu código, checagens, prova, um pouco de texto e a fábrica' };
}

export const rungs = [
  { name: 'Vibe coding', line: '"esqueça que o código existe" (Andrej Karpathy)', steps: 'Passos 1 e 2', hue: 'indigo' as Hue },
  { name: 'Programação com IA', line: 'Agentes escrevem o código. Você dirige e confere.', steps: 'Passos 3 a 5', hue: 'sage' as Hue },
  { name: 'Engenharia agêntica', line: 'O agente prova o próprio trabalho.', steps: 'Passos 6 a 8', hue: 'amber' as Hue },
  { name: 'Fábrica de software', line: 'Tarefas entram, pull requests saem aprovados.', steps: 'Passos 9 e 10', hue: 'sky' as Hue },
];

/** A path that climbs through four zones, one per rung, with a dot per step. */
export function climb(): Diagram {
  const s = new Sketch(22);
  const W = 1000;
  const H = 300;
  const zones = [
    { x: 30, w: 190 },
    { x: 240, w: 250 },
    { x: 510, w: 250 },
    { x: 780, w: 190 },
  ];
  zones.forEach((z, i) => {
    s.ellipse(z.x + z.w / 2, 180 - i * 18, z.w, 150, { fill: rungs[i].hue, stroke: rungs[i].hue, sw: 1.6 });
    s.line(z.x + 4, 52, z.x + z.w - 4, 52, { sw: 1.6 });
    s.line(z.x + 4, 52, z.x + 4, 60, { sw: 1.6 });
    s.line(z.x + z.w - 4, 52, z.x + z.w - 4, 60, { sw: 1.6 });
    s.text(z.x + z.w / 2, 38, rungs[i].name, { size: 19, weight: 700 });
  });
  const dots: [number, number][] = [
    [75, 175], [165, 205], [280, 160], [370, 200], [450, 140],
    [550, 175], [640, 130], [720, 160], [830, 105], [920, 125],
  ];
  const d = dots.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  s.path(d, { sw: 2.6 });
  dots.forEach(([x, y], i) => {
    s.ellipse(x, y, 30, 30, { paper: true });
    s.text(x, y + 6, String(i + 1), { size: 15, weight: 700 });
  });
  return { sketch: s, width: W, height: H, title: 'A subida em quatro degraus, com os dez passos do curso' };
}

/** Small drawn box for the progress bar and check lists. */
export function progressBox(done: boolean, seed: number): Diagram {
  const s = new Sketch(seed);
  s.box(3, 3, 20, 20, { fill: done ? 'indigo' : undefined, sw: 1.8 });
  return { sketch: s, width: 26, height: 26, title: '' };
}

// One hand-drawn diagram per step. Coordinates are in a 1000x500 canvas
// (800x400 for the later steps, like the original course).
import { Sketch } from '../lib/sketch';

export interface Diagram {
  sketch: Sketch;
  width: number;
  height: number;
  title: string;
}

const W = 1000;
const H = 500;

/** Bold label plus a softer sub-label under it. */
function caption(s: Sketch, x: number, y: number, head: string, sub?: string, size = 21) {
  s.text(x, y, head, { size, weight: 600 });
  if (sub) s.text(x, y + size * 1.15, sub, { size: size * 0.85, tone: 'soft' });
}

// S1: the ladder, four rungs, you are on one of them.
function step1(): Diagram {
  const s = new Sketch(1);
  const x1 = 330;
  const x2 = 480;
  s.line(x1, 30, x1 - 4, 478, { sw: 2.2 });
  s.line(x2, 30, x2 - 6, 478, { sw: 2.2 });
  const rungs: { y: number; hue: 'sky' | 'amber' | 'sage' | 'indigo'; name: string; sub: string }[] = [
    { y: 95, hue: 'sky', name: 'fábrica de software', sub: 'tarefas entram, PRs saem;\nvocê cuida das checagens' },
    { y: 200, hue: 'amber', name: 'engenharia agêntica', sub: 'agentes escrevem quase tudo;\nvocê planeja e confere' },
    { y: 305, hue: 'sage', name: 'programação com IA', sub: 'o agente escreve partes,\nvocê revisa tudo' },
    { y: 410, hue: 'indigo', name: 'vibe coding', sub: 'você para de ler\no código' },
  ];
  for (const r of rungs) {
    s.box(x1 - 2, r.y, x2 - x1, 18, { fill: r.hue, sw: 2 });
    s.text(x2 + 40, r.y + 8, r.name, { size: 22, weight: 600, anchor: 'start' });
    s.text(x2 + 40, r.y + 34, r.sub, { size: 18, tone: 'soft', anchor: 'start' });
  }
  s.brace(x1 - 34, 300, 438);
  s.text(x1 - 60, 372, 'você está\naqui', { size: 19, weight: 600, anchor: 'end' });
  s.arrow(215, 342, 320, 112, { via: [250, 180], dashed: true });
  s.text(150, 250, 'o caminho\ndo curso', { size: 18, tone: 'soft' });
  return { sketch: s, width: W, height: H, title: 'A escada: vibe coding, programação com IA, engenharia agêntica e fábrica de software' };
}

// S2: project under git, agent in the terminal, a commit per change.
function step2(): Diagram {
  const s = new Sketch(2);
  // project folder
  s.box(80, 140, 205, 115, { sw: 2.2 });
  s.box(80, 122, 76, 18, { fill: 'indigo', sw: 1.8 });
  s.scribbles(105, 180, [140, 100, 125], 22);
  caption(s, 182, 300, 'seu projeto', 'no git desde o início');
  s.arrow(300, 198, 375, 196);
  // terminal
  s.window(390, 125, 250, 130, 'indigo');
  s.text(410, 200, '$ claude', { size: 22, anchor: 'start', mono: true });
  s.line(408, 228, 560, 230, { sw: 1.4 });
  caption(s, 515, 300, 'agente no terminal', 'você aprova cada edição');
  s.text(722, 162, 'você aceita', { size: 19, tone: 'soft' });
  s.arrow(668, 196, 742, 196);
  // commits
  const cx = [780, 848, 916];
  s.line(cx[0], 196, cx[2], 196, { sw: 2 });
  cx.forEach((x) => s.ellipse(x, 196, 40, 40, { fill: 'sage', paper: true }));
  cx.forEach((x) => s.ellipse(x, 196, 40, 40, { fill: 'sage' }));
  caption(s, 848, 300, 'um commit por mudança', 'sua rede de segurança');
  s.arrow(870, 345, 190, 345, { via: [520, 415], dashed: true });
  s.text(520, 468, 'volte a qualquer commit', { size: 20, weight: 600 });
  return { sketch: s, width: W, height: H, title: 'Projeto no git, agente no terminal e um commit por mudança' };
}

// S3: what goes in CLAUDE.md and what stays out.
function step3(): Diagram {
  const s = new Sketch(3);
  s.text(70, 150, 'fica de fora', { size: 21, weight: 600, anchor: 'start' });
  const out = ['o que o código mostra', 'como cada arquivo funciona', 'a estrutura de pastas'];
  out.forEach((t, i) => {
    s.text(70, 200 + i * 44, t, { size: 18, tone: 'soft', anchor: 'start', plain: true });
    s.line(64, 194 + i * 44, 74 + t.length * 8.7, 197 + i * 44, { sw: 2 });
  });
  s.text(70, 352, 'ele lê isso\nno próprio código', { size: 18, tone: 'soft', anchor: 'start' });
  s.text(487, 52, 'entra', { size: 21, weight: 600 });
  s.doc(360, 72, 255, 315);
  s.text(392, 118, 'CLAUDE.md', { size: 23, weight: 700, anchor: 'start' });
  s.underline(390, 525, 128);
  s.text(392, 152, 'ou AGENTS.md', { size: 18, tone: 'soft', anchor: 'start' });
  const inside = ['como rodar', 'como testar', 'regras que ele não acha', 'o que é pronto'];
  inside.forEach((t, i) => {
    s.tick(402, 200 + i * 46, 'sage', 17);
    s.text(420, 206 + i * 46, t, { size: 18, anchor: 'start' });
  });
  s.text(487, 420, 'menos de 200 linhas', { size: 18, tone: 'soft' });
  s.text(695, 178, 'toda sessão', { size: 18, tone: 'soft' });
  s.arrow(635, 200, 755, 198);
  s.box(770, 160, 165, 78, { shadow: 'indigo' });
  s.text(852, 207, 'o agente', { size: 22, weight: 700 });
  s.text(852, 278, 'sabe montar\ne conferir', { size: 18, tone: 'soft' });
  return { sketch: s, width: W, height: H, title: 'O que entra no CLAUDE.md e o que fica de fora' };
}

// S4: grill me, spec, small tickets, fresh session.
function step4(): Diagram {
  const s = new Sketch(4);
  s.ellipse(160, 140, 165, 62);
  s.text(160, 147, 'uma pergunta', { size: 18 });
  s.ellipse(180, 222, 165, 62);
  s.text(180, 229, 'sua resposta', { size: 18 });
  s.arrow(70, 230, 80, 150, { via: [55, 190], dashed: true, head: 9 });
  caption(s, 170, 310, 'me interrogue', 'ele pergunta até\nconseguir escrever a spec', 21);
  s.arrow(275, 180, 315, 180);
  s.doc(330, 90, 125, 165);
  s.text(392, 130, 'SPEC.md', { size: 19, weight: 700 });
  s.scribbles(348, 165, [88, 70, 88, 60], 22);
  caption(s, 392, 310, 'a spec', 'escrita\npelo agente', 21);
  s.arrow(470, 180, 515, 180);
  [100, 152, 204].forEach((y, i) => {
    s.box(528 + i * 8, y, 130, 38, { shadow: 'amber' });
    s.line(545 + i * 8, y + 20, 640 + i * 8, y + 21, { sw: 1.4 });
  });
  caption(s, 605, 310, 'tickets pequenos', 'fatias finas,\numa por sessão', 21);
  s.arrow(700, 180, 745, 180);
  s.window(760, 110, 200, 125, 'sage');
  s.text(778, 185, '$ /clear', { size: 20, anchor: 'start', mono: true });
  caption(s, 860, 310, 'sessão nova', 'monta a partir da spec', 21);
  s.arrow(855, 400, 610, 400, { via: [735, 455], dashed: true });
  s.text(735, 485, 'próximo ticket', { size: 20, weight: 600 });
  return { sketch: s, width: W, height: H, title: 'Entrevista, spec, tickets pequenos e uma sessão nova por ticket' };
}

// S5: one task loops until the criteria pass, then a handoff.
function step5(): Diagram {
  const s = new Sketch(5);
  s.box(60, 30, 560, 120);
  s.text(80, 62, 'critérios de sucesso', { size: 20, weight: 700, anchor: 'start' });
  s.underline(78, 270, 72);
  s.checkbox(82, 88, 20);
  s.text(112, 105, 'os testes passam', { size: 18, anchor: 'start' });
  s.checkbox(302, 88, 20);
  s.text(332, 105, 'o comportamento funciona', { size: 18, anchor: 'start' });
  s.checkbox(82, 118, 20);
  s.text(112, 135, 'nada mais mudou', { size: 18, anchor: 'start' });
  s.arrow(180, 158, 182, 190, { head: 9 });
  s.loop(195, 290, 95);
  s.text(195, 287, 'uma tarefa', { size: 21, weight: 700 });
  s.text(195, 312, 'montar, testar,\ncorrigir', { size: 15, tone: 'soft' });
  s.text(195, 420, 'até todas as caixas marcadas', { size: 17, tone: 'soft' });
  s.text(365, 262, 'tarefa pronta', { size: 17, tone: 'soft' });
  s.arrow(305, 285, 420, 285);
  s.box(435, 225, 140, 115);
  s.box(551, 225, 24, 24, { fill: 'crimson', sw: 1.4 });
  s.text(450, 255, 'handoff', { size: 20, weight: 700, anchor: 'start' });
  s.scribbles(450, 285, [105, 80], 22);
  s.text(505, 375, 'o que a próxima\nsessão precisa', { size: 17, tone: 'soft' });
  s.arrow(590, 285, 645, 285);
  s.loop(755, 290, 95);
  s.text(755, 287, 'próxima tarefa', { size: 21, weight: 700 });
  s.text(755, 313, 'sessão nova', { size: 16, tone: 'soft' });
  s.text(755, 420, 'começa pela nota', { size: 17, tone: 'soft' });
  s.arrow(865, 290, 940, 290, { dashed: true });
  return { sketch: s, width: W, height: H, title: 'Uma tarefa por sessão, em loop até os critérios passarem, com handoff para a próxima' };
}

// S6: write, run the checks, show proof; failures go back in.
function step6(): Diagram {
  const s = new Sketch(6);
  s.box(60, 200, 210, 110, { shadow: 'amber' });
  s.text(165, 250, 'O agente\nescreve o código', { size: 21, weight: 700 });
  s.arrow(282, 250, 352, 250);
  s.box(365, 175, 250, 160, { shadow: 'sky' });
  s.text(490, 228, 'Roda as checagens', { size: 22, weight: 700 });
  s.text(490, 268, 'testes, lint e\no próprio app', { size: 18, tone: 'soft' });
  s.text(665, 120, 'passou', { size: 19, tone: 'soft' });
  s.arrow(630, 175, 690, 120, { via: [650, 135] });
  s.box(705, 40, 240, 140, { shadow: 'sage' });
  s.text(825, 90, 'Mostra a prova', { size: 22, weight: 700 });
  s.text(825, 125, 'um screenshot ou\na saída do comando', { size: 18, tone: 'soft' });
  s.text(825, 245, 'Pronto é prova', { size: 21, weight: 700 });
  s.underline(752, 898, 257);
  s.text(825, 290, 'que você vê,\nnão "compila"', { size: 18, tone: 'soft' });
  s.arrow(490, 345, 165, 320, { via: [330, 405], dashed: true });
  s.text(330, 465, 'falhou: o erro volta para ele', { size: 19, weight: 600 });
  return { sketch: s, width: W, height: H, title: 'O agente escreve, roda as checagens e mostra a prova; a falha volta como entrada' };
}

const W2 = 800;
const H2 = 400;

// S7: skills, slash commands, hooks and MCP around the agent.
function step7(): Diagram {
  const s = new Sketch(7);
  s.box(320, 165, 160, 70, { shadow: 'indigo' });
  s.text(400, 207, 'Seu agente', { size: 21, weight: 700 });
  const items: { x: number; y: number; head: string; sub: string; hue: 'sage' | 'amber' | 'crimson' | 'sky'; ax: number; ay: number }[] = [
    { x: 120, y: 60, head: 'Skills', sub: 'saber que ele carrega\nquando serve', hue: 'sage', ax: 318, ay: 172 },
    { x: 680, y: 60, head: 'Slash commands', sub: 'uma palavra roda\numa rotina salva', hue: 'amber', ax: 482, ay: 172 },
    { x: 120, y: 300, head: 'Hooks', sub: 'regras que rodam\ntoda vez', hue: 'crimson', ax: 318, ay: 230 },
    { x: 680, y: 300, head: 'MCP', sub: 'ferramentas de fora:\nnavegador, docs', hue: 'sky', ax: 482, ay: 230 },
  ];
  for (const it of items) {
    s.ellipse(it.x, it.y + 8, 30, 30, { fill: it.hue });
    s.text(it.x, it.y + 52, it.head, { size: 20, weight: 700 });
    s.text(it.x, it.y + 76, it.sub, { size: 16, tone: 'soft' });
    const fromX = it.x < 400 ? it.x + 90 : it.x - 90;
    s.arrow(fromX, it.y + 40, it.ax, it.ay, { head: 9 });
  }
  s.text(400, 375, 'Regra inegociável vai num hook', { size: 19, weight: 600 });
  return { sketch: s, width: W2, height: H2, title: 'Skills, slash commands, hooks e MCP em volta do agente' };
}

// S8: a fresh reviewer checks the diff against the spec; you decide.
function step8(): Diagram {
  const s = new Sketch(8);
  s.doc(40, 40, 120, 90);
  s.text(100, 95, 'SPEC.md', { size: 18, weight: 700 });
  s.box(40, 190, 150, 90);
  s.line(58, 222, 150, 222, { color: 'sage', sw: 3 });
  s.line(58, 244, 130, 244, { color: 'crimson', sw: 3 });
  s.text(115, 310, 'Seu diff', { size: 19, weight: 700 });
  s.text(115, 333, 'a mudança do agente', { size: 15, tone: 'soft' });
  s.arrow(170, 90, 300, 170, { head: 9 });
  s.arrow(200, 235, 300, 200, { head: 9 });
  s.box(310, 140, 190, 100, { shadow: 'sky' });
  s.text(405, 180, 'Um revisor novo', { size: 19, weight: 700 });
  s.text(405, 205, 'nunca viu o chat,\nconfere com a spec', { size: 15, tone: 'soft' });
  s.arrow(512, 190, 585, 190);
  s.box(600, 140, 160, 100, { shadow: 'sage' });
  s.text(680, 185, 'Você decide', { size: 20, weight: 700 });
  s.text(680, 212, 'o que entra', { size: 15, tone: 'soft' });
  s.text(405, 330, 'desfazer: /rewind ou git', { size: 16, tone: 'soft' });
  s.arrow(600, 275, 205, 285, { via: [405, 300], dashed: true, head: 9 });
  s.box(620, 300, 120, 44, { fill: 'crimson' });
  s.text(680, 328, 'rm -rf', { size: 17, mono: true, weight: 700, plain: true });
  s.line(612, 296, 748, 350, { sw: 2.6 });
  s.text(680, 375, 'um hook barra antes', { size: 15, tone: 'soft' });
  return { sketch: s, width: W2, height: H2, title: 'Um revisor novo confere o diff contra a spec, e você decide o que entra' };
}

// S9: day shift plans, night shift agents build in parallel worktrees.
function step9(): Diagram {
  const s = new Sketch(9);
  s.text(110, 50, 'Turno do dia', { size: 20, weight: 700 });
  s.box(40, 80, 140, 95, { shadow: 'amber' });
  s.text(110, 118, 'Você planeja', { size: 17, weight: 700 });
  s.text(110, 142, 'e escreve\nos tickets', { size: 14, tone: 'soft' });
  s.line(225, 40, 225, 360, { dashed: true });
  s.text(480, 50, 'Turno da noite', { size: 20, weight: 700 });
  const hues: ('indigo' | 'sage' | 'sky')[] = ['indigo', 'sage', 'sky'];
  [95, 175, 255].forEach((y, i) => {
    s.arrow(190, 128, 262, y + 20, { head: 8 });
    s.box(270, y, 228, 42, { shadow: hues[i] });
    s.text(384, y + 27, `Agente ${i + 1}, worktree própria`, { size: 14, weight: 600 });
    s.arrow(510, y + 21, 600, 200 + (i - 1) * 12, { head: 8 });
  });
  s.line(610, 200, 770, 200, { sw: 3 });
  [640, 700, 755].forEach((x) => {
    s.ellipse(x, 200, 24, 24, { paper: true });
    s.ellipse(x, 200, 24, 24, { fill: 'sage' });
  });
  s.text(690, 240, 'branch main', { size: 16, weight: 700 });
  s.text(480, 360, 'Os três trabalham ao mesmo tempo', { size: 18, weight: 600 });
  return { sketch: s, width: W2, height: H2, title: 'Você planeja de dia e três agentes trabalham à noite, cada um na sua worktree' };
}

// S10: the factory line from ticket to merge.
function step10(): Diagram {
  const s = new Sketch(10);
  const steps: { name: string; hue: 'indigo' | 'sage' | 'amber' | 'sky' | 'crimson' | 'stone' }[] = [
    { name: 'Ticket', hue: 'indigo' },
    { name: 'Plano', hue: 'sage' },
    { name: 'Código', hue: 'amber' },
    { name: 'Teste', hue: 'sky' },
    { name: 'Revisão', hue: 'crimson' },
    { name: 'Merge', hue: 'stone' },
  ];
  const step = 130;
  steps.forEach((st, i) => {
    const x = 30 + i * step;
    s.box(x, 140, 96, 60, { shadow: st.hue });
    s.text(x + 48, 177, st.name, { size: 17, weight: 700 });
    if (i < steps.length - 1) s.arrow(x + 110, 170, x + step - 4, 170, { head: 8 });
  });
  s.arrow(30 + 4 * step + 30, 215, 30 + 2 * step + 60, 215, { via: [30 + 3 * step + 50, 300], dashed: true, head: 9 });
  s.text(30 + 3 * step + 50, 318, 'teste ou revisão falhou: volta ao código', { size: 15, tone: 'soft' });
  s.text(30 + 5 * step + 50, 100, 'Risco baixo entra sozinho.\nO resto espera você.', { size: 15, weight: 600 });
  s.text(400, 375, 'A cada erro, melhore as checagens.', { size: 19, weight: 600 });
  return { sketch: s, width: W2, height: H2, title: 'A linha da fábrica: ticket, plano, código, teste, revisão e merge' };
}

export const stepDiagrams: Record<number, () => Diagram> = {
  1: step1,
  2: step2,
  3: step3,
  4: step4,
  5: step5,
  6: step6,
  7: step7,
  8: step8,
  9: step9,
  10: step10,
};

// Small client behaviour: progress, check lists, quiz, tool picker,
// copy buttons, glossary popovers and draw-on-scroll for sketches.
// Storage can be missing (private mode, blocked site data), so every access is guarded.

const store = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: state lives only in this page view */
    }
  },
};

const $$ = <T extends Element>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

// Check lists and progress
const checks: Record<string, boolean> = store.get('fsia-checks', {});

function stepDone(n: number) {
  const boxes = $$<HTMLInputElement>(`[data-check^="${n}-"]`);
  return boxes.length > 0 && boxes.every((b) => b.checked);
}

function renderProgress() {
  let count = 0;
  for (let n = 1; n <= 10; n++) {
    const done = stepDone(n);
    if (done) count++;
    const link = document.querySelector(`[data-box="${n}"]`);
    link?.classList.toggle('done', done);
    link?.setAttribute('aria-label', done ? `Passo ${n}, feito` : `Passo ${n}`);
  }
  $$('[data-done-count]').forEach((el) => (el.textContent = String(count)));
}

$$<HTMLInputElement>('[data-check]').forEach((box) => {
  box.checked = Boolean(checks[box.dataset.check!]);
  box.addEventListener('change', () => {
    checks[box.dataset.check!] = box.checked;
    store.set('fsia-checks', checks);
    renderProgress();
  });
});
renderProgress();

// Order of trust tabs
const tabs = $$<HTMLButtonElement>('[data-layer]');
tabs.forEach((tab) =>
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    $$<HTMLElement>('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== tab.dataset.layer));
  }),
);

// Quiz: first "not yet" is the step to start with
const answers: Record<string, 'yes' | 'no'> = store.get('fsia-quiz', {});
function renderQuiz() {
  const items = $$<HTMLElement>('[data-quiz]');
  let first: number | null = null;
  let answered = 0;
  items.forEach((li) => {
    const a = answers[li.dataset.quiz!];
    if (a) answered++;
    $$<HTMLButtonElement>('[data-answer]', li).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.answer === a)));
    if (a === 'no' && first === null) first = Number(li.dataset.quiz);
  });
  const all = answered === items.length;
  if (first === null && all) first = 10;
  const empty = document.querySelector<HTMLElement>('[data-quiz-empty]');
  const out = document.querySelector<HTMLElement>('[data-quiz-out]');
  if (!empty || !out) return;
  empty.hidden = first !== null;
  out.hidden = first === null;
  if (first !== null) {
    const link = out.querySelector<HTMLAnchorElement>('[data-quiz-link]')!;
    link.textContent = String(first);
    link.href = `#s${first}`;
    out.querySelector('[data-quiz-prefix]')!.textContent = all ? 'Comece pelo passo' : 'Por enquanto, comece pelo passo';
  }
}
$$<HTMLButtonElement>('[data-answer]').forEach((b) =>
  b.addEventListener('click', () => {
    const li = b.closest<HTMLElement>('[data-quiz]')!;
    answers[li.dataset.quiz!] = b.dataset.answer as 'yes' | 'no';
    store.set('fsia-quiz', answers);
    renderQuiz();
  }),
);
renderQuiz();

// Tool picker: shows the instructions for one tool
let tool: string = store.get('fsia-tool', 'Claude Code');
function renderTool() {
  $$<HTMLButtonElement>('[data-tool]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.tool === tool)));
  $$<HTMLElement>('.variants').forEach((v) => {
    let any = false;
    $$<HTMLElement>('[data-variant]', v).forEach((el) => {
      const show = el.dataset.variant === tool || el.dataset.variant === '';
      el.hidden = !show;
      if (show) any = true;
    });
    const none = v.querySelector<HTMLElement>('.variant-none');
    if (none) none.style.display = any ? 'none' : 'block';
  });
}
$$<HTMLButtonElement>('[data-tool]').forEach((b) =>
  b.addEventListener('click', () => {
    tool = b.dataset.tool!;
    store.set('fsia-tool', tool);
    renderTool();
  }),
);
renderTool();

// Copy helpers
async function copy(text: string, button: HTMLElement, label: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  button.textContent = 'Copiado';
  setTimeout(() => (button.textContent = label), 1600);
}

$$<HTMLButtonElement>('[data-copy]').forEach((b) =>
  b.addEventListener('click', () => {
    const code = b.closest('.code')?.querySelector('code')?.textContent ?? '';
    copy(code, b, 'Copiar');
  }),
);

interface StepPrompt {
  title: string;
  n: number;
  intro: string;
  actions: { n: number; common: string; byTool: Record<string, string> }[];
  check: string[];
}

function buildPrompt(p: StepPrompt) {
  const lines = [
    `Me conduza pelo passo ${p.n} do curso "Fábrica de software com IA": ${p.title}.`,
    `Uso ${tool}. Faça uma ação de cada vez, neste repo, e me mostre o resultado antes de seguir para a próxima.`,
    '',
  ];
  if (p.intro) lines.push(p.intro, '');
  for (const a of p.actions) {
    lines.push(a.common);
    const own = a.byTool[tool];
    if (own) lines.push('', own);
    lines.push('');
  }
  if (p.check.length) {
    lines.push('No fim, confira comigo:');
    p.check.forEach((c) => lines.push(`- ${c}`));
  }
  return lines.join('\n').trim() + '\n';
}

$$<HTMLButtonElement>('[data-copy-step]').forEach((b) =>
  b.addEventListener('click', () => {
    const el = document.querySelector(`[data-step-prompt="${b.dataset.copyStep}"]`);
    if (!el?.textContent) return;
    copy(buildPrompt(JSON.parse(el.textContent) as StepPrompt), b, 'Copiar o passo inteiro');
  }),
);

// Glossary popover
const pop = document.querySelector<HTMLElement>('.pop');
let openTerm: HTMLElement | null = null;
function showTerm(term: HTMLElement) {
  if (!pop) return;
  openTerm = term;
  pop.innerHTML = '';
  const def = document.createElement('p');
  def.textContent = term.dataset.def ?? '';
  const seen = document.createElement('a');
  seen.href = `#s${term.dataset.step}`;
  seen.textContent = `Visto no passo ${term.dataset.step}`;
  pop.append(def, seen);
  pop.hidden = false;
  const r = term.getBoundingClientRect();
  const w = Math.min(340, window.innerWidth - 32);
  pop.style.width = `${w}px`;
  pop.style.left = `${Math.max(16, Math.min(r.left + window.scrollX, window.scrollX + window.innerWidth - w - 16))}px`;
  pop.style.top = `${r.bottom + window.scrollY + 8}px`;
}
function hideTerm() {
  if (pop) pop.hidden = true;
  openTerm = null;
}
$$<HTMLElement>('.term').forEach((t) => {
  t.addEventListener('click', (e) => {
    e.stopPropagation();
    if (openTerm === t) hideTerm();
    else showTerm(t);
  });
  t.addEventListener('mouseenter', () => matchMedia('(hover: hover)').matches && showTerm(t));
  t.addEventListener('mouseleave', () => matchMedia('(hover: hover)').matches && hideTerm());
});
document.addEventListener('click', (e) => {
  if (openTerm && !pop?.contains(e.target as Node)) hideTerm();
});
document.addEventListener('keydown', (e) => e.key === 'Escape' && hideTerm());

// Draw sketches when they scroll into view
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('drawn');
        io.unobserve(e.target);
      }
    }),
  { rootMargin: '0px 0px -10% 0px' },
);
$$('[data-draw]').forEach((el) => io.observe(el));

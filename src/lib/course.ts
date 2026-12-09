// Reads the translated course (content/pt/part-*.md) and splits it into
// an intro, ten steps and the closing sources list.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';
import { createCssVariablesTheme, createHighlighter } from 'shiki';

const contentDir = join(process.cwd(), 'content', 'pt');

export const tools = ['Claude Code', 'Codex', 'Antigravity', 'Cursor', 'Copilot'] as const;

export interface Action {
  n: number;
  /** Markdown shared by every tool. */
  common: string;
  /** Markdown per tool, keyed by the italic label ("Claude Code", "Qualquer agente"...). */
  byTool: Record<string, string>;
}

export interface Step {
  n: number;
  title: string;
  level: string;
  goal: string;
  why: string;
  actions: Action[];
  actionsIntro: string;
  ready: string;
  check: string[];
  mistakes: string;
  sources: string;
}

export interface Course {
  title: string;
  intro: string;
  steps: Step[];
  sources: string;
  markdown: string;
}

export function readCourseMarkdown(): string {
  const files = readdirSync(contentDir)
    .filter((f) => /^part-[a-z]\.md$/.test(f))
    .sort();
  return files.map((f) => readFileSync(join(contentDir, f), 'utf8').trim()).join('\n\n') + '\n';
}

/** Splits markdown into `### Heading` sections, ignoring headings inside code fences. */
function sections(md: string, level: string): { head: string; body: string }[] {
  const out: { head: string; body: string }[] = [];
  let fence: string | null = null;
  let cur = { head: '', body: [] as string[] };
  for (const line of md.split('\n')) {
    const f = line.match(/^(`{3,}|~{3,})/);
    if (f) {
      if (!fence) fence = f[1];
      else if (line.startsWith(fence) && line.trim() === fence) fence = null;
    }
    if (!fence && line.startsWith(level + ' ')) {
      out.push({ head: cur.head, body: cur.body.join('\n').trim() });
      cur = { head: line.slice(level.length + 1).trim(), body: [] };
    } else cur.body.push(line);
  }
  out.push({ head: cur.head, body: cur.body.join('\n').trim() });
  return out;
}

/** Splits "Faça agora" into numbered actions and, inside each, per-tool variants. */
function parseActions(md: string): { intro: string; actions: Action[] } {
  const parts = md.split(/\n(?=\*\*\d+\.\*\*)/);
  const intro = parts[0].match(/^\*\*\d+\.\*\*/) ? '' : parts.shift()!.trim();
  const actions = parts.map((p) => {
    const n = Number(p.match(/^\*\*(\d+)\.\*\*/)?.[1] ?? 0);
    const blocks = p.split(/\n(?=\*[A-ZÀ-Ú][^*\n]{1,30}\.\*)/);
    const common: string[] = [blocks.shift()!.trim()];
    const byTool: Record<string, string> = {};
    for (const b of blocks) {
      const m = b.match(/^\*([^*]+)\.\*\s*/)!;
      const tool = m[1].trim();
      if (!(tools as readonly string[]).includes(tool)) {
        common.push(b.trim());
        continue;
      }
      byTool[tool] = (byTool[tool] ? byTool[tool] + '\n\n' : '') + b.slice(m[0].length).trim();
    }
    return { n, common: common.join('\n\n'), byTool };
  });
  return { intro, actions };
}

function listItems(md: string): string[] {
  return md
    .split('\n')
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2).trim());
}

function find(secs: { head: string; body: string }[], ...names: string[]) {
  return secs.find((s) => names.some((n) => s.head.toLowerCase().startsWith(n.toLowerCase())))?.body ?? '';
}

export function loadCourse(): Course {
  const markdown = readCourseMarkdown();
  const top = sections(markdown, '##');
  const title = (markdown.match(/^# (.+)$/m)?.[1] ?? '').trim();
  const intro = top[0].body.replace(/^# .+$/m, '').replace(/\n---\s*$/, '').trim();
  const steps: Step[] = [];
  let sources = '';
  for (const sec of top.slice(1)) {
    const m = sec.head.match(/^S(\d+)\.\s*(.+)$/);
    if (!m) {
      if (/^fontes/i.test(sec.head)) sources = sec.body;
      continue;
    }
    const body = sec.body.replace(/\n---\s*$/, '');
    const subs = sections(body, '###');
    const head = subs[0].body;
    const { intro: actionsIntro, actions } = parseActions(find(subs, 'Faça agora'));
    steps.push({
      n: Number(m[1]),
      title: m[2].trim(),
      level: head.match(/^Nível:\s*(.+)$/m)?.[1].trim() ?? '',
      goal: head.match(/\*\*Depois deste passo você consegue\*\*\s*(.+)$/m)?.[1].trim() ?? '',
      why: find(subs, 'Por que importa'),
      actions,
      actionsIntro,
      ready: find(subs, 'Arquivos prontos'),
      check: listItems(find(subs, 'Confira')),
      mistakes: find(subs, 'Erros comuns'),
      sources: find(subs, 'Fontes'),
    });
  }
  return { title, intro, steps, sources, markdown };
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Token colors come from CSS variables (global.css), so the palette and dark mode stay in one place.
const theme = createCssVariablesTheme({ name: 'fsia', variablePrefix: '--shiki-', fontStyle: true });
const highlighter = await createHighlighter({
  themes: [theme],
  langs: ['bash', 'json', 'markdown', 'powershell', 'python', 'ts', 'yaml'],
});
const highlighted = new Set(highlighter.getLoadedLanguages());

export const codeBody = (text: string, lang: string | undefined) =>
  lang && highlighted.has(lang)
    ? highlighter.codeToHtml(text, { lang, theme: 'fsia' })
    : `<pre><code>${escape(text)}</code></pre>`;

const marked = new Marked({
  gfm: true,
  renderer: {
    code({ text, lang }) {
      const label = lang && !['text', 'markdown'].includes(lang) ? lang : '';
      return `<div class="code"><div class="code-bar"><span>${escape(label)}</span><button type="button" class="copy" data-copy>Copiar</button></div>${codeBody(text, lang)}</div>`;
    },
    link({ href, tokens }) {
      const inner = this.parser.parseInline(tokens);
      const external = /^https?:/.test(href);
      return `<a href="${escape(href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;
    },
  },
});

export const md = (s: string) => marked.parse(s, { async: false }) as string;
export const mdInline = (s: string) => marked.parseInline(s, { async: false }) as string;

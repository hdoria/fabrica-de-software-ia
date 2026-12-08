// Text that exists only on the web page (diagram captions, glossary),
// translated into content/pt/page-strings.md.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Term {
  term: string;
  def: string;
  step: number;
}

export interface PageStrings {
  captions: string[];
  glossary: Term[];
}

export function loadPageStrings(): PageStrings {
  const text = readFileSync(join(process.cwd(), 'content', 'pt', 'page-strings.md'), 'utf8');
  const captions = [...text.matchAll(/^CAPTION:\s*(.+)$/gm)].map((m) => m[1].trim());
  const glossary: Term[] = [];
  for (const line of text.split('\n')) {
    const parts = line.split('::').map((p) => p.trim());
    if (parts.length !== 3) continue;
    const step = Number(parts[2].match(/\d+/)?.[0] ?? 0);
    if (!step) continue;
    glossary.push({ term: parts[0].replace(/^[-*]\s*/, ''), def: parts[1], step });
  }
  return { captions, glossary };
}

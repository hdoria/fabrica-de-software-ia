// Marks the first use of each glossary term in the page prose with a dotted
// underline that opens its definition. Runs on rendered HTML at build time.
import type { Term } from './page-strings';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Elements whose text never gets a term marker. */
const SKIP = new Set(['code', 'pre', 'a', 'h1', 'h2', 'h3', 'h4', 'button', 'span']);

export interface GlossaryMarker {
  mark(html: string): string;
}

export function applyGlossary(terms: Term[]): GlossaryMarker {
  const seen = new Set<string>();
  // Longest first, so "agente de código" wins over "agente".
  const sorted = [...terms].sort((a, b) => b.term.length - a.term.length);
  return {
    mark(html: string) {
      const tokens = html.split(/(<[^>]+>)/);
      const stack: string[] = [];
      for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (t.startsWith('<')) {
          const m = t.match(/^<\/?([a-z0-9]+)/i);
          if (!m) continue;
          const tag = m[1].toLowerCase();
          if (t.startsWith('</')) {
            const at = stack.lastIndexOf(tag);
            if (at >= 0) stack.length = at;
          } else if (!t.endsWith('/>') && !['br', 'img', 'hr', 'input'].includes(tag)) stack.push(tag);
          continue;
        }
        if (!t.trim() || stack.some((s) => SKIP.has(s))) continue;
        // Find matches on the original text, keep the ones that do not overlap, then splice.
        const hits: { at: number; len: number; term: Term }[] = [];
        for (const term of sorted) {
          if (seen.has(term.term)) continue;
          const re = new RegExp(`(^|[^\\p{L}\\p{N}_.-])(${escapeRe(term.term)})(?![\\p{L}\\p{N}_])`, 'iu');
          const hit = t.match(re);
          if (!hit || hit.index === undefined) continue;
          const at = hit.index + hit[1].length;
          const len = hit[2].length;
          if (hits.some((h) => at < h.at + h.len && h.at < at + len)) continue;
          seen.add(term.term);
          hits.push({ at, len, term });
        }
        let text = t;
        for (const h of hits.sort((a, b) => b.at - a.at)) {
          const word = text.slice(h.at, h.at + h.len);
          const marker = `<button type="button" class="term" data-def="${escape(h.term.def)}" data-step="${h.term.step}">${word}</button>`;
          text = text.slice(0, h.at) + marker + text.slice(h.at + h.len);
        }
        tokens[i] = text;
      }
      return tokens.join('');
    },
  };
}

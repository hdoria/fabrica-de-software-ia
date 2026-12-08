# Translation brief: Fábrica de software com IA (pt-BR)

Portuguese (Brazil) translation and adaptation of the course "AI Software Factory, from zero"
(https://ai-software-factory.fullist.dev), published by Hugo Doria with credit and a link to the original.

## Before you write anything

Read these in full, in this order. They define the voice and the banned mechanics:

1. /Users/hdoria/projects/hugo-os/resources/dna-da-voz.md
2. /Users/hdoria/projects/hugo-os/resources/voice-profile-hugo-doria.md
3. /Users/hdoria/projects/hugo-os/resources/learnings/escrita-e-voz.md
4. /Users/hdoria/projects/conteudo-hdoria/banidas.txt (banned words)

## Voice

- Hugo's voice: direct, second person ("você"), short sentences, concrete, no hype. It is a course for
  Brazilian developers and beginners, so it reads like a senior engineer explaining to a colleague.
- Hard rules: no em dash or en dash used as punctuation (no "—" nor " – "), no emoji, none of the
  banned words. Use comma, period, colon or parentheses instead.
- Adapt, do not transliterate. Keep every fact, number, name, link, timestamp and the order of items.
  Do not add new claims, steps or opinions. Do not drop content.

## What gets translated and what stays

- Prose, headings, list items, goal lines, check items, common mistakes: translate.
- Quotes from third parties inside prose (Karpathy, Lauren Tan, Anthropic, Boris Cherny, Matt Pocock...):
  translate them freely inside the quotation marks and keep the link. The page footer already says the
  quotes are free translations, so do not add "(tradução livre)" after each one.
- Prompts and files marked "our prompt", "our file", "our command", "our rule": translate the prompt or
  the file text into Portuguese. Replace the marker with "(do curso)" (they belong to the original
  course authors, not to Hugo).
- Prompts and files quoted from a third-party source (anything not marked "our"): keep them verbatim in
  English inside the code block, because that is what the source says. Translate only the line that
  introduces them.
- Code blocks with commands, config, JSON, shell, YAML, file paths, CLI flags, keyboard shortcuts:
  verbatim, byte for byte.
- Product and tool names stay as they are (Claude Code, Codex, Antigravity, Cursor, Copilot, GitHub...).

## Fixed terminology (use exactly these)

| English | Português |
| --- | --- |
| AI software factory / software factory | fábrica de software com IA / fábrica de software |
| coding agent | agente de código |
| vibe coding | vibe coding |
| AI coding | programação com IA |
| agentic engineering | engenharia agêntica |
| the ladder | a escada |
| order of trust | ordem de confiança |
| After this step you can | Depois deste passo você consegue |
| Level: | Nível: |
| Why it matters | Por que importa |
| Do this now | Faça agora |
| Ready files | Arquivos prontos |
| Check yourself | Confira você mesmo |
| Common mistakes | Erros comuns |
| Sources | Fontes |
| Copy the whole step | Copiar o passo inteiro |
| Learnt in step N | Visto no passo N |
| Step N | Passo N |
| spec, ticket, handoff, hook, skill, slash command, subagent, worktree, commit, diff, pull request, repo, lint, sandbox, headless, AFK, MCP, CI, TDD, tracer bullet, Ralph loop, plan mode, context window | spec, ticket, handoff, hook, skill, slash command, subagente, worktree, commit, diff, pull request, repo, lint, sandbox, headless, AFK, MCP, CI, TDD, tracer bullet, Ralph loop, plan mode, janela de contexto |
| success criteria | critérios de sucesso |
| fresh session | sessão nova |
| guardrails | travas |
| reviewer | revisor |
| night shift / day shift | turno da noite / turno do dia |

Keep English terms in the glossary sense: first use can carry a short Portuguese gloss only if the
original sentence already explains it.

## Output format

- Same Markdown structure as the source: same heading levels, same "## S<n>. <title>" pattern,
  same bold numbering "**1.**", same italic tool labels ("*Claude Code.*"), same code fences with the
  same language tags, same link targets. Only the human text changes.
- Write UTF-8 with proper Portuguese accents.
- When done, run: grep -nE '—|–' <your file>  and fix every hit outside code blocks.
  Also grep your file for each word in banidas.txt (case-insensitive) and fix hits outside code blocks.
- Report back in 5 lines max: the file written, line count, and any spot where you were unsure.

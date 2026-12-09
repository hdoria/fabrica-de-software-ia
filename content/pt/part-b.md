## S3. Dê ao agente o contexto certo

Nível: Contexto

**Depois deste passo você consegue** dar ao seu agente um arquivo curto de contexto que diz como buildar, como testar e o que significa "pronto".

### Por que importa

- [Lauren Tan](https://x.com/poteto): "Agentes geram as saídas deles a partir das entradas... o seu código é uma das maiores entradas." Gambiarra e anti-padrão acabam "copiados pelo próximo agente, já que parecem o padrão estabelecido" (palestra, 3:01 e 4:33). Código limpo também é contexto.
- [Anthropic](https://code.claude.com/docs/en/best-practices): "Escreva só o que o Claude não consegue achar lendo o repo, ou o que ele gastaria tempo redescobrindo a cada sessão." Mantenha o `CLAUDE.md` abaixo de 200 linhas.
- [Matt Pocock](https://aihero.dev/a-complete-guide-to-agents-md) mantém o arquivo da raiz minúsculo e joga o resto em arquivos separados, AGENTS.md aninhados ou skills, pro agente carregar só o que precisa agora. Ele chama isso de progressive disclosure.
- Karpathy, citado no [README do andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills): "Os modelos assumem coisas erradas no seu lugar e saem tocando com elas sem conferir." As quatro regras desse repo fazem o agente declarar as suposições e perguntar.

### Faça agora

**1.** Descubra onde a sua ferramenta lê o contexto do projeto.

*Claude Code.* `CLAUDE.md` na raiz do repo. Preferência pessoal vai no `CLAUDE.local.md`, que você põe no `.gitignore`. Regra que vale só pra alguns caminhos vai em `.claude/rules/`.

*Codex.* `AGENTS.md`, em camadas: os seus padrões globais, o repo e qualquer pasta com regra própria.

```text
~/.codex/AGENTS.md                         # Codex global personal defaults
<repo>/AGENTS.md                           # repo-level shared standards
<repo>/<subdir>/AGENTS.md                  # local rules for that folder
```

*Copilot.* Um arquivo pro repo inteiro e arquivos por caminho. O agente de nuvem do Copilot também lê AGENTS.md, CLAUDE.md e GEMINI.md.

```text
<repo>/.github/copilot-instructions.md     # GitHub Copilot repo-wide instructions
<repo>/.github/instructions/*.instructions.md  # Copilot path-specific instructions
```

*Antigravity.* Rules pra orientação permanente e Workflows pra prompts salvos. "Tanto Rules quanto Workflows podem ser aplicados globalmente ou por workspace": regras globais em `~/.gemini/GEMINI.md`, regras do workspace em `.agents/rules/`, workflows globais em `~/.gemini/config/global_workflows/`, workflows do workspace em `.agents/workflows/` ([codelab do Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide)).

*Cursor.* O Cursor lê `AGENTS.md`, e as regras do projeto ficam em `.cursor/rules/`.

**2.** Escreva o arquivo na mão e ponha os seus comandos reais primeiro. Anthropic: "a linha mais útil do seu `CLAUDE.md` é o comando que roda isso", ou seja, o comando que roda as suas verificações. Copie o template de `CLAUDE.md` dos Arquivos prontos e troque pelos seus comandos.

**3.** Acrescente as quatro regras do Karpathy: Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution. Elas vêm de um repo da comunidade, não do próprio Karpathy.

*Claude Code.* Projeto novo:

```bash
curl -o CLAUDE.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
```

*Codex.* Use o mesmo texto como `AGENTS.md` (sugestão do curso; o README do repo não mostra isso). (do curso)

```bash
curl -o AGENTS.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
```

*Antigravity.* Use o mesmo texto como `AGENTS.md` (sugestão do curso; o README do repo não mostra isso). (do curso)

```bash
curl -o AGENTS.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
```

*Cursor.* O repo traz uma regra de projeto do Cursor, `.cursor/rules/karpathy-guidelines.mdc`, com as notas de instalação no `CURSOR.md` dele.

**4.** Claude Code com um `CLAUDE.md` que já existe: acrescente as regras no fim.

```bash
echo "" >> CLAUDE.md
curl https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md >> CLAUDE.md
```

**5.** Ou instale as regras como plugin do Claude Code, valendo pra todos os seus projetos. Digite no chat do agente:

```text
/plugin marketplace add forrestchang/andrej-karpathy-skills
/plugin install andrej-karpathy-skills@karpathy-skills
```

**6.** Corte toda linha que não passa no teste da Anthropic: "Ele acharia isso lendo o código? Ele de fato iria olhar? Se as duas respostas forem sim, deixe de fora."

**7.** Monte um mapa de funcionalidades, pra você e o agente usarem os mesmos nomes pras telas e funcionalidades (ideia da Lauren Tan). (do curso)

```text
Monte um mapa de funcionalidades deste app: cada tela e funcionalidade do ponto de vista do usuário, com o nome que nós dois devemos usar pra ela, onde ela fica no código e como abrir quando o app está rodando. Salve em docs/feature-map.md e acrescente uma linha ao AGENTS.md / CLAUDE.md dizendo aos agentes pra ler esse arquivo antes de mexer em UI.
```

**8.** Limite a regra às pastas em que ela vale. Copie o `.claude/rules/api.md` dos Arquivos prontos e edite os caminhos. *(Claude Code)*

**9.** Compacte de propósito antes de a janela de contexto encher. A HumanLayer mantém o uso de contexto "na faixa de 40% a 60%": escreva o progresso num arquivo markdown e comece uma sessão nova a partir dele. O prompt do Dex Horthy:

```text
Write everything we did so far to progress.md, ensure to note the end goal, the approach we're taking, the steps we've done so far, and the current failure we're working on
```

**10.** Pesquise o código antes de planejar, com subagentes. Dex Horthy: "Subagentes são sobre controle de contexto." Salve o `research_codebase.md` da HumanLayer, que está nos Arquivos prontos, em `.claude/commands/`, rode e passe a sua pergunta. Ele escreve um documento de pesquisa sobre como o código funciona hoje. *(Claude Code)*

```text
/research_codebase
```

### Arquivos prontos

**`CLAUDE.md`**. Exemplo da Anthropic, do Best practices for Claude Code. Troque os comandos e as convenções pelos seus.

```markdown
# Commands
- Install: pnpm install
- Run one test file: pnpm vitest run path/to/file.test.ts
- Typecheck: pnpm tsc --noEmit

# Conventions
- Use the error helpers in src/lib/errors.ts, never throw raw strings
- src/legacy/ is still live but don't copy its patterns into new code

# Gotchas
- Integration tests need DATABASE_URL set, see .env.example
```

**`.claude/rules/api.md`**. Regra da Anthropic limitada a caminhos. Vale só pros arquivos que casam com `paths`.

```markdown
---
paths:
  - "src/api/**/*.ts"
---
- Validate request bodies with the zod schemas in src/api/schemas/, don't hand-roll checks
- Every new endpoint needs an entry in openapi.yaml, CI fails without it
```

**`AGENTS.md`** (do curso). O nosso esqueleto, montado só com as seções que a documentação do Codex da OpenAI diz que um bom AGENTS.md cobre, mais a dica do `code_review.md` da mesma página.

```markdown
# AGENTS.md
## Estrutura do repo
## Como rodar
## Comandos de build, teste e lint
## Convenções
## Restrições (não faça ...)
## Definição de pronto
## Code review: veja code_review.md
```

**`CLAUDE.md (regras do Karpathy)`**. Literal do forrestchang/andrej-karpathy-skills (CLAUDE.md raw). O comando curl acima baixa esse mesmo arquivo.

````markdown
# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
````

**`.claude/commands/research_codebase.md`**. Comando de pesquisa da HumanLayer, literal da cópia fixada no repo do Zed (o arquivo original mudou de lugar). Ele salva em `thoughts/shared/research/` e chama os sub-agentes da própria HumanLayer; troque esses caminhos e nomes de agente pelos do seu repo.

````markdown
# Research Codebase

You are tasked with conducting comprehensive research across the codebase to answer user questions by spawning parallel sub-agents and synthesizing their findings.

## Initial Setup:

When this command is invoked, respond with:

```
I'm ready to research the codebase. Please provide your research question or area of interest, and I'll analyze it thoroughly by exploring relevant components and connections.
```

Then wait for the user's research query.

## Steps to follow after receiving the research query:

1. **Read any directly mentioned files first:**
   - If the user mentions specific files (tickets, docs, JSON), read them FULLY first
   - **IMPORTANT**: Use the Read tool WITHOUT limit/offset parameters to read entire files
   - **CRITICAL**: Read these files yourself in the main context before spawning any sub-tasks
   - This ensures you have full context before decomposing the research

2. **Analyze and decompose the research question:**
   - Break down the user's query into composable research areas
   - Take time to ultrathink about the underlying patterns, connections, and architectural implications the user might be seeking
   - Identify specific components, patterns, or concepts to investigate
   - Create a research plan using TodoWrite to track all subtasks
   - Consider which directories, files, or architectural patterns are relevant

3. **Spawn parallel sub-agent tasks for comprehensive research:**
   - Create multiple Task agents to research different aspects concurrently
   - We now have specialized agents that know how to do specific research tasks:

   **For codebase research:**
   - Use the **codebase-locator** agent to find WHERE files and components live
   - Use the **codebase-analyzer** agent to understand HOW specific code works
   - Use the **codebase-pattern-finder** agent if you need examples of similar implementations

   **For thoughts directory:**
   - Use the **thoughts-locator** agent to discover what documents exist about the topic
   - Use the **thoughts-analyzer** agent to extract key insights from specific documents (only the most relevant ones)

   **For web research (only if user explicitly asks):**
   - Use the **web-search-researcher** agent for external documentation and resources
   - IF you use web-research agents, instruct them to return LINKS with their findings, and please INCLUDE those links in your final report

   **For Linear tickets (if relevant):**
   - Use the **linear-ticket-reader** agent to get full details of a specific ticket
   - Use the **linear-searcher** agent to find related tickets or historical context

   The key is to use these agents intelligently:
   - Start with locator agents to find what exists
   - Then use analyzer agents on the most promising findings
   - Run multiple agents in parallel when they're searching for different things
   - Each agent knows its job - just tell it what you're looking for
   - Don't write detailed prompts about HOW to search - the agents already know

4. **Wait for all sub-agents to complete and synthesize findings:**
   - IMPORTANT: Wait for ALL sub-agent tasks to complete before proceeding
   - Compile all sub-agent results (both codebase and thoughts findings)
   - Prioritize live codebase findings as primary source of truth
   - Use thoughts/ findings as supplementary historical context
   - Connect findings across different components
   - Include specific file paths and line numbers for reference
   - Verify all thoughts/ paths are correct (e.g., thoughts/allison/ not thoughts/shared/ for personal files)
   - Highlight patterns, connections, and architectural decisions
   - Answer the user's specific questions with concrete evidence

5. **Gather metadata for the research document:**
   - Run the `hack/spec_metadata.sh` script to generate all relevant metadata
   - Filename: `thoughts/shared/research/YYYY-MM-DD_HH-MM-SS_topic.md`

6. **Generate research document:**
   - Use the metadata gathered in step 4
   - Structure the document with YAML frontmatter followed by content:

     ```markdown
     ---
     date: [Current date and time with timezone in ISO format]
     researcher: [Researcher name from thoughts status]
     git_commit: [Current commit hash]
     branch: [Current branch name]
     repository: [Repository name]
     topic: "[User's Question/Topic]"
     tags: [research, codebase, relevant-component-names]
     status: complete
     last_updated: [Current date in YYYY-MM-DD format]
     last_updated_by: [Researcher name]
     ---

     # Research: [User's Question/Topic]

     **Date**: [Current date and time with timezone from step 4]
     **Researcher**: [Researcher name from thoughts status]
     **Git Commit**: [Current commit hash from step 4]
     **Branch**: [Current branch name from step 4]
     **Repository**: [Repository name]

     ## Research Question

     [Original user query]

     ## Summary

     [High-level findings answering the user's question]

     ## Detailed Findings

     ### [Component/Area 1]

     - Finding with reference ([file.ext:line](link))
     - Connection to other components
     - Implementation details

     ### [Component/Area 2]

     ...

     ## Code References

     - `path/to/file.py:123` - Description of what's there
     - `another/file.ts:45-67` - Description of the code block

     ## Architecture Insights

     [Patterns, conventions, and design decisions discovered]

     ## Historical Context (from thoughts/)

     [Relevant insights from thoughts/ directory with references]

     - `thoughts/shared/something.md` - Historical decision about X
     - `thoughts/local/notes.md` - Past exploration of Y
       Note: Paths exclude "searchable/" even if found there

     ## Related Research

     [Links to other research documents in thoughts/shared/research/]

     ## Open Questions

     [Any areas that need further investigation]
     ```

7. **Add GitHub permalinks (if applicable):**
   - Check if on main branch or if commit is pushed: `git branch --show-current` and `git status`
   - If on main/master or pushed, generate GitHub permalinks:
     - Get repo info: `gh repo view --json owner,name`
     - Create permalinks: `https://github.com/{owner}/{repo}/blob/{commit}/{file}#L{line}`
   - Replace local file references with permalinks in the document

8. **Sync and present findings:**
   - Run `humanlayer thoughts sync` to sync the thoughts directory
   - Present a concise summary of findings to the user
   - Include key file references for easy navigation
   - Ask if they have follow-up questions or need clarification

9. **Handle follow-up questions:**
   - If the user has follow-up questions, append to the same research document
   - Update the frontmatter fields `last_updated` and `last_updated_by` to reflect the update
   - Add `last_updated_note: "Added follow-up research for [brief description]"` to frontmatter
   - Add a new section: `## Follow-up Research [timestamp]`
   - Spawn new sub-agents as needed for additional investigation
   - Continue updating the document and syncing

## Important notes:

- Always use parallel Task agents to maximize efficiency and minimize context usage
- Always run fresh codebase research - never rely solely on existing research documents
- The thoughts/ directory provides historical context to supplement live findings
- Focus on finding concrete file paths and line numbers for developer reference
- Research documents should be self-contained with all necessary context
- Each sub-agent prompt should be specific and focused on read-only operations
- Consider cross-component connections and architectural patterns
- Include temporal context (when the research was conducted)
- Link to GitHub when possible for permanent references
- Keep the main agent focused on synthesis, not deep file reading
- Encourage sub-agents to find examples and usage patterns, not just definitions
- Explore all of thoughts/ directory, not just research subdirectory
- **File reading**: Always read mentioned files FULLY (no limit/offset) before spawning sub-tasks
- **Critical ordering**: Follow the numbered steps exactly
  - ALWAYS read mentioned files first before spawning sub-tasks (step 1)
  - ALWAYS wait for all sub-agents to complete before synthesizing (step 4)
  - ALWAYS gather metadata before writing the document (step 5 before step 6)
  - NEVER write the research document with placeholder values
- **Path handling**: The thoughts/searchable/ directory contains hard links for searching
  - Always document paths by removing ONLY "searchable/" - preserve all other subdirectories
  - Examples of correct transformations:
    - `thoughts/searchable/allison/old_stuff/notes.md` → `thoughts/allison/old_stuff/notes.md`
    - `thoughts/searchable/shared/prs/123.md` → `thoughts/shared/prs/123.md`
    - `thoughts/searchable/global/shared/templates.md` → `thoughts/global/shared/templates.md`
  - NEVER change allison/ to shared/ or vice versa - preserve the exact directory structure
  - This ensures paths are correct for editing and navigation
- **Frontmatter consistency**:
  - Always include frontmatter at the beginning of research documents
  - Keep frontmatter fields consistent across all research documents
  - Update frontmatter when adding follow-up research
  - Use snake_case for multi-word field names (e.g., `last_updated`, `git_commit`)
  - Tags should be relevant to the research topic and components studied
````

### Confira você mesmo

- O seu `CLAUDE.md` ou `AGENTS.md` tem menos de 200 linhas, e os comandos que rodam as suas verificações estão perto do topo.
- Uma sessão nova roda os seus testes com o comando do arquivo, sem ficar procurando.
- Toda linha passa no teste: o agente não acharia aquilo lendo o código, ou não iria olhar.
- O `docs/feature-map.md` existe, e o seu arquivo de contexto manda os agentes lerem ele antes de mexer em UI.

### Erros comuns

- Gritar regra em maiúsculas. Anthropic: "empilhar ênfase quase sempre faz o Claude aplicar a regra demais. Se é uma regra que não dobra, transforme num hook ou numa regra de deny."
- Guardar um arquivo longo e genérico saído do `/init`. Matt Pocock diz pra nunca rodar `/init` pro CLAUDE.md; a documentação do Codex da OpenAI diz pra rodar e depois editar o resultado pra bater com o jeito que o seu time builda, testa e entrega. De um jeito ou de outro, o arquivo final é curto e real.
- Usar o arquivo de contexto como log de progresso. O Ralph Playbook (o guia do Clayton Farr pro Ralph loop do Geoffrey Huntley) mantém o `AGENTS.md` em umas 60 linhas sobre como buildar e rodar o projeto: "NÃO é changelog nem diário de progresso".
- Pôr guia de estilo no arquivo da raiz. Ele custa token a cada turno; Matt Pocock joga isso numa skill que o agente carrega só quando vai escrever um componente.

### Fontes

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan: "All Code Is Slop (Except Mine)", palestra na AI Engineer (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills)
- [andrej-karpathy-skills CLAUDE.md (arquivo raw)](https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md)
- [Andrej Karpathy: post de 26 de janeiro de 2026](https://x.com/karpathy/status/2015883857489522876)
- [Matt Pocock: Never run claude /init](https://www.aihero.dev/never-run-claude-init)
- [Matt Pocock: A Complete Guide To AGENTS.md](https://aihero.dev/a-complete-guide-to-agents-md)
- [Matt Pocock: progressive disclosure (dicionário de programação com IA)](https://www.aihero.dev/ai-coding-dictionary/progressive-disclosure)
- [agentsmd/agents.md](https://github.com/agentsmd/agents.md)
- [Formato aberto AGENTS.md](https://agents.md/)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [GitHub Docs: Copilot cloud agent, get the best results](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results)
- [GitHub Blog: 5 tips for writing better custom instructions for Copilot](https://github.blog/developer-skills/github/5-tips-for-writing-better-custom-instructions-for-copilot/)
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity)
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook)
- [Google codelab: Getting started with the Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide)
- [HumanLayer: Advanced context engineering for coding agents (Dex Horthy)](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- [HumanLayer research_codebase.md (cópia no repo do Zed)](https://raw.githubusercontent.com/zed-industries/zed/565782a1c769c90e58e012a80ea1c2d0cfcdb837/.claude/commands/research_codebase.md)
- [Lydia Hallie, Rethinking Claude Code Best Practices, 3:14](https://www.youtube.com/watch?v=vlfCjWuv4es&t=194s)
- [Matt Pocock, Watch me ship a 21,000-line feature, 10:23](https://www.youtube.com/watch?v=jVBlkOF8sHk&t=623s)

---


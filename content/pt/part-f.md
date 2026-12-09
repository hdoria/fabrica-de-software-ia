## S9. Agentes em paralelo, AFK e na nuvem

Nível: Escala

**Depois deste passo você consegue** rodar vários agentes ao mesmo tempo, inclusive enquanto você dorme, sem que um atrapalhe o outro.

### Por que importa

- A [Anthropic](https://code.claude.com/docs/en/best-practices) lista cinco perguntas antes de você deixar uma tarefa rodando sozinha. Duas delas: "Ela consegue conferir o próprio trabalho?" e "O que ela pode tocar? Regras de permissão, `dontAsk`, o sandbox, um worktree, a única branch em que ela pode dar push."
- [Lauren Tan](https://x.com/poteto): "Fiz uma loucura mês passado e mandei 3.000 pull requests pra produção." Ela levou meses pra chegar lá, "boa parte deles enquanto eu dormia". (palestra, 0:42 e 1:42)
- O Ralph loop de [Geoffrey Huntley](https://ghuntley.com/ralph/) faz um item por volta com contexto novo, guarda o estado em arquivos e deixa os testes reclamarem do trabalho ruim. Quando as permissões são puladas, o sandbox é a fronteira de segurança de verdade. [The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook), de Clayton Farr: "Não é se vão te invadir, é quando. E qual é o raio da explosão?"
- [Matt Pocock](https://cussid-huaz.github.io/agent-brain/concepts/ai/afk-implementation/) divide o trabalho em turno do dia (você planeja com o agente e escreve tickets) e turno da noite (agentes AFK implementam), segundo notas de terceiros sobre um dos vídeos dele.
- [Andrew Ng](https://charonhub.deeplearning.ai/the-ai-engineering-skills-map-in-detail-using-coding-agents/) desconfia de execuções autônomas muito longas: "a utilidade prática de tarefas de horizonte muito longo... foi amplificada além da realidade."

### Faça agora

**1.** Dê a cada agente o próprio worktree, pra que agentes em paralelo nunca dividam o mesmo checkout.

*Claude Code.* Liste no `.worktreeinclude` (Arquivos prontos) os arquivos que o git ignora, como o `.env`, pra copiá-los pra todo worktree novo.

```bash
claude -w feature-auth
```

*Qualquer agente.* O git puro faz o mesmo:

```bash
git worktree add ../myapp-feature-x -b feature-x
```

**2.** Rode algumas sessões lado a lado. [Boris Cherny](https://x.com/bcherny/status/2007179832300581177) roda 5 no terminal dele, numera as abas de 1 a 5 e usa notificações do sistema pra saber quando alguma precisa de resposta. O Claude Code mostra as sessões em segundo plano numa tela só (research preview):

```bash
claude agents
```

**3.** Divida uma mudança grande entre vários agentes. Ele quebra o trabalho em 5 a 30 unidades; cada unidade ganha o próprio worktree e abre um PR. *(Claude Code)*

```text
/batch migrate every handler to the v2 response helpers
```

**4.** Vários agentes num checkout só? Adicione a regra do Peter Steinberger no `AGENTS.md`, pra um agente não desfazer o trabalho do outro:

```text
Unknown changes = other agent. Continue, touching own scope. Conflict/problem: stop + ask.
```

**5.** Rode uma spec inteira com subagentes em paralelo numa branch de integração (skills do Matt Pocock):

```text
/implement-spec <spec ref>
```

**6.** Rode headless com teto de turnos e de gasto. Troque N pelos seus limites. *(Claude Code)*

```bash
claude -p "..." --max-turns N --max-budget-usd N
```

**7.** O Ralph loop: o mesmo prompt de novo e de novo, uma tarefa por passada, com o estado guardado em arquivos. Rode só dentro de um sandbox ou container.

```bash
while :; do cat PROMPT.md | claude ; done
```

**8.** O `loop.sh` completo e o `PROMPT_build.md` do Ralph Playbook (Clayton Farr) estão em Arquivos prontos. O plan mode escreve o `IMPLEMENTATION_PLAN.md`; o modo build pega uma tarefa por passada. Só em sandbox ou container: o script pula toda checagem de permissão.

```bash
./loop.sh              # Build mode, unlimited iterations
./loop.sh 20           # Build mode, max 20 iterations
./loop.sh plan         # Plan mode, unlimited iterations
./loop.sh plan 5       # Plan mode, max 5 iterations
```

**9.** Limpe os worktrees que sobraram de execuções com `claude -p --worktree`. Se o git recusar porque o worktree está travado, destrave antes:

```bash
git worktree unlock <path>
git worktree remove <path>
```

**10.** Copilot: atribua uma issue bem delimitada ao Copilot como você faria com qualquer usuário (ele reage com olhinhos), e ele trabalha nela na nuvem. Use o esqueleto de issue do Passo 4.

### Arquivos prontos

**`.worktreeinclude`**. Anthropic: ponha na raiz do repo pra listar os arquivos ignorados pelo git que são copiados pra todo worktree novo.

```text
.env
```

**`loop.sh (Ralph Playbook)`**. Igualzinho ao do Ralph Playbook (Clayton Farr). Ele roda `claude -p --dangerously-skip-permissions` e dá push depois de cada passada: nunca rode na sua máquina principal, só em sandbox ou container.

```bash
#!/bin/bash
# Usage: ./loop.sh [plan] [max_iterations]
# Examples:
#   ./loop.sh              # Build mode, unlimited iterations
#   ./loop.sh 20           # Build mode, max 20 iterations
#   ./loop.sh plan         # Plan mode, unlimited iterations
#   ./loop.sh plan 5       # Plan mode, max 5 iterations

# Parse arguments
if [ "$1" = "plan" ]; then
    # Plan mode
    MODE="plan"
    PROMPT_FILE="PROMPT_plan.md"
    MAX_ITERATIONS=${2:-0}
elif [[ "$1" =~ ^[0-9]+$ ]]; then
    # Build mode with max iterations
    MODE="build"
    PROMPT_FILE="PROMPT_build.md"
    MAX_ITERATIONS=$1
else
    # Build mode, unlimited (no arguments or invalid input)
    MODE="build"
    PROMPT_FILE="PROMPT_build.md"
    MAX_ITERATIONS=0
fi

ITERATION=0
CURRENT_BRANCH=$(git branch --show-current)

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Mode:   $MODE"
echo "Prompt: $PROMPT_FILE"
echo "Branch: $CURRENT_BRANCH"
[ $MAX_ITERATIONS -gt 0 ] && echo "Max:    $MAX_ITERATIONS iterations"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Verify prompt file exists
if [ ! -f "$PROMPT_FILE" ]; then
    echo "Error: $PROMPT_FILE not found"
    exit 1
fi

while true; do
    if [ $MAX_ITERATIONS -gt 0 ] && [ $ITERATION -ge $MAX_ITERATIONS ]; then
        echo "Reached max iterations: $MAX_ITERATIONS"
        break
    fi

    # Run Ralph iteration with selected prompt
    # -p: Headless mode (non-interactive, reads from stdin)
    # --dangerously-skip-permissions: Auto-approve all tool calls (YOLO mode)
    # --output-format=stream-json: Structured output for logging/monitoring
    # --model opus: Primary agent uses Opus for complex reasoning (task selection, prioritization)
    #               Can use 'sonnet' in build mode for speed if plan is clear and tasks well-defined
    # --verbose: Detailed execution logging
    cat "$PROMPT_FILE" | claude -p \
        --dangerously-skip-permissions \
        --output-format=stream-json \
        --model opus \
        --verbose

    # Push changes after each iteration
    git push origin "$CURRENT_BRANCH" || {
        echo "Failed to push. Creating remote branch..."
        git push -u origin "$CURRENT_BRANCH"
    }

    ITERATION=$((ITERATION + 1))
    echo -e "\n\n======================== LOOP $ITERATION ========================\n"
done
```

**`PROMPT_build.md (Ralph Playbook)`**. O prompt de modo build do Playbook. Os nomes de subagente supõem o Claude. Ele faz commit e roda `git push` depois de cada tarefa.

```text
0a. Study `specs/*` with up to 500 parallel Sonnet subagents to learn the application specifications.
0b. Study @IMPLEMENTATION_PLAN.md.
0c. For reference, the application source code is in `src/*`.

1. Your task is to implement functionality per the specifications using parallel subagents. Follow @IMPLEMENTATION_PLAN.md and choose the most important item to address. Before making changes, search the codebase (don't assume not implemented) using Sonnet subagents. You may use up to 500 parallel Sonnet subagents for searches/reads and only 1 Sonnet subagent for build/tests. Use Opus subagents when complex reasoning is needed (debugging, architectural decisions).
2. After implementing functionality or resolving problems, run the tests for that unit of code that was improved. If functionality is missing then it's your job to add it as per the application specifications. Ultrathink.
3. When you discover issues, immediately update @IMPLEMENTATION_PLAN.md with your findings using a subagent. When resolved, update and remove the item.
4. When the tests pass, update @IMPLEMENTATION_PLAN.md, then `git add -A` then `git commit` with a message describing the changes. After the commit, `git push`.

99999. Important: When authoring documentation, capture the why — tests and implementation importance.
999999. Important: Single sources of truth, no migrations/adapters. If tests unrelated to your work fail, resolve them as part of the increment.
9999999. As soon as there are no build or test errors create a git tag. If there are no git tags start at 0.0.0 and increment patch by 1 for example 0.0.1  if 0.0.0 does not exist.
99999999. You may add extra logging if required to debug issues.
999999999. Keep @IMPLEMENTATION_PLAN.md current with learnings using a subagent — future work depends on this to avoid duplicating efforts. Update especially after finishing your turn.
9999999999. When you learn something new about how to run the application, update @AGENTS.md using a subagent but keep it brief. For example if you run commands multiple times before learning the correct command then that file should be updated.
99999999999. For any bugs you notice, resolve them or document them in @IMPLEMENTATION_PLAN.md using a subagent even if it is unrelated to the current piece of work.
999999999999. Implement functionality completely. Placeholders and stubs waste efforts and time redoing the same work.
9999999999999. When @IMPLEMENTATION_PLAN.md becomes large periodically clean out the items that are completed from the file using a subagent.
99999999999999. If you find inconsistencies in the specs/* then use an Opus 4.5 subagent with 'ultrathink' requested to update the specs.
999999999999999. IMPORTANT: Keep @AGENTS.md operational only — status updates and progress notes belong in `IMPLEMENTATION_PLAN.md`. A bloated AGENTS.md pollutes every future loop's context.
```

### Confira você mesmo

- Dois agentes trabalharam ao mesmo tempo em worktrees separados, e nenhum tocou nos arquivos do outro.
- Sua execução sem supervisão parou sozinha no teto de turnos ou de orçamento.
- Cada resultado AFK voltou como commit ou PR com saída de teste que você consegue ler.
- Todo loop que pula permissões roda só dentro de um sandbox ou container.

### Erros comuns

- Ir pra AFK antes do Passo 6. AFK só funciona com loops de feedback fortes, módulos profundos e tickets bem delimitados (notas sobre a abordagem do Matt Pocock).
- Rodar `--dangerously-skip-permissions` na sua própria máquina.
- Guardar o estado no chat. Guarde em arquivos e no git, pra próxima execução pegar de onde parou.
- Dois agentes num checkout só. Um worktree por agente.

### Fontes

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook)
- [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/)
- [Talk: Ralph loops, AI Engineer Europe 2026](https://ai.engineer/talks/2TLXsxkz0zI-ralph-loops-build-dumb-ai-loops-that)
- [Ralph loop plugin page (commands not checked)](https://claude.com/plugins/ralph-loop)
- [Third-party notes on Matt Pocock's day shift and night shift](https://cussid-huaz.github.io/agent-brain/concepts/ai/afk-implementation/)
- [Matt Pocock: AFK (AI coding dictionary)](https://www.aihero.dev/ai-coding-dictionary/afk)
- [Boris Cherny: thread of Jan 2, 2026](https://x.com/bcherny/status/2007179832300581177)
- [Andrew Ng: Using coding agents (letter)](https://charonhub.deeplearning.ai/the-ai-engineering-skills-map-in-detail-using-coding-agents/)
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Claude Help Center: advanced Claude Code usage tips](https://support.claude.com/en/articles/14554000-advanced-claude-code-usage-tips)
- [Microsoft Learn: assign, track and troubleshoot Copilot coding agent tasks](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks)
- [GitHub Docs: Copilot coding agent best practices](https://docs.github.com/copilot/tutorials/coding-agent/best-practices)
- [steipete/agent-scripts: AGENTS.MD](https://github.com/steipete/agent-scripts/blob/main/AGENTS.MD)
- [Boris Cherny, Building Claude Code, 33:41](https://www.youtube.com/watch?v=julbw1JuAz0&t=2021s)
- [Matt Pocock, I Open-Sourced My Own AFK Software Factory, 0:40](https://www.youtube.com/watch?v=E5-QK3CDVQM&t=40s)

---

## S10. Sua fábrica de software

Nível: Fábrica

**Depois deste passo você consegue** jogar tarefas pra dentro e receber PRs verificados do outro lado, enquanto a base de código melhora sozinha.

### Por que importa

- [Lauren Tan](https://x.com/poteto): "antes de sair construindo uma fábrica de software... sempre que você corrigir seu agente, tente corrigir melhorando a base de código primeiro. Comece com uma regra de lint pra impedir novas ocorrências de anti-padrões e depois limpe os padrões antigos" (palestra, 15:11).
- O que o time dela consegue: "mês passado, nosso time mandou ridículos 11.000 pull requests pra produção", com PRs revertidos "estáveis em cerca de meio por cento" (13:39, 14:21).
- [Matt Pocock](https://raw.githubusercontent.com/mattpocock/skills/main/README.md) mantém a base de código melhorando: `/retro` depois de uma sessão e `/improve-codebase-architecture` a cada poucos dias.
- O [Warp Learn](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory), um curso gratuito de fábrica, acrescenta pontuação (agentes dão nota às tarefas contra rubricas que você define) e automelhoria (um agente acha as tarefas com nota baixa e sugere mudanças no código ou nas skills do agente).

### Faça agora

**1.** Confira as fundações primeiro. Toda correção passada virou regra de lint, tipo ou teste (Passo 6). O agente prova o trabalho dele com evidência (Passo 6). Uma revisão independente roda em toda mudança (Passo 8). Se faltar alguma dessas, volte antes de automatizar.

**2.** Rode o loop da fábrica: um ticket com a etiqueta `ready-for-agent` (saído do `/to-spec`), um agente implementa num worktree, testes e evidência do `/verify`, uma revisão independente, mudanças de baixo risco entram em auto-merge, e o `/retro` sugere melhorias nas checagens, nos padrões e nos arquivos de direção. As skills do Matt Pocock te dão os comandos:

```text
/ask-matt                          # not sure which skill? ask the router
/grill-with-docs                   # before EVERY change
/to-spec                           # conversation -> spec issue (ready-for-agent)
/to-tickets                        # spec -> tracer-bullet tickets with blockers
/implement <ticket ref>            # tdd + typecheck + tests + commit + code-review
/implement-spec <spec ref>         # whole spec, integration branch, parallel subagents
/improve-codebase-architecture     # every few days
/retro                             # end of session: suggests fixes to checks, standards, tooling
/wayfinder                         # big fuzzy project -> decision map
/handoff                           # before /clear or a new session
```

**3.** Ponha o agente no CI. Rode `/install-github-app` no Claude Code dentro do seu repo. Ele instala o Claude GitHub App, escreve o workflow do `@claude` e o workflow de revisão de PR, e salva o secret. Você precisa ser admin do repositório e estar logado no GitHub CLI (`gh auth login`). Depois comente `@claude` numa issue ou num PR. Configuração manual: instale o app, adicione o secret e copie o `claude.yml` de Arquivos prontos.

```text
/install-github-app
```

**4.** Rode agentes nas suas issues dentro de um sandbox com o Sandcastle do Matt Pocock (`@ai-hero/sandcastle`, MIT). O sandbox padrão é o Bubblewrap no Linux e no WSL2, e o Seatbelt no macOS. O template `parallel-planner-with-review` dele roda um planejador (Opus, uma passada) que escolhe as issues sem bloqueio, um implementador por issue (Sonnet, até 100 passadas) no próprio sandbox, um revisor quando a branch tem commits novos, e um mesclador.

```bash
npm install --save-dev @ai-hero/sandcastle
npx @ai-hero/sandcastle init
cp .sandcastle/.env.example .sandcastle/.env
npx tsx .sandcastle/main.mts
```

**5.** Faça deploy no merge. Vercel CLI, tirado do README dele:

```bash
npm i -g vercel
vercel init     # Pick an example project
cd <PROJECT>    # Change directory to the new project
vercel          # Deploy to the cloud
```

**6.** Faça da evidência a revisão. Todo PR carrega a saída do comando e um screenshot ou vídeo curto (o prompt de evidência do Passo 6). O time da Lauren Tan revisa "vídeos, screenshots, diagramas, verificação formal" em vez de ler cada linha.

**7.** Limite o trabalho em andamento quando as revisões acumularem. Dex Horthy (Why Software Factories Fail, 17:16): conserte a descrição da issue ou o desenho do programa antes de mandar outra leva de agentes.

**8.** Mantenha uma lista de tarefas que os agentes não consigam burlar. No harness da Anthropic pra agentes de longa duração, toda funcionalidade começa como `"passes": false`, e os agentes podem editar o arquivo "só mudando o status de um campo passes". Use o formato de Arquivos prontos.

**9.** Adicione verificação formal pra sua propriedade mais arriscada. A skill do pstack checa invariantes que os testes não alcançam e deixa uma skill de projeto que os agentes futuros conseguem rodar de novo:

```text
/create-formal-verification-skill
```

**10.** Adicione fuzzing de release quando o básico estiver de pé. A cada release nova, o GrokBot sobe sozinho um projeto novo no Cursor que usa o app como um usuário real, abre um PR de correção pra cada bug que encontra e faz o merge automático (Lauren Tan, 16:21).

**11.** Quer um método completo, com papéis e um agente chefe de gabinete? BMAD-METHOD v7. É pesado pra uma primeira fábrica.

```bash
# Interactive installer: pick modules and coding tools once
npx bmad-method

# Or headless for scripts and CI
npx bmad-method install -m method -t claude-code -y
```

### Arquivos prontos

**`feature_list.json (uma entrada)`**. Entrada de exemplo do Effective harnesses for long-running agents, da Anthropic.

```json
{"category": "functional", "description": "New chat button creates a fresh conversation", "steps": ["Navigate to main interface", "Click the 'New Chat' button", "Verify a new conversation is created", "Check that chat area shows welcome state", "Verify conversation appears in sidebar"], "passes": false}
```

**`.github/workflows/claude.yml`**. Do anthropics/claude-code-action (examples/claude.yml): o agente responde `@claude` em issues e PRs. Precisa do secret `ANTHROPIC_API_KEY` ou `CLAUDE_CODE_OAUTH_TOKEN`.

```yaml
name: Claude Code

on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]
  issues:
    types: [opened, assigned]
  pull_request_review:
    types: [submitted]

jobs:
  claude:
    if: |
      (github.event_name == 'issue_comment' && contains(github.event.comment.body, '@claude')) ||
      (github.event_name == 'pull_request_review_comment' && contains(github.event.comment.body, '@claude')) ||
      (github.event_name == 'pull_request_review' && contains(github.event.review.body, '@claude')) ||
      (github.event_name == 'issues' && (contains(github.event.issue.body, '@claude') || contains(github.event.issue.title, '@claude')))
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
      id-token: write
      actions: read # Required for Claude to read CI results on PRs
    steps:
      - name: Checkout repository
        uses: actions/checkout@v6
        with:
          fetch-depth: 1

      - name: Run Claude Code
        id: claude
        uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}

          # Optional: Customize the trigger phrase (default: @claude)
          # trigger_phrase: "/claude"

          # Optional: Trigger when specific user is assigned to an issue
          # assignee_trigger: "claude-bot"

          # Optional: Configure Claude's behavior with CLI arguments
          # claude_args: |
          #   --model claude-opus-4-1-20250805
          #   --max-turns 10
          #   --allowedTools "Bash(npm install),Bash(npm run build),Bash(npm run test:*),Bash(npm run lint:*)"
          #   --system-prompt "Follow our coding standards. Ensure all new code has tests. Use TypeScript for new files."

          # Optional: Advanced settings configuration
          # settings: |
          #   {
          #     "env": {
          #       "NODE_ENV": "test"
          #     }
          #   }
```

**`.sandcastle/main.mts`**. O template em branco do Sandcastle (Linux, Bubblewrap; no macOS ele importa o Seatbelt no lugar). A tarefa vai no `.sandcastle/prompt.md`.

```ts
import { run, claudeCode } from "@ai-hero/sandcastle";
import { bwrap } from "@ai-hero/sandcastle/sandboxes/bwrap";

// Blank template: customize this to build your own orchestration.
// Run this with: npx tsx .sandcastle/main.mts
// Or add to package.json scripts: "sandcastle": "npx tsx .sandcastle/main.mts"

await run({
  agent: claudeCode("opus"),
  sandbox: bwrap(),
  promptFile: "./.sandcastle/prompt.md",
});
```

### Confira você mesmo

- Um ticket com a etiqueta `ready-for-agent` virou um PR mesclado, com saída de teste e um screenshot ou vídeo anexado, e você aprovou pelos artefatos.
- Você acompanha os reverts. O time da Lauren Tan segura isso "estável em cerca de meio por cento".
- O `/retro` sugeriu pelo menos uma checagem, doc ou skill nova ou melhor, e você aplicou.
- Force-push em branch compartilhada, deploy, apagar dados e mensagem pra cliente ainda param pra um humano.

### Erros comuns

- Automatizar antes das fundações. Um loop que produz lixo, depois de automatizado, produz mais lixo.
- Dar auto-merge em mudança arriscada. Deixe o auto-merge pras mudanças de baixo risco.
- Começar por "Código não deve ser revisado por humanos." Isso é a ponta final da escada, não uma primeira fábrica.
- Nunca devolver as lições pro sistema. Sem `/retro` e sem checagens novas, a base de código pra de melhorar.

### Fontes

- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [mattpocock/skills README](https://raw.githubusercontent.com/mattpocock/skills/main/README.md)
- [mattpocock/skills: to-spec SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-spec/SKILL.md)
- [michael-denyer/pstack-claude (unofficial port of pstack)](https://github.com/michael-denyer/pstack-claude)
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Warp Learn: Build a Self-Improving Software Factory](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory)
- [Warp blog: the Warp Learn software factory course](https://www.warp.dev/blog/warp-learn-software-factory-course)
- [Warp: the self-improvement loop](https://www.warp.dev/articles/self-improvement-loop-software-factory)
- [Warp docs: self-improvement](https://docs.warp.dev/factories/measure-and-improve/self-improvement/)
- [StrongDM: Software Factory](https://factory.strongdm.ai/)
- [Simon Willison on the StrongDM software factory](https://simonwillison.net/2026/Feb/7/software-factory/)
- [Stanford Law: Built by agents, tested by agents, trusted by whom?](https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/)
- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)
- [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action)
- [Anthropic: Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions)
- [Matt Pocock: Sandcastle](https://github.com/mattpocock/sandcastle)
- [Vercel CLI README](https://github.com/vercel/vercel/tree/main/packages/cli)
- [Dex Horthy, Why Software Factories Fail, 17:16](https://www.youtube.com/watch?v=Ib5GBkD555M&t=1036s)
- [Matt Pocock, I Open-Sourced My Own AFK Software Factory, 6:53](https://www.youtube.com/watch?v=E5-QK3CDVQM&t=413s)

---

## Fontes

### Pessoas

- [Andrej Karpathy: post of Jan 26, 2026](https://x.com/karpathy/status/2015883857489522876): Andrej Karpathy: a virada dos 20% pros 80%; os modos de falha citados no README do karpathy-skills.
- [Andrej Karpathy: "agentic engineering" post of Feb 4, 2026](https://x.com/karpathy/status/2019137879310836075): Andrej Karpathy: escolhe "agentic engineering", engenharia agêntica, como o nome favorito dele.
- [The New Stack: Karpathy names "agentic engineering"](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/): Andrej Karpathy: de "vibe coding" (fevereiro de 2025) a "agentic engineering" (fevereiro de 2026).
- [Latent Space: notes on Karpathy's Software 3.0 talk](https://www.latent.space/p/s3): Andrej Karpathy: palestra Software 3.0, YC AI Startup School, junho de 2025 (autonomia parcial, controle deslizante de autonomia).
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g): Lauren Tan (time do GrokBot): confiança primeiro, automação depois. As citações deste curso usam os tempos de vídeo dela.
- [Lauren Tan, talk at a GrokBot event (video)](https://www.youtube.com/watch?v=Cmoh-yR-usA): Lauren Tan: uma gravação mais longa (cerca de 60 min). Os tempos deste curso seguem a palestra de 17 minutos do AI Engineer, acima.
- [Lauren Tan transcript, Part 1 (secondary)](https://sozai.app/transcript/spacex-ai-engineer-lauren-tan-part-1/): Cobertura secundária da palestra da Lauren Tan.
- [Lauren Tan talk, video summary (secondary)](https://youtubesummary.com/summary/Cmoh-yR-usA): Cobertura secundária da palestra da Lauren Tan.
- [Matt Pocock: mattpocock/skills](https://github.com/mattpocock/skills): Matt Pocock: skills pro loop inteiro, do grilling ao retro.
- [Matt Pocock: A Complete Guide To AGENTS.md](https://aihero.dev/a-complete-guide-to-agents-md): Matt Pocock: mantenha minúsculo o arquivo de contexto da raiz.
- [Boris Cherny: thread of Jan 2, 2026](https://x.com/bcherny/status/2007179832300581177): Boris Cherny, criador do Claude Code: plan mode, sessões em paralelo, comandos pré-autorizados.
- [Simon Willison: Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/): Simon Willison: testes como multiplicador; o que continua sendo trabalho do humano.
- [Simon Willison: Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/): Simon Willison: o guia Agentic Engineering Patterns.
- [Kent Beck: Augmented Coding: Beyond the Vibes](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes): Kent Beck: augmented coding, TDD e Tidy First com agentes.
- [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/): Geoffrey Huntley: o Ralph loop.
- [Harper Reed: My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/): Harper Reed: ideia, spec, plano e aí execução, com spec.md, prompt_plan.md e todo.md.
- [Addy Osmani: My LLM coding workflow going into 2026](https://addyosmani.com/blog/ai-coding-workflow/): Addy Osmani: spec primeiro, em pedaços pequenos e iterativos.
- [Simon Willison on Dan Shapiro's five levels](https://simonwillison.net/2026/Jan/28/the-five-levels/): Dan Shapiro: os cinco níveis, do autocomplete apimentado à fábrica escura.
- [StrongDM: Software Factory](https://factory.strongdm.ai/): StrongDM: o manifesto da fábrica de software.
- [Andrew Ng: The AI Engineering Skills Map](https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map): Andrew Ng: usar agentes de código como uma das quatro habilidades centrais de engenharia de IA pra 2026.
- [Andrew Ng: The Benefits of Lazy Prompting](https://www.deeplearning.ai/the-batch/the-benefits-of-lazy-prompting): Andrew Ng: mande primeiro um prompt rápido ou o erro cru.
- [HumanLayer: Advanced context engineering for coding agents (Dex Horthy)](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md): Dex Horthy: compactação intencional e frequente, pesquisar, planejar, implementar.
- [steipete/agent-scripts: AGENTS.MD](https://github.com/steipete/agent-scripts/blob/main/AGENTS.MD): Peter Steinberger: as regras de agente que ele compartilha.

### Cursos e guias gratuitos

- [Anthropic Academy: Claude Code in Action](https://anthropic.skilljar.com/claude-code-in-action): Anthropic Academy, gratuito com cadastro por e-mail: CLAUDE.md, skills, modos de permissão, hooks, verificação, execuções headless.
- [DeepLearning.AI: Vibe Coding 101 with Replit](https://www.deeplearning.ai/short-courses/vibe-coding-101-with-replit/): Curso curto pra iniciante: princípios de desenvolvimento de código agêntico.
- [DeepLearning.AI: Build Apps with Windsurf's AI Coding Agents](https://www.deeplearning.ai/short-courses/build-apps-with-windsurfs-ai-coding-agents): Curso curto pra iniciante: construir apps com um agente de código dentro da IDE.
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity): Instale e configure o Antigravity; regras, workflows e artefatos.
- [Google codelab: Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide): Uma introdução mais nova ao Antigravity, com foco na IDE.
- [Google codelab: Authoring Google Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills): Escrever skills pro agente do Antigravity.
- [Warp Learn: Build a Self-Improving Software Factory](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory): Um curso gratuito de fábrica de software: agentes, automações, runners, skills, scorers.
- [freeCodeCamp: Claude Code Handbook](https://www.freecodecamp.org/news/claude-code-handbook/): Um manual longo sobre o Claude Code, pra quem está começando.
- [Microsoft Learn: assign, track and troubleshoot Copilot coding agent tasks](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks): Como atribuir, acompanhar e resolver problemas das tarefas do agente de código do Copilot.
- [Matt Pocock: progressive disclosure (AI coding dictionary)](https://www.aihero.dev/ai-coding-dictionary/progressive-disclosure): O dicionário de programação com IA do Matt Pocock: progressive disclosure.
- [Matt Pocock: AFK (AI coding dictionary)](https://www.aihero.dev/ai-coding-dictionary/afk): O dicionário de programação com IA do Matt Pocock: AFK.
- [Talk: Ralph loops, AI Engineer Europe 2026](https://ai.engineer/talks/2TLXsxkz0zI-ralph-loops-build-dumb-ai-loops-that): Palestra sobre Ralph loops.

### Docs e posts oficiais

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices): A página mais citada deste curso.
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents): Initializer e agentes de código, listas de funcionalidades, uma funcionalidade por vez.
- [Claude Code docs index](https://code.claude.com/docs/llms.txt): Índice de todas as páginas de documentação do Claude Code.
- [Claude Help Center: advanced Claude Code usage tips](https://support.claude.com/en/articles/14554000-advanced-claude-code-usage-tips): Worktrees pra agentes em paralelo e outras dicas.
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices): Plan mode, AGENTS.md, /init, PLANS.md, skills, code_review.md.
- [AGENTS.md open format](https://agents.md/): O formato aberto AGENTS.md.
- [GitHub Docs: Copilot cloud agent, get the best results](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results): Os arquivos de instrução do Copilot e como o agente de nuvem dele lê esses arquivos.
- [GitHub Docs: Copilot coding agent best practices](https://docs.github.com/copilot/tutorials/coding-agent/best-practices): Issues bem delimitadas, com critérios de aceite.
- [GitHub Blog: 5 tips for writing better custom instructions for Copilot](https://github.blog/developer-skills/github/5-tips-for-writing-better-custom-instructions-for-copilot/): Instruções curtas e autocontidas.
- [Warp: the self-improvement loop](https://www.warp.dev/articles/self-improvement-loop-software-factory): Scorers e agentes observadores.
- [Simon Willison on the StrongDM software factory](https://simonwillison.net/2026/Feb/7/software-factory/): Comentário sobre o manifesto da StrongDM.
- [Stanford Law: Built by agents, tested by agents, trusted by whom?](https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/): Comentário sobre código construído e testado por agentes.
- [Anthropic: Hooks guide](https://code.claude.com/docs/en/hooks-guide): Exemplos de protect-files, format-on-edit e hook de Stop.

### Repos

- [anthropics/claude-code (install)](https://github.com/anthropics/claude-code): O próprio Claude Code.
- [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills): Quatro regras como CLAUDE.md ou plugin. Uma destilação feita pela comunidade, não um lançamento oficial.
- [Matt Pocock: mattpocock/skills](https://github.com/mattpocock/skills): grill-me, to-spec, to-tickets, tdd, implement, code-review, handoff, wayfinder.
- [michael-denyer/pstack-claude (unofficial port of pstack)](https://github.com/michael-denyer/pstack-claude): Port não oficial do pstack da Lauren Tan pra Claude Code, Codex, Copilot e outros.
- [obra/superpowers](https://github.com/obra/superpowers): Skills que disparam sozinhas: brainstorming, planos, TDD, depuração, revisão.
- [github/spec-kit](https://github.com/github/spec-kit): Desenvolvimento guiado por spec: constitution, specify, plan, tasks, implement.
- [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp): Deixa o agente dirigir um navegador de verdade.
- [upstash/context7](https://github.com/upstash/context7): Documentação atualizada de bibliotecas pro agente.
- [anthropics/skills](https://github.com/anthropics/skills): As skills oficiais da Anthropic.
- [agentsmd/agents.md](https://github.com/agentsmd/agents.md): O formato AGENTS.md.
- [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage): Relatórios de token e de custo pro Claude Code, pro Codex e outros.
- [0xquinto/bcherny-claude (community recreation of Boris Cherny's setup)](https://github.com/0xquinto/bcherny-claude): Recriação do setup do Boris Cherny feita pela comunidade.
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook): O playbook do Ralph, de Geoffrey Huntley.
- [Kent Beck: CLAUDE.md in KentBeck/BPlusTree3](https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md): O CLAUDE.md de TDD do Kent Beck.
- [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates): Uma CLI catálogo de skills, agentes, comandos, MCPs e hooks.
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code): Um índice curado; veja Start Here e Security.
- [wshobson/agents](https://github.com/wshobson/agents): Muitos plugins pequenos; instale só o que você precisa.
- [affaan-m/everything-claude-code (ECC)](https://github.com/affaan-m/everything-claude-code): Um harness grande de agentes, skills, hooks e comandos. Pesado pra quem está começando.
- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD): Um método ágil completo, com papéis. Pesado pra quem está começando.
- [Ralph loop plugin page (commands not checked)](https://claude.com/plugins/ralph-loop): Página oficial do plugin do Ralph loop; comandos não conferidos.
- [cursor/plugins: pstack (Lauren Tan's upstream)](https://github.com/cursor/plugins/tree/main/pstack): O pstack da Lauren Tan, instalação oficial.
- [Matt Pocock: Sandcastle](https://github.com/mattpocock/sandcastle): Agentes num sandbox: planejador, implementadores, revisor e mesclador.
- [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action): Claude Code no GitHub Actions: workflow do @claude e revisão de PR.
- [openai/codex-action](https://github.com/openai/codex-action): Codex no GitHub Actions: bot de revisão de PR.

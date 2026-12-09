## S7. Skills, slash commands, hooks, MCP

Nível: Multiplicador

**Depois deste passo você consegue** instalar skills prontas, adicionar hooks e servidores MCP, e transformar trabalho repetido em um comando só.

### Por que importa

- As [skills do Matt Pocock](https://github.com/mattpocock/skills) cobrem o loop inteiro: entrevista, spec, tickets, TDD, implementação, revisão, handoff. São pequenas e combináveis, funcionam com qualquer modelo, e a ideia é você forkar.
- [Anthropic](https://code.claude.com/docs/en/best-practices): regra inegociável vive num hook, não em prosa. Mantenha pequeno o conjunto de regras forçadas: "Se um dia você se pegar com quarenta delas, a maioria provavelmente é preferência que o Claude poderia ter pesado sozinho."
- [Lauren Tan](https://x.com/poteto) põe CLIs próprios dentro das skills, então os agentes reusam o mesmo CLI e o mesmo driver toda vez, "o que reduz o uso de token e ainda é testável" (palestra, 10:37). A stack de skills dela, a pstack, tem uma [port não oficial](https://github.com/michael-denyer/pstack-claude) pra Claude Code, Codex e Copilot.
- O [Context7](https://github.com/upstash/context7) dá ao agente a documentação atual das libs que você usa, então ele pra de chutar API velha.

### Faça agora

**1.** Instale as skills do Matt Pocock. Use um método por agente; instalar duas vezes te deixa com skills duplicadas.

*Claude Code.* Se atualiza sozinho:

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

*Codex.*

```bash
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock
```

*Copilot.* O Copilot também precisa de uma entrada única de `extraKnownMarketplaces` no `~/.copilot/settings.json`.

```bash
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock
```

*Gemini CLI.* Rode de novo pra atualizar:

```bash
gemini skills install https://github.com/mattpocock/skills.git --path skills/engineering
gemini skills install https://github.com/mattpocock/skills.git --path skills/productivity
```

*Cursor.* Inclua setup-matt-pocock-skills quando ele perguntar.

```bash
npx skills@latest add mattpocock/skills -a <agent>
```

*Antigravity.* Inclua setup-matt-pocock-skills quando ele perguntar.

```bash
npx skills@latest add mattpocock/skills -a <agent>
```

**2.** Depois, uma vez por repo, no chat do agente:

```text
/setup-matt-pocock-skills
```

**3.** Não sabe qual skill serve? Pergunte ao roteador:

```text
/ask-matt
```

**4.** Adicione o Superpowers: skills pra brainstorm, planos, TDD, debug e revisão de código. Elas disparam sozinhas, então você não precisa fazer nada de especial.

*Claude Code.* No chat do agente:

```text
/plugin install superpowers@claude-plugins-official
```

*Codex.* Rode `/plugins`, busque `superpowers` e clique em Install Plugin.

*Cursor.* No chat do Agent:

```text
/add-plugin superpowers
```

**5.** Adicione a pstack da Lauren Tan (MIT).

*Claude Code.* Oficial, do repo de plugins do Cursor. Depois rode `/setup-pstack` pra escolher os modelos; no Claude Code os comandos ganham um prefixo, tipo `/pstack:poteto-mode`. Dentro de uma sessão:

```text
/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins
```

*Claude Code.* Port não oficial; comece com `/poteto-mode`, ou peça `poteto-mode` pelo nome. Dentro de uma sessão:

```text
/plugin marketplace add michael-denyer/pstack-claude
/plugin install pstack@pstack-claude
```

*Codex.* Port não oficial; comece com `/poteto-mode`, ou peça `poteto-mode` pelo nome.

```bash
codex plugin marketplace add michael-denyer/pstack-claude
codex plugin add pstack@pstack-claude
```

*Copilot.* Port não oficial; comece com `/poteto-mode`, ou peça `poteto-mode` pelo nome. Copilot CLI:

```bash
copilot plugin marketplace add michael-denyer/pstack-claude
copilot plugin install pstack@pstack-claude
```

*Qualquer agente.* Port não oficial; comece com `/poteto-mode`, ou peça `poteto-mode` pelo nome. Qualquer harness:

```bash
npx open-pstack
```

**6.** Transforme uma regra inegociável num hook. Peça ao agente (exemplo da Anthropic) e confira com `/hooks`: *(Claude Code)*

```text
write a hook that blocks edits to the migrations folder
```

**7.** Proteja os arquivos que o agente nunca pode editar. O hook PreToolUse da Anthropic (Arquivos prontos) sai com código 2 pra bloquear edição em `.env`, `package-lock.json` e `.git/`. Salve o script, deixe ele executável e registre em `.claude/settings.json`. O agente ainda consegue mudar esses arquivos por comando de shell, então adicione também uma regra de negação tipo `Edit(/.env)` em `permissions.deny`. *(Claude Code)*

```bash
chmod +x .claude/hooks/protect-files.sh
```

**8.** Transforme uma tarefa que você repete na sua própria skill. Salve em `.claude/skills/<name>/SKILL.md`, usando a skill `release` dos Arquivos prontos como modelo. Com `disable-model-invocation: true` ela só roda quando você digita o nome dela, tipo `/release`.

**9.** Dê ao agente a documentação atual das libs com o Context7. Adicione `--claude` ou `--cursor` pra mirar um agente só.

```bash
npx ctx7 setup
```

**10.** Depois acrescente "use context7" a uma pergunta, como no exemplo do README:

```text
How do I set up a Next.js 16 proxy? use context7
```

**11.** Conecte uma ferramenta de fora por MCP (o exemplo da Anthropic adiciona o Notion) e confira com `/mcp`: *(Claude Code)*

```bash
claude mcp add --transport http notion https://mcp.notion.com/mcp
```

### Arquivos prontos

**`.claude/skills/release/SKILL.md`**. Skill de exemplo da Anthropic. Por causa do `disable-model-invocation: true`, ela só roda quando você digita `/release`.

```markdown
---
name: release
description: Cut a new release. Bumps the version, writes the changelog entry, tags it and pushes the tag so CI can publish.
disable-model-invocation: true
---
1. Make sure you're on main with a clean tree. If not, stop and ask.
2. Run `pnpm changeset version` and commit the result.
3. Summarize the PRs merged since the last tag into CHANGELOG.md, one line each, user-facing changes only.
4. Tag `v<new version>` and push the tag. CI publishes from there, never publish from your machine.
```

**`.claude/hooks/protect-files.sh`**. Exemplo da Anthropic, do guia de hooks. Edite `PROTECTED_PATTERNS` pra caber no seu repo. Precisa do `jq`.

```bash
#!/bin/bash
# protect-files.sh

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

# Normalize Windows backslash separators so the patterns below match
FILE_PATH="${FILE_PATH//\\//}"

PROTECTED_PATTERNS=(".env" "package-lock.json" ".git/")

for pattern in "${PROTECTED_PATTERNS[@]}"; do
  if [[ "$FILE_PATH" == *"$pattern"* ]]; then
    echo "Blocked: $FILE_PATH matches protected pattern '$pattern'" >&2
    exit 2
  fi
done

exit 0
```

**`.claude/settings.json (protect-files hook)`**. Registra o script antes de todo Edit ou Write. Teste assim: peça ao agente pra adicionar um comentário no `.env`; tem que ser bloqueado.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/protect-files.sh"
          }
        ]
      }
    ]
  }
}
```

### Confira você mesmo

- Digitar `/` no seu agente lista as skills novas, tipo `/grill-with-docs` e `/to-spec`.
- O `/hooks` lista o seu hook, e uma edição na pasta de migrations é bloqueada.
- A sua própria skill roda quando você digita o nome dela.
- As suas regras forçadas cabem em uma tela.

### Erros comuns

- Instalar o mesmo pacote duas vezes, por dois métodos. Você fica com cada skill duplicada. O README do ECC também avisa: "Não empilhe métodos de instalação."
- Instalar catálogos gigantes de uma vez. Pegue só os plugins que você precisa.
- Uma skill invocada por você que chama outra skill invocada por você. A regra do Matt Pocock: skill invocada por usuário pode chamar skill invocada por modelo, nunca outra invocada por usuário.
- Escrever regra em prosa pra algo que tem que acontecer toda vez. Isso é hook.

### Fontes

- [Matt Pocock: mattpocock/skills](https://github.com/mattpocock/skills)
- [README do mattpocock/skills](https://raw.githubusercontent.com/mattpocock/skills/main/README.md)
- [obra/superpowers](https://github.com/obra/superpowers)
- [michael-denyer/pstack-claude (port não oficial da pstack)](https://github.com/michael-denyer/pstack-claude)
- [cursor/plugins: pstack (o upstream da Lauren Tan)](https://github.com/cursor/plugins/tree/main/pstack)
- [Lauren Tan: "All Code Is Slop (Except Mine)", palestra na AI Engineer (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [upstash/context7](https://github.com/upstash/context7)
- [anthropics/skills](https://github.com/anthropics/skills)
- [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates)
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
- [wshobson/agents](https://github.com/wshobson/agents)
- [affaan-m/everything-claude-code (ECC)](https://github.com/affaan-m/everything-claude-code)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Google codelab: Authoring Google Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [Anthropic: guia de hooks](https://code.claude.com/docs/en/hooks-guide)
- [Barry Zhang e Mahesh Murag, Don't Build Agents, Build Skills Instead, 2:38](https://www.youtube.com/watch?v=CEvIs9y1uog&t=158s)
- [Boris Cherny, Building Claude Code, 35:54](https://www.youtube.com/watch?v=julbw1JuAz0&t=2154s)

---

## S8. Revisão, debug e segurança

Nível: Segurança

**Depois deste passo você consegue** garantir que nada entra no merge sem uma checagem independente, e desfazer qualquer mudança.

### Por que importa

- [Karpathy](https://x.com/karpathy/status/2015883857489522876): "Eles ainda às vezes mudam ou removem comentários e código de que não gostam ou que não entenderam direito, como efeito colateral, mesmo quando isso é ortogonal à tarefa em questão." Então leia todo diff.
- A [pstack-claude](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md), port não oficial da pstack da [Lauren Tan](https://x.com/poteto), acrescenta esta regra: "Nunca conte a sua própria revisão, os testes passando ou o CI como o veredito independente."
- [Anthropic](https://code.claude.com/docs/en/best-practices): o `/code-review` "revisa o diff num subagente novo que nunca viu a sua conversa".
- O time da Lauren Tan passou a revisar por evidência: "o nosso processo de revisão de código encolheu pra olhar artefatos de verificação. Coisas como vídeos, screenshots, diagramas, verificação formal." (palestra, 9:48)

### Faça agora

**1.** Revise toda mudança num contexto novo, nunca na sessão que escreveu.

*Claude Code.* No chat do agente:

```text
/code-review
```

*Codex.* Linke um `code_review.md` a partir do `AGENTS.md`, pras revisões seguirem os seus padrões.

*Antigravity.* Revise o plano, os diffs e o walkthrough que o agente produz, e deixe comentários pra guiar. Confira também as configurações de segurança do projeto.

*Copilot.* Depois de atribuir uma issue, ponha a informação nova em comentários no PR do Copilot, não na issue; ele não vê comentário feito na issue depois da atribuição.

**2.** Revise contra a spec e pule o estilo (Anthropic). Mantenha a parte do "pule o estilo": "Um revisor a quem se pede pra achar problemas sempre vai achar *alguma coisa*."

```text
use a subagent to review the rate limiter diff against SPEC.md, check every requirement is implemented and the listed edge cases have tests, report gaps that affect correctness and skip style
```

**3.** Adicione um segundo agente que revisa todo PR no CI.

*Claude Code.* Copie o workflow de revisão dos Arquivos prontos pra `.github/workflows/`. Ele roda quando um PR abre ou recebe commits novos, e posta comentários. Precisa do secret `ANTHROPIC_API_KEY` (o Passo 10 configura isso).

*Codex.* Codex: o `openai/codex-action@v1` roda `codex exec` num job trancado e posta o resultado como comentário no PR. Copie o workflow do Codex dos Arquivos prontos; ele precisa do secret `OPENAI_API_KEY`.

**4.** Conteste o resultado. Dois prompts da [thread de dicas do time](https://x.com/bcherny/status/2017742741636321619) do Boris Cherny:

```text
Grill me on these changes and don't make a PR until I pass your test.
Knowing everything you know now, scrap this and implement the elegant solution
```

**5.** Debug: cole o erro cru primeiro, sem mais nada, e acrescente contexto só se isso falhar (o lazy prompting do Andrew Ng). (do curso)

```text
<cole aqui a mensagem de erro completa / o stack trace, nada mais>
```

**6.** Ou mande um log direto pra dentro: *(Claude Code)*

```bash
cat error.log | claude -p "what's going on here"
```

**7.** Desfazer. O `/rewind` (ou `Esc` duas vezes num prompt vazio) volta um passo no Claude Code. Com qualquer ferramenta, os seus commits do Passo 2 são a rede de proteção.

```text
/rewind
```

**8.** Bloqueie comandos perigosos com um hook de pre-tool-use que barra `rm -rf`. Peça um do mesmo jeito que você pediu o hook das migrations no Passo 7, ou pegue uma receita na seção Security do [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code). Não existe bloqueador oficial de `rm -rf` pronto: a Anthropic publica um [exemplo de validador de Bash](https://github.com/anthropics/claude-code/blob/main/examples/hooks/bash_command_validator_example.py) que você adapta, e diz que filtro de hook é best-effort, então "use o sistema de permissões em vez de um hook pra forçar um allow ou deny duro."

**9.** Mantenha um humano nas ações irreversíveis. A regra de autonomia da pstack: trabalho reversível segue em frente; force-push em branch compartilhada, deploy, apagar dados e mensagem pra cliente param e esperam por você.

**10.** Fique de olho em trapaça. [Kent Beck](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes) entra na jogada quando o agente entra em loop, adiciona funcionalidade que você não pediu, ou desliga ou apaga testes.

### Arquivos prontos

**`CLAUDE.md (Surgical Changes)`**. Seção 3 das regras do Karpathy, do Passo 3. Adicione ela sozinha se você pulou o arquivo inteiro.

```markdown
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
```

**`.github/workflows/claude-review.yml`**. O exemplo básico "Automatic PR Code Review" do anthropics/claude-code-action (docs/solutions.md). Por padrão ele pula PR vindo de fork.

```yaml
name: Claude Auto Review
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
      id-token: write
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 1

      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          prompt: |
            REPO: ${{ github.repository }}
            PR NUMBER: ${{ github.event.pull_request.number }}

            Please review this pull request with a focus on:
            - Code quality and best practices
            - Potential bugs or issues
            - Security implications
            - Performance considerations

            Note: The PR branch is already checked out in the current working directory.

            Use `gh pr comment` for top-level feedback.
            Use `mcp__github_inline_comment__create_inline_comment` (with `confirmed: true`) to highlight specific code issues.
            Only post GitHub comments - don't submit review text as messages.

          claude_args: |
            --allowedTools "mcp__github_inline_comment__create_inline_comment,Bash(gh pr comment:*),Bash(gh pr diff:*),Bash(gh pr view:*)"
```

**`.github/workflows/codex-review.yml`**. Do README do openai/codex-action. O perfil de permissão `:workspace` não tem acesso à rede.

```yaml
name: Perform a code review when a pull request is created.
on:
  pull_request:
    types: [opened]

jobs:
  codex:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    outputs:
      final_message: ${{ steps.run_codex.outputs.final-message }}
    steps:
      - uses: actions/checkout@v5
        with:
          # Explicitly check out the PR's merge commit.
          ref: refs/pull/${{ github.event.pull_request.number }}/merge
          persist-credentials: false

      - name: Pre-fetch base and head refs for the PR
        env:
          PR_BASE_REF: ${{ github.event.pull_request.base.ref }}
          PR_NUMBER: ${{ github.event.pull_request.number }}
        run: |
          # Pass GitHub expressions through env and quote shell expansions.
          git fetch --no-tags origin \
            "$PR_BASE_REF" \
            "+refs/pull/$PR_NUMBER/head"

      # If you want Codex to build and run code, install any dependencies that
      # need to be downloaded before the "Run Codex" step. The recommended
      # :workspace permission profile does not grant network access.

      - name: Run Codex
        id: run_codex
        uses: openai/codex-action@v1
        with:
          openai-api-key: ${{ secrets.OPENAI_API_KEY }}
          permission-profile: ":workspace"
          prompt: |
            This is PR #${{ github.event.pull_request.number }} for ${{ github.repository }}.

            Review ONLY the changes introduced by the PR, so consider:
               git log --oneline ${{ github.event.pull_request.base.sha }}...${{ github.event.pull_request.head.sha }}

            Suggest any improvements, potential bugs, or issues.
            Be concise and specific in your feedback.

            Pull request title and body:
            ----
            ${{ github.event.pull_request.title }}
            ${{ github.event.pull_request.body }}

  post_feedback:
    runs-on: ubuntu-latest
    needs: codex
    if: needs.codex.outputs.final_message != ''
    permissions:
      issues: write
      pull-requests: write
    steps:
      - name: Report Codex feedback
        uses: actions/github-script@v7
        env:
          CODEX_FINAL_MESSAGE: ${{ needs.codex.outputs.final_message }}
        with:
          github-token: ${{ github.token }}
          script: |
            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.payload.pull_request.number,
              body: process.env.CODEX_FINAL_MESSAGE,
            });
```

### Confira você mesmo

- Toda mudança que entrou no merge foi revisada por um contexto novo, não pela sessão que escreveu.
- Os relatórios de revisão listam lacunas contra a spec, não notas de estilo.
- Você desfez uma mudança de propósito, com `/rewind` ou com git, e o projeto continua compilando.
- Toda linha mudada se liga ao pedido. Regras do Karpathy: "O teste: toda linha mudada deve se ligar diretamente ao pedido do usuário."

### Erros comuns

- Tirar o "pule o estilo" do prompt de revisão. Você recebe implicância em vez de lacuna de correção.
- Contar a revisão da sua própria sessão ou um CI verde como veredito.
- Deixar um agente dar force-push, fazer deploy, apagar dados ou falar com cliente sem uma parada.
- Passar o olho em diff grande. Mantenha as mudanças pequenas (Passo 5) pra conseguir ler cada linha.

### Fontes

- [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills)
- [Andrej Karpathy: post de 26 de janeiro de 2026](https://x.com/karpathy/status/2015883857489522876)
- [pstack da Lauren Tan: poteto-mode SKILL.md](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan: "All Code Is Slop (Except Mine)", palestra na AI Engineer (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Boris Cherny: thread de dicas do time](https://x.com/bcherny/status/2017742741636321619)
- [0xquinto/bcherny-claude (recriação do setup do Boris Cherny pela comunidade)](https://github.com/0xquinto/bcherny-claude)
- [Andrew Ng: The Benefits of Lazy Prompting](https://www.deeplearning.ai/the-batch/the-benefits-of-lazy-prompting)
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
- [Kent Beck: Augmented Coding: Beyond the Vibes](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity)
- [Microsoft Learn: atribuir, acompanhar e resolver problemas de tarefas do Copilot coding agent](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks)
- [anthropics/claude-code-action: solutions (revisão de PR)](https://github.com/anthropics/claude-code-action/blob/main/docs/solutions.md)
- [openai/codex-action](https://github.com/openai/codex-action)
- [Anthropic: Bash command validator example](https://github.com/anthropics/claude-code/blob/main/examples/hooks/bash_command_validator_example.py)
- [Lydia Hallie, Rethinking Claude Code Best Practices, 5:32](https://www.youtube.com/watch?v=vlfCjWuv4es&t=332s)
- [Boris Cherny, Building Claude Code, 45:14](https://www.youtube.com/watch?v=julbw1JuAz0&t=2714s)

---

